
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
      var PACKAGE_NAME = 'D:/project/RSStudioProjects/TSF動作テスト/build/web/data/assets-4.data';
      var REMOTE_PACKAGE_BASE = 'assets-4.data';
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
Module['FS_createPath']("/", "assets", true, true);
Module['FS_createPath']("/assets", "bg", true, true);
Module['FS_createPath']("/assets/bg", "title", true, true);
Module['FS_createPath']("/assets", "characters", true, true);
Module['FS_createPath']("/assets", "data", true, true);
Module['FS_createPath']("/assets/data", "stages", true, true);
Module['FS_createPath']("/assets/data/stages", "fire", true, true);
Module['FS_createPath']("/assets/data/stages", "fortress", true, true);
Module['FS_createPath']("/assets/data/stages", "ice", true, true);
Module['FS_createPath']("/assets/data/stages", "meteor", true, true);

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
          Module['removeRunDependency']('datafile_D:/project/RSStudioProjects/TSF動作テスト/build/web/data/assets-4.data');
      }
      Module['addRunDependency']('datafile_D:/project/RSStudioProjects/TSF動作テスト/build/web/data/assets-4.data');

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
    loadPackage({"files": [{"filename": "/assets/bg/start_plana.png", "start": 0, "end": 1372374}, {"filename": "/assets/bg/start_red_indi.png", "start": 1372374, "end": 1410430}, {"filename": "/assets/bg/start_ship.png", "start": 1410430, "end": 1543711}, {"filename": "/assets/bg/tile_00.png", "start": 1543711, "end": 1546698}, {"filename": "/assets/bg/tile_01.png", "start": 1546698, "end": 1549715}, {"filename": "/assets/bg/tile_02.png", "start": 1549715, "end": 1552800}, {"filename": "/assets/bg/tile_03.png", "start": 1552800, "end": 1555856}, {"filename": "/assets/bg/tile_04.png", "start": 1555856, "end": 1558858}, {"filename": "/assets/bg/tile_05.png", "start": 1558858, "end": 1561900}, {"filename": "/assets/bg/tile_06.png", "start": 1561900, "end": 1564972}, {"filename": "/assets/bg/tile_07.png", "start": 1564972, "end": 1568067}, {"filename": "/assets/bg/tile_08.png", "start": 1568067, "end": 1571147}, {"filename": "/assets/bg/tile_09.png", "start": 1571147, "end": 1574262}, {"filename": "/assets/bg/tile_10.png", "start": 1574262, "end": 1577282}, {"filename": "/assets/bg/tile_11.png", "start": 1577282, "end": 1580292}, {"filename": "/assets/bg/tile_12.png", "start": 1580292, "end": 1583335}, {"filename": "/assets/bg/tile_13.png", "start": 1583335, "end": 1586431}, {"filename": "/assets/bg/tile_14.png", "start": 1586431, "end": 1589447}, {"filename": "/assets/bg/tile_15.png", "start": 1589447, "end": 1592575}, {"filename": "/assets/bg/tile_16.png", "start": 1592575, "end": 1595691}, {"filename": "/assets/bg/tile_17.png", "start": 1595691, "end": 1598807}, {"filename": "/assets/bg/tile_18.png", "start": 1598807, "end": 1601941}, {"filename": "/assets/bg/tile_19.png", "start": 1601941, "end": 1604979}, {"filename": "/assets/bg/tile_20.png", "start": 1604979, "end": 1608005}, {"filename": "/assets/bg/tile_21.png", "start": 1608005, "end": 1611120}, {"filename": "/assets/bg/title/arona_ring.png", "start": 1611120, "end": 1633750}, {"filename": "/assets/bg/title/crest.png", "start": 1633750, "end": 2037633}, {"filename": "/assets/bg/title/flyby.png", "start": 2037633, "end": 2089225}, {"filename": "/assets/bg/title/gleam.png", "start": 2089225, "end": 2104319}, {"filename": "/assets/bg/title/glint.png", "start": 2104319, "end": 2117170}, {"filename": "/assets/bg/title/guide.png", "start": 2117170, "end": 2119629}, {"filename": "/assets/bg/title/orbit.png", "start": 2119629, "end": 4379992}, {"filename": "/assets/bg/title/plana_ring.png", "start": 4379992, "end": 4410225}, {"filename": "/assets/bg/title/reflection.png", "start": 4410225, "end": 4422213}, {"filename": "/assets/bg/title/selected.png", "start": 4422213, "end": 4435057}, {"filename": "/assets/bg/title/standby.png", "start": 4435057, "end": 4442565}, {"filename": "/assets/bg/title/trim.png", "start": 4442565, "end": 4504947}, {"filename": "/assets/bg/title_main.png", "start": 4504947, "end": 6538280}, {"filename": "/assets/bg/title_scroll.png", "start": 6538280, "end": 6998561}, {"filename": "/assets/bg/ui_screen_bg.png", "start": 6998561, "end": 7004232}, {"filename": "/assets/characters/Abangald1.png", "start": 7004232, "end": 7294272}, {"filename": "/assets/characters/Arona10.png", "start": 7294272, "end": 8945374}, {"filename": "/assets/characters/Arona11.png", "start": 8945374, "end": 10648564}, {"filename": "/assets/characters/Arona14.png", "start": 10648564, "end": 12340827}, {"filename": "/assets/characters/Arona15.png", "start": 12340827, "end": 13721385}, {"filename": "/assets/characters/Arona16.png", "start": 13721385, "end": 15112346}, {"filename": "/assets/characters/Arona17.png", "start": 15112346, "end": 16819217}, {"filename": "/assets/characters/Opening1Window.png", "start": 16819217, "end": 16828886}, {"filename": "/assets/characters/Plana11.png", "start": 16828886, "end": 17941879}, {"filename": "/assets/characters/Plana3.png", "start": 17941879, "end": 18931073}, {"filename": "/assets/characters/Plana4.png", "start": 18931073, "end": 19931594}, {"filename": "/assets/characters/plana_01.png", "start": 19931594, "end": 20874653}, {"filename": "/assets/characters/plana_02.png", "start": 20874653, "end": 21912656}, {"filename": "/assets/characters/plana_03.png", "start": 21912656, "end": 22901850}, {"filename": "/assets/characters/plana_04.png", "start": 22901850, "end": 23902371}, {"filename": "/assets/characters/plana_05.png", "start": 23902371, "end": 24923296}, {"filename": "/assets/characters/plana_06.png", "start": 24923296, "end": 25760198}, {"filename": "/assets/characters/plana_07.png", "start": 25760198, "end": 26934870}, {"filename": "/assets/characters/plana_08.png", "start": 26934870, "end": 28164155}, {"filename": "/assets/characters/plana_09.png", "start": 28164155, "end": 29262942}, {"filename": "/assets/characters/plana_10.png", "start": 29262942, "end": 30329039}, {"filename": "/assets/characters/plana_11.png", "start": 30329039, "end": 31442032}, {"filename": "/assets/characters/plana_12.png", "start": 31442032, "end": 32335476}, {"filename": "/assets/characters/plana_13.png", "start": 32335476, "end": 33245408}, {"filename": "/assets/characters/plana_14.png", "start": 33245408, "end": 34307449}, {"filename": "/assets/characters/yuuka1.png", "start": 34307449, "end": 35378579}, {"filename": "/assets/characters/yuuka2.png", "start": 35378579, "end": 36572748}, {"filename": "/assets/characters/yuuka3.png", "start": 36572748, "end": 37711969}, {"filename": "/assets/characters/yuuka5.png", "start": 37711969, "end": 39056180}, {"filename": "/assets/characters/yuuka6.png", "start": 39056180, "end": 40219515}, {"filename": "/assets/data/bg_map.json", "start": 40219515, "end": 40338206}, {"filename": "/assets/data/enemy_spawns.json", "start": 40338206, "end": 40360417}, {"filename": "/assets/data/game_config.json", "start": 40360417, "end": 40361046}, {"filename": "/assets/data/plana_talks.json", "start": 40361046, "end": 40362741}, {"filename": "/assets/data/stages/fire/bg_map.json", "start": 40362741, "end": 40427655}, {"filename": "/assets/data/stages/fire/enemy_spawns.json", "start": 40427655, "end": 40437109}, {"filename": "/assets/data/stages/fire/plana_talks.json", "start": 40437109, "end": 40438250}, {"filename": "/assets/data/stages/fire/stage_config.json", "start": 40438250, "end": 40439453}, {"filename": "/assets/data/stages/fortress/bg_map.json", "start": 40439453, "end": 40523799}, {"filename": "/assets/data/stages/fortress/enemy_spawns.json", "start": 40523799, "end": 40530731}, {"filename": "/assets/data/stages/fortress/plana_talks.json", "start": 40530731, "end": 40531854}, {"filename": "/assets/data/stages/fortress/stage_config.json", "start": 40531854, "end": 40532990}, {"filename": "/assets/data/stages/ice/bg_map.json", "start": 40532990, "end": 40596820}, {"filename": "/assets/data/stages/ice/enemy_spawns.json", "start": 40596820, "end": 40605802}, {"filename": "/assets/data/stages/ice/plana_talks.json", "start": 40605802, "end": 40607220}, {"filename": "/assets/data/stages/ice/stage_config.json", "start": 40607220, "end": 40608420}, {"filename": "/assets/data/stages/meteor/bg_map.json", "start": 40608420, "end": 40673721}, {"filename": "/assets/data/stages/meteor/enemy_spawns.json", "start": 40673721, "end": 40682703}, {"filename": "/assets/data/stages/meteor/plana_talks.json", "start": 40682703, "end": 40684136}, {"filename": "/assets/data/stages/meteor/stage_config.json", "start": 40684136, "end": 40685344}, {"filename": "/assets/data/story_ending.json", "start": 40685344, "end": 40690468}, {"filename": "/assets/data/story_opening.json", "start": 40690468, "end": 40699643}], "remote_package_size": 40699643});

  })();
