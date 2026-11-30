import { type Lang } from '@/services/notification-i18n';

/**
 * Translations for the text the API returns in `message`.
 *
 * The apps print that field straight into a SnackBar, so every one of these
 * reached the user in English no matter which language they had chosen --
 * which is most of what "the translations don't work everywhere" meant.
 *
 * Keyed by the exact English string the route passes to errorResponse() /
 * successResponse(), so routes did not have to change. Add the English text
 * here when you add a new message; anything missing falls back to English,
 * which is why a typo here degrades rather than breaks.
 */
export const API_MESSAGES: Record<string, { fr: string; ar: string }> = {
  // ---------------------------------------------------------------- generic
  'Success': { fr: 'Succès', ar: 'تم' },
  'Unauthorized': { fr: 'Non autorisé', ar: 'غير مصرح' },
  'Forbidden': { fr: 'Accès refusé', ar: 'الوصول مرفوض' },
  'Not found': { fr: 'Introuvable', ar: 'غير موجود' },
  'All fields are required': { fr: 'Tous les champs sont requis', ar: 'جميع الحقول مطلوبة' },
  'Missing required fields': { fr: 'Des champs obligatoires sont manquants', ar: 'هناك حقول مطلوبة ناقصة' },
  'Nothing to update': { fr: 'Rien à mettre à jour', ar: 'لا يوجد ما يتم تحديثه' },

  // ------------------------------------------------------------------- auth
  'Invalid credentials': { fr: 'Identifiants invalides', ar: 'بيانات الدخول غير صحيحة' },
  'Invalid token': { fr: 'Jeton invalide', ar: 'الرمز غير صالح' },
  'Login failed': { fr: 'Échec de la connexion', ar: 'فشل تسجيل الدخول' },
  'Registration failed': { fr: "Échec de l'inscription", ar: 'فشل التسجيل' },
  'Account is deactivated': { fr: 'Ce compte est désactivé', ar: 'هذا الحساب معطل' },
  'Your account is not approved yet': { fr: "Votre compte n'est pas encore approuvé", ar: 'لم تتم الموافقة على حسابك بعد' },
  'Account already exists with this phone number': { fr: 'Un compte existe déjà avec ce numéro de téléphone', ar: 'يوجد حساب بالفعل بهذا الرقم' },
  'User already exists with this phone number': { fr: 'Un utilisateur existe déjà avec ce numéro de téléphone', ar: 'يوجد مستخدم بالفعل بهذا الرقم' },

  // -------------------------------------------------------------------- OTP
  'OTP sent successfully': { fr: 'Code OTP envoyé', ar: 'تم إرسال رمز التحقق' },
  'Invalid or expired OTP': { fr: 'Code OTP invalide ou expiré', ar: 'رمز التحقق غير صالح أو منتهي الصلاحية' },
  'Failed to send OTP': { fr: "Échec de l'envoi du code OTP", ar: 'فشل إرسال رمز التحقق' },
  'Failed to verify OTP': { fr: 'Échec de la vérification du code OTP', ar: 'فشل التحقق من رمز التحقق' },
  'Test OTP verified successfully': { fr: 'Code OTP de test vérifié', ar: 'تم التحقق من رمز الاختبار' },
  'Phone and OTP are required': { fr: 'Le numéro de téléphone et le code OTP sont requis', ar: 'رقم الهاتف ورمز التحقق مطلوبان' },

  // --------------------------------------------------------- phone/password
  'Phone number is required': { fr: 'Le numéro de téléphone est requis', ar: 'رقم الهاتف مطلوب' },
  'Phone number already in use': { fr: 'Ce numéro de téléphone est déjà utilisé', ar: 'رقم الهاتف مستخدم بالفعل' },
  'Phone number, OTP and new password are required': { fr: 'Le numéro de téléphone, le code OTP et le nouveau mot de passe sont requis', ar: 'رقم الهاتف ورمز التحقق وكلمة المرور الجديدة مطلوبة' },
  'Email and password are required': { fr: "L'e-mail et le mot de passe sont requis", ar: 'البريد الإلكتروني وكلمة المرور مطلوبان' },
  'Current password is incorrect': { fr: 'Le mot de passe actuel est incorrect', ar: 'كلمة المرور الحالية غير صحيحة' },
  'Password must be at least 6 characters': { fr: 'Le mot de passe doit contenir au moins 6 caractères', ar: 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل' },
  'Password reset successfully': { fr: 'Mot de passe réinitialisé', ar: 'تم إعادة تعيين كلمة المرور' },
  'Password updated successfully': { fr: 'Mot de passe mis à jour', ar: 'تم تحديث كلمة المرور' },
  'Failed to reset password': { fr: 'Échec de la réinitialisation du mot de passe', ar: 'فشل إعادة تعيين كلمة المرور' },

  // --------------------------------------------------------- rider licence
  'Driving licence number is required': { fr: 'Le numéro de permis de conduire est requis', ar: 'رقم رخصة القيادة مطلوب' },
  'A photo of the driving licence is required': { fr: 'Une photo du permis de conduire est requise', ar: 'صورة رخصة القيادة مطلوبة' },

  // ---------------------------------------------------------- not-found set
  'User not found': { fr: 'Utilisateur introuvable', ar: 'المستخدم غير موجود' },
  'Patient not found': { fr: 'Patient introuvable', ar: 'المريض غير موجود' },
  'Patient profile not found': { fr: 'Profil patient introuvable', ar: 'ملف المريض غير موجود' },
  'Pharmacy not found': { fr: 'Pharmacie introuvable', ar: 'الصيدلية غير موجودة' },
  'Pharmacy profile not found': { fr: 'Profil pharmacie introuvable', ar: 'ملف الصيدلية غير موجود' },
  'Rider not found': { fr: 'Livreur introuvable', ar: 'السائق غير موجود' },
  'Rider profile not found': { fr: 'Profil livreur introuvable', ar: 'ملف السائق غير موجود' },
  'Address not found': { fr: 'Adresse introuvable', ar: 'العنوان غير موجود' },
  'Order not found': { fr: 'Commande introuvable', ar: 'الطلبية غير موجودة' },
  'Order or request not found': { fr: 'Commande ou demande introuvable', ar: 'الطلبية أو الطلب غير موجود' },
  'Prescription not found': { fr: 'Ordonnance introuvable', ar: 'الوصفة الطبية غير موجودة' },
  'Quote not found': { fr: 'Devis introuvable', ar: 'عرض السعر غير موجود' },
  'No patient account found with this phone number': { fr: 'Aucun compte patient trouvé avec ce numéro', ar: 'لا يوجد حساب مريض بهذا الرقم' },
  'No pharmacy account found with this phone number': { fr: 'Aucun compte pharmacie trouvé avec ce numéro', ar: 'لا يوجد حساب صيدلية بهذا الرقم' },
  'No rider account found with this phone number': { fr: 'Aucun compte livreur trouvé avec ce numéro', ar: 'لا يوجد حساب سائق بهذا الرقم' },

  // ----------------------------------------------------------------- quotes
  'Quote already processed': { fr: 'Ce devis a déjà été traité', ar: 'تمت معالجة عرض السعر بالفعل' },
  'Quote has expired': { fr: 'Ce devis a expiré', ar: 'انتهت صلاحية عرض السعر' },
  'Quote has expired and is no longer available': { fr: "Ce devis a expiré et n'est plus disponible", ar: 'انتهت صلاحية عرض السعر ولم يعد متاحاً' },
  'Quote is no longer available': { fr: "Ce devis n'est plus disponible", ar: 'لم يعد عرض السعر متاحاً' },
  'Quote ID and payment method are required': { fr: "L'identifiant du devis et le mode de paiement sont requis", ar: 'معرف عرض السعر وطريقة الدفع مطلوبان' },
  'Failed to send quote': { fr: "Échec de l'envoi du devis", ar: 'فشل إرسال عرض السعر' },
  'Failed to cancel quote': { fr: "Échec de l'annulation du devis", ar: 'فشل إلغاء عرض السعر' },
  'Failed to fetch quote': { fr: 'Échec du chargement du devis', ar: 'فشل تحميل عرض السعر' },
  'Failed to fetch quotes': { fr: 'Échec du chargement des devis', ar: 'فشل تحميل عروض الأسعار' },
  'Failed to compute quote preview': { fr: "Échec du calcul de l'aperçu du devis", ar: 'فشل حساب معاينة عرض السعر' },

  // ---------------------------------------------------------- prescriptions
  'Prescription is already expired/cancelled': { fr: 'Cette ordonnance est déjà expirée ou annulée', ar: 'انتهت صلاحية هذه الوصفة أو تم إلغاؤها' },
  'Prescription is no longer available': { fr: "Cette ordonnance n'est plus disponible", ar: 'لم تعد الوصفة الطبية متاحة' },
  'Prescription ID and items are required': { fr: "L'identifiant de l'ordonnance et les articles sont requis", ar: 'معرف الوصفة والعناصر مطلوبة' },
  'prescriptionId is required': { fr: "L'identifiant de l'ordonnance est requis", ar: 'معرف الوصفة مطلوب' },
  'prescriptionId and deliveryAddress are required': { fr: "L'identifiant de l'ordonnance et l'adresse de livraison sont requis", ar: 'معرف الوصفة وعنوان التوصيل مطلوبان' },
  'Prescription rejected and reassigned to next pharmacy': { fr: 'Ordonnance refusée et transmise à la pharmacie suivante', ar: 'تم رفض الوصفة وإحالتها إلى الصيدلية التالية' },
  'Prescription rejected. No more pharmacies available.': { fr: 'Ordonnance refusée. Aucune autre pharmacie disponible.', ar: 'تم رفض الوصفة. لا توجد صيدليات أخرى متاحة.' },
  'Failed to reject prescription': { fr: "Échec du refus de l'ordonnance", ar: 'فشل رفض الوصفة' },
  'Failed to upload prescription': { fr: "Échec de l'envoi de l'ordonnance", ar: 'فشل رفع الوصفة الطبية' },
  'Failed to fetch prescriptions': { fr: 'Échec du chargement des ordonnances', ar: 'فشل تحميل الوصفات الطبية' },
  'Either image URL or medicines list is required': { fr: 'Une image ou une liste de médicaments est requise', ar: 'مطلوب صورة أو قائمة أدوية' },
  'Failed to process timed-out requests': { fr: 'Échec du traitement des demandes expirées', ar: 'فشل معالجة الطلبات منتهية المهلة' },

  // -------------------------------------------------------- orders/delivery
  'Order ID is required': { fr: "L'identifiant de la commande est requis", ar: 'معرف الطلبية مطلوب' },
  'orderId and status are required': { fr: "L'identifiant de la commande et le statut sont requis", ar: 'معرف الطلبية والحالة مطلوبان' },
  'Order already assigned to another rider': { fr: 'Cette commande est déjà attribuée à un autre livreur', ar: 'تم إسناد هذه الطلبية إلى سائق آخر' },
  'Order is not available for pickup': { fr: "Cette commande n'est pas disponible pour le ramassage", ar: 'هذه الطلبية غير متاحة للاستلام' },
  'Order declined': { fr: 'Commande refusée', ar: 'تم رفض الطلبية' },
  'Not authorized for this order': { fr: "Vous n'êtes pas autorisé pour cette commande", ar: 'غير مصرح لك بهذه الطلبية' },
  'You are not assigned to this order': { fr: "Vous n'êtes pas assigné à cette commande", ar: 'لم يتم إسنادك إلى هذه الطلبية' },
  'No rider assigned yet': { fr: 'Aucun livreur assigné pour le moment', ar: 'لم يتم تعيين سائق بعد' },
  'Rider location not available': { fr: 'Position du livreur indisponible', ar: 'موقع السائق غير متاح' },
  'Invalid status': { fr: 'Statut invalide', ar: 'حالة غير صالحة' },
  'Status updated': { fr: 'Statut mis à jour', ar: 'تم تحديث الحالة' },
  'Location updated': { fr: 'Position mise à jour', ar: 'تم تحديث الموقع' },
  'Failed to create order': { fr: 'Échec de la création de la commande', ar: 'فشل إنشاء الطلبية' },
  'Failed to confirm order': { fr: 'Échec de la confirmation de la commande', ar: 'فشل تأكيد الطلبية' },
  'Failed to cancel order': { fr: "Échec de l'annulation de la commande", ar: 'فشل إلغاء الطلبية' },
  'Failed to accept delivery': { fr: "Échec de l'acceptation de la livraison", ar: 'فشل قبول التوصيل' },
  'Failed to cancel delivery': { fr: "Échec de l'annulation de la livraison", ar: 'فشل إلغاء التوصيل' },

  // ---------------------------------------------------------------- payment
  'Payment already confirmed': { fr: 'Le paiement a déjà été confirmé', ar: 'تم تأكيد الدفع بالفعل' },
  'Payment confirmed. Order is now confirmed.': { fr: 'Paiement confirmé. La commande est confirmée.', ar: 'تم تأكيد الدفع. الطلبية مؤكدة الآن.' },
  'Payment proof image is required': { fr: 'Une image du justificatif de paiement est requise', ar: 'صورة إثبات الدفع مطلوبة' },
  'Payment proof is required before confirming the order': { fr: 'Un justificatif de paiement est requis avant de confirmer la commande', ar: 'إثبات الدفع مطلوب قبل تأكيد الطلبية' },
  'Payment proof uploaded successfully': { fr: 'Justificatif de paiement envoyé', ar: 'تم رفع إثبات الدفع' },
  'No payment proof found for this order': { fr: 'Aucun justificatif de paiement pour cette commande', ar: 'لا يوجد إثبات دفع لهذه الطلبية' },
  'Failed to upload payment proof': { fr: "Échec de l'envoi du justificatif de paiement", ar: 'فشل رفع إثبات الدفع' },
  'Failed to confirm payment': { fr: 'Échec de la confirmation du paiement', ar: 'فشل تأكيد الدفع' },
  'Failed to fetch payment config': { fr: 'Échec du chargement de la configuration de paiement', ar: 'فشل تحميل إعدادات الدفع' },
  'Failed to fetch payment settings': { fr: 'Échec du chargement des paramètres de paiement', ar: 'فشل تحميل إعدادات الدفع' },
  'Failed to update payment settings': { fr: 'Échec de la mise à jour des paramètres de paiement', ar: 'فشل تحديث إعدادات الدفع' },
  'Invalid payment settings format': { fr: 'Format des paramètres de paiement invalide', ar: 'تنسيق إعدادات الدفع غير صالح' },

  // --------------------------------------------------------- fees, settings
  'Delivery fee per km must be a positive number': { fr: 'Les frais de livraison par km doivent être un nombre positif', ar: 'يجب أن تكون رسوم التوصيل لكل كيلومتر رقماً موجباً' },
  'Minimum delivery fee must be zero or more': { fr: 'Les frais de livraison minimum doivent être supérieurs ou égaux à zéro', ar: 'يجب ألا تقل رسوم التوصيل الدنيا عن صفر' },
  'Top-tier fee must be zero or more': { fr: 'Les frais du palier supérieur doivent être supérieurs ou égaux à zéro', ar: 'يجب ألا تقل رسوم الفئة العليا عن صفر' },
  'Each tier needs a positive amount and a non-negative fee': { fr: 'Chaque palier nécessite un montant positif et des frais non négatifs', ar: 'تحتاج كل فئة إلى مبلغ موجب ورسوم غير سالبة' },
  'Tier amounts must be unique': { fr: 'Les montants des paliers doivent être uniques', ar: 'يجب أن تكون مبالغ الفئات فريدة' },
  'serviceFeeTiers must be a non-empty list': { fr: 'La liste des paliers de frais de service ne peut pas être vide', ar: 'يجب ألا تكون قائمة فئات رسوم الخدمة فارغة' },
  'Settings updated successfully': { fr: 'Paramètres mis à jour', ar: 'تم تحديث الإعدادات' },
  'Failed to fetch settings': { fr: 'Échec du chargement des paramètres', ar: 'فشل تحميل الإعدادات' },
  'Failed to update settings': { fr: 'Échec de la mise à jour des paramètres', ar: 'فشل تحديث الإعدادات' },

  // -------------------------------------------------------------- addresses
  'Address added successfully': { fr: 'Adresse ajoutée', ar: 'تمت إضافة العنوان' },
  'Address updated successfully': { fr: 'Adresse mise à jour', ar: 'تم تحديث العنوان' },
  'Address deleted successfully': { fr: 'Adresse supprimée', ar: 'تم حذف العنوان' },
  'Failed to add address': { fr: "Échec de l'ajout de l'adresse", ar: 'فشل إضافة العنوان' },
  'Failed to update address': { fr: "Échec de la mise à jour de l'adresse", ar: 'فشل تحديث العنوان' },
  'Failed to delete address': { fr: "Échec de la suppression de l'adresse", ar: 'فشل حذف العنوان' },
  'Failed to get addresses': { fr: 'Échec du chargement des adresses', ar: 'فشل تحميل العناوين' },

  // ------------------------------------------------------- account deletion
  'Failed to delete account': { fr: 'Échec de la suppression du compte', ar: 'فشل حذف الحساب' },
  'You have active deliveries. Please complete them before deleting your account.': { fr: 'Vous avez des livraisons en cours. Veuillez les terminer avant de supprimer votre compte.', ar: 'لديك عمليات توصيل جارية. يرجى إكمالها قبل حذف حسابك.' },
  'You have active orders. Please complete them before deleting your account.': { fr: 'Vous avez des commandes en cours. Veuillez les terminer avant de supprimer votre compte.', ar: 'لديك طلبيات جارية. يرجى إكمالها قبل حذف حسابك.' },

  // --------------------------------------------------------- loads, tokens
  'Failed to fetch analytics': { fr: 'Échec du chargement des statistiques', ar: 'فشل تحميل الإحصائيات' },
  'Failed to fetch approval status': { fr: "Échec du chargement du statut d'approbation", ar: 'فشل تحميل حالة الموافقة' },
  'Failed to fetch deliveries': { fr: 'Échec du chargement des livraisons', ar: 'فشل تحميل عمليات التوصيل' },
  'Failed to fetch notifications': { fr: 'Échec du chargement des notifications', ar: 'فشل تحميل الإشعارات' },
  'Failed to fetch order': { fr: 'Échec du chargement de la commande', ar: 'فشل تحميل الطلبية' },
  'Failed to fetch orders': { fr: 'Échec du chargement des commandes', ar: 'فشل تحميل الطلبيات' },
  'Failed to fetch patients': { fr: 'Échec du chargement des patients', ar: 'فشل تحميل المرضى' },
  'Failed to fetch profile': { fr: 'Échec du chargement du profil', ar: 'فشل تحميل الملف الشخصي' },
  'Failed to fetch requests': { fr: 'Échec du chargement des demandes', ar: 'فشل تحميل الطلبات' },
  'Failed to fetch rider location': { fr: 'Échec du chargement de la position du livreur', ar: 'فشل تحميل موقع السائق' },
  'Failed to fetch rider profile': { fr: 'Échec du chargement du profil du livreur', ar: 'فشل تحميل ملف السائق' },
  'Failed to fetch status': { fr: 'Échec du chargement du statut', ar: 'فشل تحميل الحالة' },
  'Failed to mark notifications as read': { fr: 'Échec du marquage des notifications comme lues', ar: 'فشل تعليم الإشعارات كمقروءة' },
  'Failed to update location': { fr: 'Échec de la mise à jour de la position', ar: 'فشل تحديث الموقع' },
  'Failed to update profile': { fr: 'Échec de la mise à jour du profil', ar: 'فشل تحديث الملف الشخصي' },
  'Failed to update status': { fr: 'Échec de la mise à jour du statut', ar: 'فشل تحديث الحالة' },
  'Failed to register token': { fr: "Échec de l'enregistrement du jeton", ar: 'فشل تسجيل الرمز' },
  'Failed to clear token': { fr: 'Échec de la suppression du jeton', ar: 'فشل مسح الرمز' },
  'Token cleared': { fr: 'Jeton supprimé', ar: 'تم مسح الرمز' },
  'Token registered': { fr: 'Jeton enregistré', ar: 'تم تسجيل الرمز' },
  'Language saved': { fr: 'Langue enregistrée', ar: 'تم حفظ اللغة' },
  'fcmToken or language is required': { fr: 'Un jeton FCM ou une langue est requis', ar: 'مطلوب رمز FCM أو لغة' },

  // ---------------------------------------------------------------- uploads
  'No file provided': { fr: 'Aucun fichier fourni', ar: 'لم يتم تقديم أي ملف' },
  'No image provided': { fr: 'Aucune image fournie', ar: 'لم يتم تقديم أي صورة' },
  'File too large. Maximum size is 5MB.': { fr: 'Fichier trop volumineux. La taille maximale est de 5 Mo.', ar: 'الملف كبير جداً. الحجم الأقصى 5 ميغابايت.' },
  'Failed to upload file': { fr: "Échec de l'envoi du fichier", ar: 'فشل رفع الملف' },
  'Image uploaded successfully': { fr: 'Image envoyée', ar: 'تم رفع الصورة' },
  'Video uploaded successfully': { fr: 'Vidéo envoyée', ar: 'تم رفع الفيديو' },
  'Failed to upload image': { fr: "Échec de l'envoi de l'image", ar: 'فشل رفع الصورة' },
};

/**
 * Returns `message` in `lang`. Unknown text is returned unchanged -- a message
 * in English is always better than no message, and messages built at runtime
 * (validation errors naming a field, for example) cannot be pre-translated.
 */
export function translateApiMessage(message: string, lang: Lang): string {
  if (lang === 'en' || !message) return message;
  const entry = API_MESSAGES[message];
  return entry ? entry[lang] : message;
}
