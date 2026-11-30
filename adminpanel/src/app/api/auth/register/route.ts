import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Patient from '@/models/Patient';
import Pharmacy from '@/models/Pharmacy';
import Rider from '@/models/Rider';
import { hashPassword, generateToken } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/response';

export const dynamic = 'force-dynamic';
// v2 - updated rider model

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { fullName, phone, password, role, ...roleData } = body;

    // Validate required fields. Password is optional: app users authenticate
    // with phone + OTP only, so when none is sent we store a random one just
    // to satisfy the schema (admin accounts still use passwords).
    if (!fullName || !phone || !role) {
      return errorResponse('All fields are required');
    }

    // A rider must hand over their driving licence: the number and a photo
    // of it. Enforced here as well as in the app so an older build, or a
    // request made outside it, cannot create an undocumented rider. It runs
    // before anything is written, so a rejected signup leaves nothing behind.
    if (role === 'rider') {
      if (!String(roleData.licenseNumber || '').trim()) {
        return errorResponse('Driving licence number is required');
      }
      if (!String(roleData.licenseImageUrl || '').trim()) {
        return errorResponse('A photo of the driving licence is required');
      }
    }

    // Check phone uniqueness within the same role only
    const existingPhone = await User.findOne({ phone, role });
    if (existingPhone) {
      let existingProfile: any = null;
      if (role === 'pharmacy') {
        existingProfile = await Pharmacy.findOne({ userId: existingPhone._id });
      } else if (role === 'rider') {
        existingProfile = await Rider.findOne({ userId: existingPhone._id });
      } else if (role === 'patient') {
        existingProfile = await Patient.findOne({ userId: existingPhone._id });
      }

      if (!existingProfile) {
        // A user row with no profile is a half-written registration left over
        // from a failure between the two creates below. It is unusable: the
        // login routes report it as "pending" forever, and the admin approval
        // list reads the profile collection, so nobody can ever action it.
        // Refusing it here would strand that phone number permanently, so the
        // dead row is cleared and this registration starts over cleanly.
        await User.deleteOne({ _id: existingPhone._id });
      } else if (existingProfile.approvalStatus === 'rejected') {
        // Re-applying after a rejection is meant to be allowed, but (phone,
        // role) is uniquely indexed, so the old pair has to go first --
        // otherwise User.create() below died with a duplicate-key error and
        // the applicant could never get back in. A rejected account was never
        // approved, so it has no orders or deliveries behind it.
        await Promise.all([
          existingProfile.deleteOne(),
          User.deleteOne({ _id: existingPhone._id }),
        ]);
      } else {
        return errorResponse('Account already exists with this phone number');
      }
    }

    // Hash password (random when the app registers OTP-only users)
    const hashedPassword = await hashPassword(password || crypto.randomUUID());

    // Create user
    const user = await User.create({
      fullName,
      phone,
      password: hashedPassword,
      role,
      isVerified: true,
    });

    // Create the role profile. If this throws, the user created just above
    // must go with it, or it becomes the orphan described in the check at the
    // top of this handler. MongoDB transactions need a replica set, which is
    // not guaranteed on every deployment, so the compensating delete is
    // explicit rather than a rollback.
    try {
      if (role === 'patient') {
        await Patient.create({
          userId: user._id,
          addresses: [],
        });
      } else if (role === 'pharmacy') {
        await Pharmacy.create({
          userId: user._id,
          pharmacyName: roleData.pharmacyName,
          licenseNumber: roleData.licenseNumber,
          licenseImageUrl: roleData.licenseImageUrl || '',
          idProofUrl: roleData.idProofUrl || '',
          address: roleData.address,
          location: {
            type: 'Point',
            coordinates: roleData.coordinates,
          },
          approvalStatus: 'pending',
        });
        // Mark user inactive until admin approves
        await User.findByIdAndUpdate(user._id, { isActive: false });
      } else if (role === 'rider') {
        await Rider.create({
          userId: user._id,
          vehicleType: roleData.vehicleType || 'bike',
          vehicleNumber: roleData.vehicleNumber || '',
          licenseNumber: roleData.licenseNumber || '',
          licenseImageUrl: roleData.licenseImageUrl || '',
          permitNumber: roleData.permitNumber || '',
          permitImageUrl: roleData.permitImageUrl || '',
          approvalStatus: 'pending',
        });
        await User.findByIdAndUpdate(user._id, { isActive: false });
      }
    } catch (profileError) {
      await User.deleteOne({ _id: user._id }).catch(() => {});
      throw profileError;
    }

    // Generate token
    const token = generateToken({ userId: user._id.toString(), role: user.role });

    return successResponse(
      {
        token,
        user: {
          id: user._id,
          fullName: user.fullName,
          phone: user.phone,
          role: user.role,
          isVerified: user.isVerified,
        },
      },
      'Registration successful',
      201
    );
  } catch (error: any) {
    console.error('Registration error:', error);
    // MongoDB duplicate key error
    if (error.code === 11000) {
      return errorResponse('Account already exists with this phone number');
    }
    // Report which field was rejected. A bare "Registration failed" is what
    // let a required-field mismatch sit in production unnoticed until a rider
    // reported it: the app showed no clue, and neither did the response.
    if (error.name === 'ValidationError') {
      const detail = Object.values(error.errors || {})
        .map((e: any) => e.message)
        .join(', ');
      return errorResponse(detail || 'Registration failed');
    }
    return errorResponse('Registration failed', 500);
  }
}
