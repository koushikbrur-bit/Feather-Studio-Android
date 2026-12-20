/* Android app glue: runs only inside the Capacitor app, does nothing in a normal browser. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = function () { return C.Plugins || {}; };

  function toast(m) { try { (window.toast || function () { })(m); } catch (e) { } }
  function clean(n) { return String(n || 'file').replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 80) || 'file'; }

  // Android's web view cannot "download" a file. Save it to the app cache, then open the share sheet
  // so the person can choose Files, Drive, WhatsApp and so on.
  async function saveNative(href, name) {
    var FS = P().Filesystem, SH = P().Share;
    if (!FS || !SH) { toast('Saving is not available in this build.'); return; }
    try {
      var blob = await (await fetch(href)).blob();
      var b64 = await new Promise(function (res, rej) { var f = new FileReader(); f.onload = function () { res(String(f.result).split(',')[1] || ''); }; f.onerror = rej; f.readAsDataURL(blob); });
      var fn = clean(name), w = await FS.writeFile({ path: fn, data: b64, directory: 'CACHE' });
      await SH.share({ title: fn, url: w.uri, dialogTitle: 'Save or share ' + fn });
    } catch (e) {
      if (e && /cancel/i.test(String(e.message || e))) return;
      console.warn(e); toast('Could not save the file.');
    }
  }
  function isFile(a) { return a && a.tagName === 'A' && a.hasAttribute('download') && /^(blob:|data:)/.test(a.href || ''); }

  function patch(win) {
    try {
      if (win.__fsNative) return; win.__fsNative = 1;
      var proto = win.HTMLAnchorElement.prototype, orig = proto.click;
      proto.click = function () { if (isFile(this)) { saveNative(this.href, this.download); return; } return orig.apply(this, arguments); };
      win.document.addEventListener('click', function (e) { var a = e.target && e.target.closest && e.target.closest('a'); if (isFile(a)) { e.preventDefault(); e.stopPropagation(); saveNative(a.href, a.download); } }, true);
      // window.print() does nothing in a web view: tell the person instead of failing silently
      var op = win.print; win.print = function () { toast('Use Download or Export, then print the file from the share sheet.'); };
    } catch (e) { }
  }
  patch(window);
  // Documents, spreadsheets and presentations run inside frames: patch each one when it loads.
  document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IFRAME') { try { patch(e.target.contentWindow); } catch (x) { } } }, true);

  // Android back button: close a window, go back inside the app, and only leave from the home page.
  function visible(id) { var e = document.getElementById(id); return e && !e.hidden && e.offsetParent !== null ? e : null; }
  function onBack() {
    var d = document.querySelector('dialog[open]'); if (d) { try { d.close(); } catch (e) { } return; }
    var ids = ['wxBack', 'sxBack', 'slBack', 'phBack', 'btnBack', 'hmBack'];
    for (var i = 0; i < ids.length; i++) { var b = visible(ids[i]); if (b) { b.click(); return; } }
    var side = document.querySelector('.side.open, #side.open'); if (side) { document.body.click(); return; }
    var A = P().App; if (A && A.exitApp) A.exitApp();
  }
  function wire() { var A = P().App; if (A && A.addListener) A.addListener('backButton', onBack); }
  wire();
})();
