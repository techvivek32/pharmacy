import 'package:flutter/widgets.dart';

/// Re-fetches a screen's server data when the app language changes.
///
/// Text the app owns is rebuilt by Flutter the moment the locale changes, but
/// anything the SERVER rendered -- a notification title, an order's status
/// line, a translated rejection reason -- was fetched in the old language and
/// stays that way. Before this, those lines only switched after a manual
/// pull-to-refresh, so half the screen changed language and half did not.
///
/// The tabs live in an IndexedStack, so a screen stays mounted (holding its
/// old data) while the language is changed on another tab. Reading the locale
/// inside didChangeDependencies is what subscribes this State to locale
/// changes; no provider or listener wiring is needed.
mixin ReloadOnLanguageChange<T extends StatefulWidget> on State<T> {
  Locale? _loadedForLocale;

  /// Re-request whatever this screen got from the server.
  void reloadForLanguageChange();

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final locale = Localizations.localeOf(context);
    // Skip the first call: the screen's own initState has just loaded.
    if (_loadedForLocale != null && _loadedForLocale != locale) {
      // Deferred to after this frame on purpose. A reload typically starts
      // with setState(_isLoading = true), and calling that while the
      // framework is still delivering dependency changes throws
      // "setState() called during build".
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) reloadForLanguageChange();
      });
    }
    _loadedForLocale = locale;
  }
}
