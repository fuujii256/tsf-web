/*
 * tsf_web.js - Teacher Star Fighter ブラウザ版（WebGL）の起動処理
 *
 * 1. game.json（tools/web/build_web.py が書く）を読む
 * 2. 素材パッケージ（Emscripten file_packager の .js/.data）とゲーム本体（.js/.wasm）を読み込む
 * 3. セーブ領域（IndexedDB）を /save/<save_id> に用意し、前回のセーブを読み戻す
 * 4. 「クリックして開始」で音を出せる状態にしてから、フォントを読み込んで main を呼ぶ
 *
 * file:// では動かない（wasm と .data の読み込みに HTTP が要る）。
 * ローカルでは `python tools/web/build_web.py --serve` で確かめる。
 */
(function () {
  'use strict';

  var overlay = document.getElementById('overlay');
  var statusEl = document.getElementById('status');
  var barEl = document.querySelector('#bar > div');
  var startBtn = document.getElementById('start');
  var errorEl = document.getElementById('error');
  var fsBtn = document.getElementById('fs');
  var canvas = document.getElementById('canvas');

  function setStatus(text) { statusEl.textContent = text || ''; }
  function setProgress(ratio) { barEl.style.width = Math.max(0, Math.min(1, ratio)) * 100 + '%'; }
  function showError(text) {
    errorEl.style.display = 'block';
    errorEl.textContent = text;
    overlay.style.display = 'flex';
    startBtn.style.display = 'none';
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error(src + ' を読み込めませんでした')); };
      document.body.appendChild(s);
    });
  }

  function webglAvailable() {
    try {
      var c = document.createElement('canvas');
      return !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch (e) {
      return false;
    }
  }

  if (location.protocol === 'file:') {
    showError('このページはファイルを直接開いても動きません。HTTP サーバーから開いてください\n' +
              '（ローカルでは python tools/web/build_web.py --serve）。');
    return;
  }
  if (typeof WebAssembly !== 'object') {
    showError('このブラウザは WebAssembly に対応していません。');
    return;
  }
  if (!webglAvailable()) {
    showError('このブラウザでは WebGL が使えません。');
    return;
  }

  fetch('game.json', { cache: 'no-cache' }).then(function (r) {
    if (!r.ok) throw new Error('game.json を読み込めませんでした（' + r.status + '）');
    return r.json();
  }).then(boot).catch(function (e) { showError(String(e && e.message || e)); });

  function boot(config) {
    var title = config.title || 'Teacher Star Fighter';
    document.title = title;
    document.getElementById('title').textContent = title;

    var saveDir = '/save/' + (config.save_id || 'tsf');
    var runtimeReady = false;
    var started = false;
    var syncing = false;
    var syncAgain = false;
    var totalBytes = config.total_bytes || 0;
    var packageProgress = {};

    function updateDownload() {
      if (!totalBytes) return;
      var done = 0;
      for (var k in packageProgress) done += packageProgress[k];
      setProgress(done / totalBytes);
      setStatus('素材を読み込んでいます… ' + (done / 1048576).toFixed(0) + ' / ' +
                (totalBytes / 1048576).toFixed(0) + ' MB');
    }

    var Module = {
      canvas: canvas,
      arguments: [],
      noInitialRun: true,
      print: function (text) { console.log(text); },
      printErr: function (text) { console.warn(text); },
      locateFile: function (path) { return path.endsWith('.data') ? 'data/' + path : path; },
      setStatus: function (text) {
        if (!text || started) return;
        /* file_packager の進み具合 "Downloading data... (n/total)" を、パッケージごとに足し合わせる */
        var m = /\((\d+)\/(\d+)\)/.exec(text);
        if (m && totalBytes) return;
        setStatus(text);
      },
      monitorRunDependencies: function (left) {
        if (!runtimeReady && left > 0) setStatus('準備しています…（残り ' + left + '）');
      },
      preRun: [function () {
        /* セーブ領域: 作品ごとに別の IndexedDB（マウント位置がデータベース名になる） */
        Module.FS.mkdirTree(saveDir);
        Module.FS.mount(Module.IDBFS, {}, saveDir);
        Module.addRunDependency('tsf-save');
        Module.FS.syncfs(true, function (err) {
          if (err) console.warn('[TSF web] セーブの読み戻しに失敗しました', err);
          Module.removeRunDependency('tsf-save');
        });
        var env = config.env || {};
        for (var key in env) Module.ENV[key] = String(env[key]);
      }],
      onRuntimeInitialized: function () {
        runtimeReady = true;
        setProgress(1);
        setStatus('準備ができました');
        startBtn.style.display = 'inline-block';
        startBtn.focus();
      },
      onAbort: function (what) { showError('実行中に止まりました: ' + what); },
      /* セーブを書いたときに C 側（tsf_save.c）から呼ばれる */
      tsfSyncSave: function () {
        if (syncing) { syncAgain = true; return; }
        syncing = true;
        Module.FS.syncfs(false, function (err) {
          syncing = false;
          if (err) console.warn('[TSF web] セーブの保存に失敗しました', err);
          if (syncAgain) { syncAgain = false; Module.tsfSyncSave(); }
        });
      }
    };
    /* file_packager の読み込み処理は Module.dataFileDownloads に進み具合を書く */
    Module.dataFileDownloads = new Proxy({}, {
      set: function (target, key, value) {
        target[key] = value;
        if (value && typeof value.loaded === 'number') {
          packageProgress[key] = value.loaded;
          updateDownload();
        }
        return true;
      }
    });
    window.Module = Module;

    function findFont() {
      var name = 'fonts/rounded-mplus-1m-regular.ttf';
      var candidates = [];
      if (config.override_dir) candidates.push(config.override_dir + '/' + name);
      candidates.push((config.assets_dir || '/assets') + '/' + name);
      for (var i = 0; i < candidates.length; ++i) {
        try { return Module.FS.readFile(candidates[i]); } catch (e) { /* 次の候補 */ }
      }
      return null;
    }

    function start() {
      if (started || !runtimeReady) return;
      started = true;
      startBtn.disabled = true;
      setStatus('フォントを読み込んでいます…');
      var bytes = findFont();
      var fontReady = Promise.resolve();
      if (bytes && typeof FontFace === 'function') {
        var face = new FontFace('TSFGameFont', bytes);
        fontReady = face.load().then(function (loaded) { document.fonts.add(loaded); })
          .catch(function (e) { console.warn('[TSF web] フォントを読み込めませんでした', e); });
      }
      fontReady.then(function () {
        overlay.style.display = 'none';
        fsBtn.style.display = 'block';
        canvas.focus();
        try {
          Module.callMain(config.args || []);
        } catch (e) {
          /* ASYNCIFY でメインループがブラウザへ戻るとき 'unwind' が投げられる（正常） */
          if (e !== 'unwind' && !(e && e.name === 'ExitStatus')) showError('起動できませんでした: ' + (e && e.message || e));
        }
      });
    }

    startBtn.addEventListener('click', start);
    fsBtn.addEventListener('click', function () {
      var el = document.getElementById('stage');
      if (document.fullscreenElement) document.exitFullscreen();
      else if (el.requestFullscreen) el.requestFullscreen();
      canvas.focus();
    });
    window.addEventListener('pagehide', function () {
      if (runtimeReady) Module.tsfSyncSave();
    });

    var scripts = (config.packages || []).map(function (p) { return 'data/' + p; });
    scripts.push(config.runtime_js || 'gameteacherstarfighter.js');
    setStatus('読み込みを始めています…');
    scripts.reduce(function (chain, src) {
      return chain.then(function () { return loadScript(src); });
    }, Promise.resolve()).catch(function (e) { showError(String(e && e.message || e)); });
  }
})();
