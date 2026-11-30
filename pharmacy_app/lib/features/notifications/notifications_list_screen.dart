import 'package:flutter/material.dart';
import '../../core/theme/app_theme.dart';
import '../../models/notification_model.dart';
import '../../services/notification_service.dart';
import '../../core/localization/app_localizations.dart';
import '../home/screens/home_screen.dart';
import '../../../core/utils/reload_on_language_change.dart';

class NotificationsListScreen extends StatefulWidget {
  const NotificationsListScreen({super.key});

  @override
  State<NotificationsListScreen> createState() =>
      _NotificationsListScreenState();
}

class _NotificationsListScreenState extends State<NotificationsListScreen> with ReloadOnLanguageChange {
  /// Server-rendered text on this screen is fetched in the user's
  /// language, so it has to be asked for again when that changes.
  @override
  void reloadForLanguageChange() => _load();

  bool _loading = true;
  List<AppNotification> _items = [];

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    if (mounted) setState(() => _loading = true);
    final res = await NotificationService.fetch();
    if (!mounted) return;
    setState(() {
      _items = res.notifications;
      _loading = false;
    });
    // Mark everything read once the list has been opened.
    if (res.unreadCount > 0) {
      await NotificationService.markAllRead();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(AppLocalizations.of(context)!.translate('notifications')),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            onPressed: _loading ? null : _load,
          ),
        ],
      ),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : RefreshIndicator(
              onRefresh: _load,
              child: _items.isEmpty
                  ? _emptyState()
                  : ListView.separated(
                      physics: const AlwaysScrollableScrollPhysics(),
                      padding: const EdgeInsets.symmetric(vertical: 8),
                      itemCount: _items.length,
                      separatorBuilder: (_, __) =>
                          const Divider(height: 1, indent: 72),
                      itemBuilder: (context, i) => _tile(_items[i]),
                    ),
            ),
    );
  }

  Widget _emptyState() {
    final l10n = AppLocalizations.of(context)!;
    return LayoutBuilder(
      builder: (context, constraints) => SingleChildScrollView(
        physics: const AlwaysScrollableScrollPhysics(),
        child: ConstrainedBox(
          constraints: BoxConstraints(minHeight: constraints.maxHeight),
          child: Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(Icons.notifications_none,
                    size: 80, color: AppTheme.textSecondary.withValues(alpha: 0.4)),
                const SizedBox(height: 16),
                Text(l10n.translate('no_notifications_yet'),
                    style: Theme.of(context).textTheme.titleMedium),
                const SizedBox(height: 8),
                Text(
                  l10n.translate('notifications_empty_desc'),
                  style: const TextStyle(color: AppTheme.textSecondary),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  // Opens the screen most relevant to a notification: Requests tab for
  // prescription/quote notifications, Orders tab for order/payment/rider ones.
  void _handleTap(AppNotification n) {
    final t = n.type;
    int tab;
    if (t.startsWith('prescription') || t.startsWith('quote')) {
      tab = 1; // Requests
    } else if (t.startsWith('order') ||
        t.startsWith('payment') ||
        t.startsWith('rider') ||
        t.startsWith('delivery')) {
      tab = 2; // Orders
    } else {
      tab = 1;
    }
    Navigator.of(context).pop(); // back to home
    HomeScreen.goToTab(tab);
  }

  Widget _tile(AppNotification n) {
    final (icon, color) = _visual(n.type);
    return InkWell(
      onTap: () => _handleTap(n),
      child: Container(
      color: n.isRead ? null : AppTheme.primary.withValues(alpha: 0.05),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: 40,
              height: 40,
              decoration: BoxDecoration(
                color: color.withValues(alpha: 0.12),
                shape: BoxShape.circle,
              ),
              child: Icon(icon, color: color, size: 20),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          n.title,
                          style: TextStyle(
                            fontWeight:
                                n.isRead ? FontWeight.w600 : FontWeight.bold,
                            fontSize: 15,
                          ),
                        ),
                      ),
                      if (!n.isRead)
                        Container(
                          width: 8,
                          height: 8,
                          decoration: const BoxDecoration(
                            color: AppTheme.primary,
                            shape: BoxShape.circle,
                          ),
                        ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(n.body,
                      style: const TextStyle(
                          fontSize: 13, color: AppTheme.textSecondary)),
                  const SizedBox(height: 6),
                  Text(_timeAgo(n.createdAt),
                      style: TextStyle(
                          fontSize: 11,
                          color: AppTheme.textSecondary.withValues(alpha: 0.7))),
                ],
              ),
            ),
          ],
        ),
      ),
      ),
    );
  }

  String _timeAgo(DateTime dt) {
    final l10n = AppLocalizations.of(context)!;
    final d = DateTime.now().difference(dt);
    if (d.inSeconds < 60) return l10n.translate('just_now');
    if (d.inMinutes < 60) return '${d.inMinutes}${l10n.translate('minutes_ago')}';
    if (d.inHours < 24) return '${d.inHours}${l10n.translate('hours_ago')}';
    if (d.inDays < 7) return '${d.inDays}${l10n.translate('days_ago')}';
    return '${dt.day.toString().padLeft(2, '0')}/${dt.month.toString().padLeft(2, '0')}/${dt.year}';
  }

  (IconData, Color) _visual(String type) {
    switch (type) {
      case 'quote_received':
      case 'quote_updated':
        return (Icons.receipt_long, AppTheme.info);
      case 'prescription_submitted':
        return (Icons.upload_file, AppTheme.primary);
      case 'prescription_request':
        return (Icons.assignment_outlined, AppTheme.warning);
      case 'prescription_reassigned':
        return (Icons.swap_horiz, AppTheme.info);
      case 'prescription_expired':
      case 'quote_expired':
        return (Icons.timer_off_outlined, AppTheme.error);
      case 'rider_assigned':
      case 'rider_coming':
      case 'delivery_available':
        return (Icons.delivery_dining, AppTheme.info);
      case 'order_confirmed':
      case 'payment_confirmed':
        return (Icons.check_circle_outline, AppTheme.success);
      case 'payment_proof_received':
        return (Icons.payments_outlined, AppTheme.warning);
      case 'order_picked_up':
        return (Icons.shopping_bag_outlined, AppTheme.info);
      case 'order_in_transit':
        return (Icons.local_shipping_outlined, AppTheme.info);
      case 'order_delivered':
        return (Icons.done_all, AppTheme.success);
      case 'order_cancelled':
      case 'quote_cancelled':
        return (Icons.cancel_outlined, AppTheme.error);
      default:
        return (Icons.notifications_outlined, AppTheme.primary);
    }
  }
}
