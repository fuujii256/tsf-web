
  var Module = typeof Module !== 'undefined' ? Module : {};

  if (!Module['expectedDataFileDownloads']) Module['expectedDataFileDownloads'] = 0;
  Module['expectedDataFileDownloads']++;
  (() => {
    // Do not attempt to redownload the virtual filesystem data when in a pthread or a Wasm Worker context.
    var isPthread = typeof ENVIRONMENT_IS_PTHREAD !== 'undefined' && ENVIRONMENT_IS_PTHREAD;
    var isWasmWorker = typeof ENVIRONMENT_IS_WASM_WORKER !== 'undefined' && ENVIRONMENT_IS_WASM_WORKER;
    if (isPthread || isWasmWorker) return;
    async function loadPackage(metadata) {

      var PACKAGE_PATH = '';
      if (typeof window === 'object') {
        PACKAGE_PATH = window['encodeURIComponent'](window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/')) + '/');
      } else if (typeof process === 'undefined' && typeof location !== 'undefined') {
        // web worker
        PACKAGE_PATH = encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf('/')) + '/');
      }
      var PACKAGE_NAME = 'D:/project/RSStudioProjects/TSF動作テスト/build/web/data/overrides-0.data';
      var REMOTE_PACKAGE_BASE = 'overrides-0.data';
      var REMOTE_PACKAGE_NAME = Module['locateFile'] ? Module['locateFile'](REMOTE_PACKAGE_BASE, '') : REMOTE_PACKAGE_BASE;
      var REMOTE_PACKAGE_SIZE = metadata['remote_package_size'];

      async function fetchRemotePackage(packageName, packageSize) {
        
        if (!Module['dataFileDownloads']) Module['dataFileDownloads'] = {};
        try {
          var response = await fetch(packageName);
        } catch (e) {
          throw new Error(`Network Error: ${packageName}`, {e});
        }
        if (!response.ok) {
          throw new Error(`${response.status}: ${response.url}`);
        }

        const chunks = [];
        const headers = response.headers;
        const total = Number(headers.get('Content-Length') || packageSize);
        let loaded = 0;

        Module['setStatus'] && Module['setStatus']('Downloading data...');
        const reader = response.body.getReader();

        while (1) {
          var {done, value} = await reader.read();
          if (done) break;
          chunks.push(value);
          loaded += value.length;
          Module['dataFileDownloads'][packageName] = {loaded, total};

          let totalLoaded = 0;
          let totalSize = 0;

          for (const download of Object.values(Module['dataFileDownloads'])) {
            totalLoaded += download.loaded;
            totalSize += download.total;
          }

          Module['setStatus'] && Module['setStatus'](`Downloading data... (${totalLoaded}/${totalSize})`);
        }

        const packageData = new Uint8Array(chunks.map((c) => c.length).reduce((a, b) => a + b, 0));
        let offset = 0;
        for (const chunk of chunks) {
          packageData.set(chunk, offset);
          offset += chunk.length;
        }
        return packageData.buffer;
      }

      var fetchPromise;
      var fetched = Module['getPreloadedPackage'] && Module['getPreloadedPackage'](REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);

      if (!fetched) {
        // Note that we don't use await here because we want to execute the
        // the rest of this function immediately.
        fetchPromise = fetchRemotePackage(REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);
      }

    async function runWithFS(Module) {

      function assert(check, msg) {
        if (!check) throw new Error(msg);
      }
Module['FS_createPath']("/", "overrides", true, true);
Module['FS_createPath']("/overrides", "audio", true, true);
Module['FS_createPath']("/overrides/audio", "fm", true, true);
Module['FS_createPath']("/overrides/audio/fm", "77794baa09f3d7a2bddb13722a093ddff43fa20c4e4c5caebf2ba4be5599a35c", true, true);
Module['FS_createPath']("/overrides", "characters", true, true);
Module['FS_createPath']("/overrides", "data", true, true);

      async function processPackageData(arrayBuffer) {
        assert(arrayBuffer, 'Loading data file failed.');
        assert(arrayBuffer.constructor.name === ArrayBuffer.name, 'bad input to processPackageData ' + arrayBuffer.constructor.name);
        var byteArray = new Uint8Array(arrayBuffer);
        var curr;
        // Reuse the bytearray from the XHR as the source for file reads.
          for (var file of metadata['files']) {
            var name = file['filename'];
            var data = byteArray.subarray(file['start'], file['end']);
            // canOwn this data in the filesystem, it is a slice into the heap that will never change
        Module['FS_createDataFile'](name, null, data, true, true, true);
          }
          Module['removeRunDependency']('datafile_D:/project/RSStudioProjects/TSF動作テスト/build/web/data/overrides-0.data');
      }
      Module['addRunDependency']('datafile_D:/project/RSStudioProjects/TSF動作テスト/build/web/data/overrides-0.data');

      if (!Module['preloadResults']) Module['preloadResults'] = {};

      Module['preloadResults'][PACKAGE_NAME] = {fromCache: false};
      if (!fetched) {
        fetched = await fetchPromise;
      }
      await processPackageData(fetched);

    }
    // Detect whether the module JS file has already been loaded.
    if (Module['FS_createPath']) {
      runWithFS(Module);
    } else {
      if (!Module['preRun']) Module['preRun'] = [];
      Module['preRun'].push(runWithFS); // FS is not initialized yet, wait for it
    }

    }
    loadPackage({"files": [{"filename": "/overrides/audio/bgm_title.fm", "start": 0, "end": 85}, {"filename": "/overrides/audio/fm/77794baa09f3d7a2bddb13722a093ddff43fa20c4e4c5caebf2ba4be5599a35c/music.mml", "start": 85, "end": 9792}, {"filename": "/overrides/audio/fm/77794baa09f3d7a2bddb13722a093ddff43fa20c4e4c5caebf2ba4be5599a35c/music.mml.deps.json", "start": 9792, "end": 9924}, {"filename": "/overrides/characters/Plana11.png", "start": 9924, "end": 1416322}, {"filename": "/overrides/characters/plana_01.png", "start": 1416322, "end": 2842518}, {"filename": "/overrides/characters/plana_02.png", "start": 2842518, "end": 4169008}, {"filename": "/overrides/characters/plana_03.png", "start": 4169008, "end": 5624762}, {"filename": "/overrides/characters/plana_04.png", "start": 5624762, "end": 6855412}, {"filename": "/overrides/characters/plana_05.png", "start": 6855412, "end": 8274732}, {"filename": "/overrides/characters/plana_06.png", "start": 8274732, "end": 9710291}, {"filename": "/overrides/characters/plana_07.png", "start": 9710291, "end": 11372150}, {"filename": "/overrides/characters/plana_08.png", "start": 11372150, "end": 12963202}, {"filename": "/overrides/characters/plana_09.png", "start": 12963202, "end": 14526384}, {"filename": "/overrides/characters/plana_10.png", "start": 14526384, "end": 15937800}, {"filename": "/overrides/characters/plana_11.png", "start": 15937800, "end": 17458867}, {"filename": "/overrides/characters/plana_12.png", "start": 17458867, "end": 18888472}, {"filename": "/overrides/characters/plana_13.png", "start": 18888472, "end": 20377706}, {"filename": "/overrides/characters/plana_14.png", "start": 20377706, "end": 21952274}, {"filename": "/overrides/data/enemy_spawns.json", "start": 21952274, "end": 21971856}, {"filename": "/overrides/data/game_config.json", "start": 21971856, "end": 21972609}, {"filename": "/overrides/data/plana_talks.json", "start": 21972609, "end": 21974348}, {"filename": "/overrides/data/story_ending.json", "start": 21974348, "end": 21981408}, {"filename": "/overrides/data/story_opening.json", "start": 21981408, "end": 21995254}], "remote_package_size": 21995254});

  })();
