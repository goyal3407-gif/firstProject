(function () {
  var lang = 'en';
  try { if (localStorage.getItem('interior-language') === 'ar') lang = 'ar'; } catch (_) {}
  location.replace('/' + lang + '/' + location.search + location.hash);
})();
