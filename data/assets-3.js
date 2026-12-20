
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
      var PACKAGE_NAME = 'D:/project/RSStudioProjects/TSF動作テスト/build/web/data/assets-3.data';
      var REMOTE_PACKAGE_BASE = 'assets-3.data';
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
Module['FS_createPath']("/assets", "audio", true, true);
Module['FS_createPath']("/assets", "bg", true, true);
Module['FS_createPath']("/assets/bg", "fire", true, true);
Module['FS_createPath']("/assets/bg", "fortress", true, true);
Module['FS_createPath']("/assets/bg", "ice", true, true);
Module['FS_createPath']("/assets/bg", "meteor", true, true);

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
          Module['removeRunDependency']('datafile_D:/project/RSStudioProjects/TSF動作テスト/build/web/data/assets-3.data');
      }
      Module['addRunDependency']('datafile_D:/project/RSStudioProjects/TSF動作テスト/build/web/data/assets-3.data');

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
    loadPackage({"files": [{"filename": "/assets/audio/bgm_story1.wav", "start": 0, "end": 2095454}, {"filename": "/assets/audio/bgm_story2.wav", "start": 2095454, "end": 4555832}, {"filename": "/assets/audio/bgm_timeover.wav", "start": 4555832, "end": 5435150}, {"filename": "/assets/audio/bgm_title.wav", "start": 5435150, "end": 15366548}, {"filename": "/assets/audio/bgm_warning.wav", "start": 15366548, "end": 15529126}, {"filename": "/assets/audio/se_boss_destroy.wav", "start": 15529126, "end": 15635244}, {"filename": "/assets/audio/se_boss_warning.wav", "start": 15635244, "end": 15758768}, {"filename": "/assets/audio/se_enemy_damage.wav", "start": 15758768, "end": 15794232}, {"filename": "/assets/audio/se_enemy_destroy.wav", "start": 15794232, "end": 15803388}, {"filename": "/assets/audio/se_player_dead.wav", "start": 15803388, "end": 15909762}, {"filename": "/assets/audio/se_powerup1.wav", "start": 15909762, "end": 15938466}, {"filename": "/assets/audio/se_powerup2.wav", "start": 15938466, "end": 15962672}, {"filename": "/assets/audio/se_shot.wav", "start": 15962672, "end": 15974292}, {"filename": "/assets/audio/voice_arona_hassin.wav", "start": 15974292, "end": 16099810}, {"filename": "/assets/audio/voice_departure.wav", "start": 16099810, "end": 16276288}, {"filename": "/assets/audio/voice_plana_0.wav", "start": 16276288, "end": 16518542}, {"filename": "/assets/audio/voice_plana_1.wav", "start": 16518542, "end": 16719324}, {"filename": "/assets/audio/voice_plana_2.wav", "start": 16719324, "end": 16964650}, {"filename": "/assets/audio/voice_plana_3.wav", "start": 16964650, "end": 17162360}, {"filename": "/assets/audio/voice_plana_4.wav", "start": 17162360, "end": 17398982}, {"filename": "/assets/audio/voice_plana_5.wav", "start": 17398982, "end": 17653012}, {"filename": "/assets/audio/voice_plana_boss.wav", "start": 17653012, "end": 17929598}, {"filename": "/assets/audio/voice_plana_clear.wav", "start": 17929598, "end": 18096594}, {"filename": "/assets/audio/voice_plana_gameover.wav", "start": 18096594, "end": 18318054}, {"filename": "/assets/audio/voice_plana_go.wav", "start": 18318054, "end": 18362676}, {"filename": "/assets/bg/bg_Vicaropraner.png", "start": 18362676, "end": 18930804}, {"filename": "/assets/bg/bg_YuukaBG1.png", "start": 18930804, "end": 19884300}, {"filename": "/assets/bg/bg_YuukaBG2_2.png", "start": 19884300, "end": 20146409}, {"filename": "/assets/bg/bg_captainTeacher.png", "start": 20146409, "end": 20867116}, {"filename": "/assets/bg/bg_commanderRoom.png", "start": 20867116, "end": 22358698}, {"filename": "/assets/bg/bg_end_scene.png", "start": 22358698, "end": 24035065}, {"filename": "/assets/bg/bg_enemies.png", "start": 24035065, "end": 25051653}, {"filename": "/assets/bg/bg_simple.png", "start": 25051653, "end": 25429276}, {"filename": "/assets/bg/bg_star.png", "start": 25429276, "end": 25437736}, {"filename": "/assets/bg/fire/bomb_bg.png", "start": 25437736, "end": 25467066}, {"filename": "/assets/bg/fire/cliff.png", "start": 25467066, "end": 25661853}, {"filename": "/assets/bg/fire/debris.png", "start": 25661853, "end": 25755257}, {"filename": "/assets/bg/fire/foreground.png", "start": 25755257, "end": 25909899}, {"filename": "/assets/bg/fire/island.png", "start": 25909899, "end": 26245046}, {"filename": "/assets/bg/fire/midground.png", "start": 26245046, "end": 26710880}, {"filename": "/assets/bg/fire/structure.png", "start": 26710880, "end": 27339489}, {"filename": "/assets/bg/fire/structure_light.png", "start": 27339489, "end": 27559304}, {"filename": "/assets/bg/fire/tile_00.png", "start": 27559304, "end": 27589014}, {"filename": "/assets/bg/fire/tile_00_f1.png", "start": 27589014, "end": 27618772}, {"filename": "/assets/bg/fire/tile_00_f2.png", "start": 27618772, "end": 27648476}, {"filename": "/assets/bg/fire/tile_01.png", "start": 27648476, "end": 27680620}, {"filename": "/assets/bg/fire/tile_01_f1.png", "start": 27680620, "end": 27712992}, {"filename": "/assets/bg/fire/tile_01_f2.png", "start": 27712992, "end": 27745085}, {"filename": "/assets/bg/fire/tile_02.png", "start": 27745085, "end": 27778518}, {"filename": "/assets/bg/fire/tile_03.png", "start": 27778518, "end": 27808395}, {"filename": "/assets/bg/fire/tile_04.png", "start": 27808395, "end": 27838854}, {"filename": "/assets/bg/fire/tile_05.png", "start": 27838854, "end": 27869778}, {"filename": "/assets/bg/fire/tile_06.png", "start": 27869778, "end": 27900362}, {"filename": "/assets/bg/fire/tile_07.png", "start": 27900362, "end": 27932383}, {"filename": "/assets/bg/fire/tile_08.png", "start": 27932383, "end": 27963860}, {"filename": "/assets/bg/fire/tile_09.png", "start": 27963860, "end": 27996617}, {"filename": "/assets/bg/fire/tile_10.png", "start": 27996617, "end": 28028764}, {"filename": "/assets/bg/fire/tile_11.png", "start": 28028764, "end": 28060305}, {"filename": "/assets/bg/fire/tile_12.png", "start": 28060305, "end": 28092449}, {"filename": "/assets/bg/fire/tile_13.png", "start": 28092449, "end": 28124419}, {"filename": "/assets/bg/fire/tile_14.png", "start": 28124419, "end": 28155534}, {"filename": "/assets/bg/fire/tile_15.png", "start": 28155534, "end": 28187564}, {"filename": "/assets/bg/fire/tile_16.png", "start": 28187564, "end": 28220106}, {"filename": "/assets/bg/fire/tile_17.png", "start": 28220106, "end": 28251706}, {"filename": "/assets/bg/fire/tile_18.png", "start": 28251706, "end": 28251969}, {"filename": "/assets/bg/fire/tile_19.png", "start": 28251969, "end": 28280269}, {"filename": "/assets/bg/fire/tile_20.png", "start": 28280269, "end": 28280532}, {"filename": "/assets/bg/fire/tile_21.png", "start": 28280532, "end": 28280853}, {"filename": "/assets/bg/fortress/bomb_bg.png", "start": 28280853, "end": 28312651}, {"filename": "/assets/bg/fortress/cliff.png", "start": 28312651, "end": 28510418}, {"filename": "/assets/bg/fortress/debris.png", "start": 28510418, "end": 28613129}, {"filename": "/assets/bg/fortress/foreground.png", "start": 28613129, "end": 28710774}, {"filename": "/assets/bg/fortress/island.png", "start": 28710774, "end": 29075375}, {"filename": "/assets/bg/fortress/midground.png", "start": 29075375, "end": 29475654}, {"filename": "/assets/bg/fortress/structure.png", "start": 29475654, "end": 30164722}, {"filename": "/assets/bg/fortress/structure_light.png", "start": 30164722, "end": 30358422}, {"filename": "/assets/bg/fortress/tile_00.png", "start": 30358422, "end": 30390523}, {"filename": "/assets/bg/fortress/tile_01.png", "start": 30390523, "end": 30420259}, {"filename": "/assets/bg/fortress/tile_02.png", "start": 30420259, "end": 30456523}, {"filename": "/assets/bg/fortress/tile_03.png", "start": 30456523, "end": 30488408}, {"filename": "/assets/bg/fortress/tile_04.png", "start": 30488408, "end": 30517569}, {"filename": "/assets/bg/fortress/tile_05.png", "start": 30517569, "end": 30548323}, {"filename": "/assets/bg/fortress/tile_05_f1.png", "start": 30548323, "end": 30579127}, {"filename": "/assets/bg/fortress/tile_05_f2.png", "start": 30579127, "end": 30609873}, {"filename": "/assets/bg/fortress/tile_06.png", "start": 30609873, "end": 30642441}, {"filename": "/assets/bg/fortress/tile_07.png", "start": 30642441, "end": 30645334}, {"filename": "/assets/bg/fortress/tile_08.png", "start": 30645334, "end": 30676872}, {"filename": "/assets/bg/fortress/tile_09.png", "start": 30676872, "end": 30679752}, {"filename": "/assets/bg/fortress/tile_10.png", "start": 30679752, "end": 30711409}, {"filename": "/assets/bg/fortress/tile_11.png", "start": 30711409, "end": 30714222}, {"filename": "/assets/bg/fortress/tile_12.png", "start": 30714222, "end": 30717111}, {"filename": "/assets/bg/fortress/tile_13.png", "start": 30717111, "end": 30720039}, {"filename": "/assets/bg/fortress/tile_14.png", "start": 30720039, "end": 30751289}, {"filename": "/assets/bg/fortress/tile_14_f1.png", "start": 30751289, "end": 30782729}, {"filename": "/assets/bg/fortress/tile_14_f2.png", "start": 30782729, "end": 30813908}, {"filename": "/assets/bg/fortress/tile_15.png", "start": 30813908, "end": 30816814}, {"filename": "/assets/bg/fortress/tile_16.png", "start": 30816814, "end": 30819681}, {"filename": "/assets/bg/fortress/tile_17.png", "start": 30819681, "end": 30822580}, {"filename": "/assets/bg/fortress/tile_18.png", "start": 30822580, "end": 30825467}, {"filename": "/assets/bg/fortress/tile_19.png", "start": 30825467, "end": 30854360}, {"filename": "/assets/bg/fortress/tile_20.png", "start": 30854360, "end": 30857244}, {"filename": "/assets/bg/fortress/tile_21.png", "start": 30857244, "end": 30860186}, {"filename": "/assets/bg/ice/bomb_bg.png", "start": 30860186, "end": 30891468}, {"filename": "/assets/bg/ice/cliff.png", "start": 30891468, "end": 31111157}, {"filename": "/assets/bg/ice/debris.png", "start": 31111157, "end": 31186508}, {"filename": "/assets/bg/ice/foreground.png", "start": 31186508, "end": 31325588}, {"filename": "/assets/bg/ice/island.png", "start": 31325588, "end": 31617662}, {"filename": "/assets/bg/ice/midground.png", "start": 31617662, "end": 32025344}, {"filename": "/assets/bg/ice/structure.png", "start": 32025344, "end": 32588506}, {"filename": "/assets/bg/ice/structure_light.png", "start": 32588506, "end": 33022048}, {"filename": "/assets/bg/ice/tile_00.png", "start": 33022048, "end": 33057943}, {"filename": "/assets/bg/ice/tile_00_f1.png", "start": 33057943, "end": 33094806}, {"filename": "/assets/bg/ice/tile_00_f2.png", "start": 33094806, "end": 33130250}, {"filename": "/assets/bg/ice/tile_01.png", "start": 33130250, "end": 33165714}, {"filename": "/assets/bg/ice/tile_02.png", "start": 33165714, "end": 33200487}, {"filename": "/assets/bg/ice/tile_03.png", "start": 33200487, "end": 33232000}, {"filename": "/assets/bg/ice/tile_04.png", "start": 33232000, "end": 33265504}, {"filename": "/assets/bg/ice/tile_05.png", "start": 33265504, "end": 33299571}, {"filename": "/assets/bg/ice/tile_05_f1.png", "start": 33299571, "end": 33334202}, {"filename": "/assets/bg/ice/tile_05_f2.png", "start": 33334202, "end": 33368044}, {"filename": "/assets/bg/ice/tile_06.png", "start": 33368044, "end": 33402436}, {"filename": "/assets/bg/ice/tile_07.png", "start": 33402436, "end": 33437868}, {"filename": "/assets/bg/ice/tile_08.png", "start": 33437868, "end": 33471288}, {"filename": "/assets/bg/ice/tile_09.png", "start": 33471288, "end": 33474176}, {"filename": "/assets/bg/ice/tile_10.png", "start": 33474176, "end": 33477065}, {"filename": "/assets/bg/ice/tile_11.png", "start": 33477065, "end": 33479878}, {"filename": "/assets/bg/ice/tile_12.png", "start": 33479878, "end": 33482767}, {"filename": "/assets/bg/ice/tile_13.png", "start": 33482767, "end": 33485695}, {"filename": "/assets/bg/ice/tile_14.png", "start": 33485695, "end": 33488574}, {"filename": "/assets/bg/ice/tile_15.png", "start": 33488574, "end": 33491479}, {"filename": "/assets/bg/ice/tile_16.png", "start": 33491479, "end": 33494347}, {"filename": "/assets/bg/ice/tile_17.png", "start": 33494347, "end": 33497253}, {"filename": "/assets/bg/ice/tile_18.png", "start": 33497253, "end": 33500137}, {"filename": "/assets/bg/ice/tile_19.png", "start": 33500137, "end": 33530523}, {"filename": "/assets/bg/ice/tile_20.png", "start": 33530523, "end": 33533414}, {"filename": "/assets/bg/ice/tile_21.png", "start": 33533414, "end": 33536352}, {"filename": "/assets/bg/meteor/bomb_bg.png", "start": 33536352, "end": 33566951}, {"filename": "/assets/bg/meteor/cliff.png", "start": 33566951, "end": 33792625}, {"filename": "/assets/bg/meteor/debris.png", "start": 33792625, "end": 33883235}, {"filename": "/assets/bg/meteor/foreground.png", "start": 33883235, "end": 34107310}, {"filename": "/assets/bg/meteor/island.png", "start": 34107310, "end": 34506013}, {"filename": "/assets/bg/meteor/midground.png", "start": 34506013, "end": 34974592}, {"filename": "/assets/bg/meteor/structure.png", "start": 34974592, "end": 35664904}, {"filename": "/assets/bg/meteor/structure_light.png", "start": 35664904, "end": 35789425}, {"filename": "/assets/bg/meteor/tile_00.png", "start": 35789425, "end": 35822392}, {"filename": "/assets/bg/meteor/tile_01.png", "start": 35822392, "end": 35825251}, {"filename": "/assets/bg/meteor/tile_02.png", "start": 35825251, "end": 35859409}, {"filename": "/assets/bg/meteor/tile_03.png", "start": 35859409, "end": 35890465}, {"filename": "/assets/bg/meteor/tile_04.png", "start": 35890465, "end": 35893276}, {"filename": "/assets/bg/meteor/tile_05.png", "start": 35893276, "end": 35896141}, {"filename": "/assets/bg/meteor/tile_06.png", "start": 35896141, "end": 35899036}, {"filename": "/assets/bg/meteor/tile_07.png", "start": 35899036, "end": 35901929}, {"filename": "/assets/bg/meteor/tile_08.png", "start": 35901929, "end": 35935382}, {"filename": "/assets/bg/meteor/tile_08_f1.png", "start": 35935382, "end": 35969237}, {"filename": "/assets/bg/meteor/tile_09.png", "start": 35969237, "end": 36001989}, {"filename": "/assets/bg/meteor/tile_09_f1.png", "start": 36001989, "end": 36035062}, {"filename": "/assets/bg/meteor/tile_10.png", "start": 36035062, "end": 36067237}, {"filename": "/assets/bg/meteor/tile_11.png", "start": 36067237, "end": 36100118}, {"filename": "/assets/bg/meteor/tile_12.png", "start": 36100118, "end": 36133712}, {"filename": "/assets/bg/meteor/tile_13.png", "start": 36133712, "end": 36136639}, {"filename": "/assets/bg/meteor/tile_14.png", "start": 36136639, "end": 36139509}, {"filename": "/assets/bg/meteor/tile_15.png", "start": 36139509, "end": 36142411}, {"filename": "/assets/bg/meteor/tile_16.png", "start": 36142411, "end": 36145280}, {"filename": "/assets/bg/meteor/tile_17.png", "start": 36145280, "end": 36148180}, {"filename": "/assets/bg/meteor/tile_18.png", "start": 36148180, "end": 36151067}, {"filename": "/assets/bg/meteor/tile_19.png", "start": 36151067, "end": 36180905}, {"filename": "/assets/bg/meteor/tile_20.png", "start": 36180905, "end": 36183789}, {"filename": "/assets/bg/meteor/tile_21.png", "start": 36183789, "end": 36186729}, {"filename": "/assets/bg/stage_preview_fire.png", "start": 36186729, "end": 37094094}, {"filename": "/assets/bg/stage_preview_fortress.png", "start": 37094094, "end": 38046984}, {"filename": "/assets/bg/stage_preview_ice.png", "start": 38046984, "end": 38937615}, {"filename": "/assets/bg/stage_preview_meteor.png", "start": 38937615, "end": 39858733}, {"filename": "/assets/bg/start_arona.png", "start": 39858733, "end": 41055410}, {"filename": "/assets/bg/start_backfire_0.png", "start": 41055410, "end": 41088950}, {"filename": "/assets/bg/start_backfire_1.png", "start": 41088950, "end": 41122419}, {"filename": "/assets/bg/start_backfire_2.png", "start": 41122419, "end": 41159039}, {"filename": "/assets/bg/start_backfire_3.png", "start": 41159039, "end": 41192175}, {"filename": "/assets/bg/start_base.png", "start": 41192175, "end": 41249824}], "remote_package_size": 41249824});

  })();
