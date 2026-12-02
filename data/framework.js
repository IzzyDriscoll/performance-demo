// Chooses which scorecard the app uses.
//   'simple'   — the shorter, plain-English scorecard (data/framework-simple.js)
//   'original' — the full scorecard from the spreadsheet, unchanged (data/framework-original.js)
//
// To go back to the original for everyone, change DEFAULT_VERSION to 'original'.
// People can also switch on the "Scorecard & talent bar" page; that choice is
// remembered in their own browser only.
(function () {
  var DEFAULT_VERSION = 'simple';
  var KEY = 'neutreeno-scorecard-version';
  var v = null;
  try { v = localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }
  if (!window.FRAMEWORKS[v]) v = DEFAULT_VERSION;
  window.SCORECARD = { version: v, key: KEY, defaultVersion: DEFAULT_VERSION };
  window.FRAMEWORK = window.FRAMEWORKS[v];
})();
