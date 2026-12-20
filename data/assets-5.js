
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
      var PACKAGE_NAME = 'D:/project/RSStudioProjects/TSF動作テスト/build/web/data/assets-5.data';
      var REMOTE_PACKAGE_BASE = 'assets-5.data';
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
Module['FS_createPath']("/assets", "fonts", true, true);
Module['FS_createPath']("/assets", "scripts", true, true);
Module['FS_createPath']("/assets", "sprites", true, true);
Module['FS_createPath']("/assets/sprites", "palette", true, true);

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
          Module['removeRunDependency']('datafile_D:/project/RSStudioProjects/TSF動作テスト/build/web/data/assets-5.data');
      }
      Module['addRunDependency']('datafile_D:/project/RSStudioProjects/TSF動作テスト/build/web/data/assets-5.data');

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
    loadPackage({"files": [{"filename": "/assets/fonts/rounded-mplus-1m-regular.ttf", "start": 0, "end": 3190616}, {"filename": "/assets/scripts/ending.scn", "start": 3190616, "end": 3194366}, {"filename": "/assets/scripts/opening.scn", "start": 3194366, "end": 3202457}, {"filename": "/assets/sprites/backfire_0.png", "start": 3202457, "end": 3205429}, {"filename": "/assets/sprites/backfire_1.png", "start": 3205429, "end": 3208396}, {"filename": "/assets/sprites/backfire_2.png", "start": 3208396, "end": 3211357}, {"filename": "/assets/sprites/backfire_chg_0.png", "start": 3211357, "end": 3214636}, {"filename": "/assets/sprites/backfire_chg_1.png", "start": 3214636, "end": 3218143}, {"filename": "/assets/sprites/backfire_chg_2.png", "start": 3218143, "end": 3221653}, {"filename": "/assets/sprites/barrier_l.png", "start": 3221653, "end": 3228469}, {"filename": "/assets/sprites/barrier_r.png", "start": 3228469, "end": 3235285}, {"filename": "/assets/sprites/bomb_0.png", "start": 3235285, "end": 3238243}, {"filename": "/assets/sprites/bomb_1.png", "start": 3238243, "end": 3241283}, {"filename": "/assets/sprites/bomb_2.png", "start": 3241283, "end": 3244362}, {"filename": "/assets/sprites/bomb_3.png", "start": 3244362, "end": 3247465}, {"filename": "/assets/sprites/bomb_4.png", "start": 3247465, "end": 3250419}, {"filename": "/assets/sprites/bomb_bg.png", "start": 3250419, "end": 3250823}, {"filename": "/assets/sprites/boss_1.png", "start": 3250823, "end": 3262530}, {"filename": "/assets/sprites/boss_2.png", "start": 3262530, "end": 3274341}, {"filename": "/assets/sprites/boss_3.png", "start": 3274341, "end": 3298028}, {"filename": "/assets/sprites/boss_final.png", "start": 3298028, "end": 3347038}, {"filename": "/assets/sprites/boss_fire.png", "start": 3347038, "end": 3374930}, {"filename": "/assets/sprites/boss_ice.png", "start": 3374930, "end": 3411861}, {"filename": "/assets/sprites/boss_meteor.png", "start": 3411861, "end": 3451664}, {"filename": "/assets/sprites/ebullet_0.png", "start": 3451664, "end": 3454599}, {"filename": "/assets/sprites/ebullet_1.png", "start": 3454599, "end": 3457524}, {"filename": "/assets/sprites/ebullet_2.png", "start": 3457524, "end": 3460451}, {"filename": "/assets/sprites/ebullet_3.png", "start": 3460451, "end": 3463342}, {"filename": "/assets/sprites/enemy_a0.png", "start": 3463342, "end": 3464567}, {"filename": "/assets/sprites/enemy_a1.png", "start": 3464567, "end": 3465653}, {"filename": "/assets/sprites/enemy_a2.png", "start": 3465653, "end": 3466736}, {"filename": "/assets/sprites/enemy_antiloop.png", "start": 3466736, "end": 3471019}, {"filename": "/assets/sprites/enemy_b0.png", "start": 3471019, "end": 3471633}, {"filename": "/assets/sprites/enemy_b1.png", "start": 3471633, "end": 3472278}, {"filename": "/assets/sprites/enemy_b2.png", "start": 3472278, "end": 3472892}, {"filename": "/assets/sprites/enemy_b3.png", "start": 3472892, "end": 3473519}, {"filename": "/assets/sprites/enemy_c0.png", "start": 3473519, "end": 3476155}, {"filename": "/assets/sprites/enemy_c1.png", "start": 3476155, "end": 3478616}, {"filename": "/assets/sprites/enemy_c2.png", "start": 3478616, "end": 3481086}, {"filename": "/assets/sprites/enemy_d0.png", "start": 3481086, "end": 3483815}, {"filename": "/assets/sprites/enemy_d1.png", "start": 3483815, "end": 3485755}, {"filename": "/assets/sprites/enemy_d2.png", "start": 3485755, "end": 3486689}, {"filename": "/assets/sprites/enemy_d3.png", "start": 3486689, "end": 3488654}, {"filename": "/assets/sprites/enemy_d4.png", "start": 3488654, "end": 3489619}, {"filename": "/assets/sprites/enemy_e0.png", "start": 3489619, "end": 3490407}, {"filename": "/assets/sprites/enemy_e1.png", "start": 3490407, "end": 3491124}, {"filename": "/assets/sprites/enemy_e2.png", "start": 3491124, "end": 3491914}, {"filename": "/assets/sprites/enemy_fire_cruiser.png", "start": 3491914, "end": 3497325}, {"filename": "/assets/sprites/enemy_fire_drone.png", "start": 3497325, "end": 3502136}, {"filename": "/assets/sprites/enemy_fire_imp.png", "start": 3502136, "end": 3508565}, {"filename": "/assets/sprites/enemy_fire_serpent.png", "start": 3508565, "end": 3513347}, {"filename": "/assets/sprites/enemy_fire_turret.png", "start": 3513347, "end": 3518635}, {"filename": "/assets/sprites/enemy_g0.png", "start": 3518635, "end": 3521049}, {"filename": "/assets/sprites/enemy_h0.png", "start": 3521049, "end": 3522702}, {"filename": "/assets/sprites/enemy_h1.png", "start": 3522702, "end": 3523767}, {"filename": "/assets/sprites/enemy_h2.png", "start": 3523767, "end": 3525182}, {"filename": "/assets/sprites/enemy_i0.png", "start": 3525182, "end": 3527617}, {"filename": "/assets/sprites/enemy_i1.png", "start": 3527617, "end": 3529875}, {"filename": "/assets/sprites/enemy_i2.png", "start": 3529875, "end": 3532129}, {"filename": "/assets/sprites/enemy_ice_fortress.png", "start": 3532129, "end": 3538665}, {"filename": "/assets/sprites/enemy_ice_lancer.png", "start": 3538665, "end": 3543131}, {"filename": "/assets/sprites/enemy_ice_prism.png", "start": 3543131, "end": 3549427}, {"filename": "/assets/sprites/enemy_ice_shard.png", "start": 3549427, "end": 3554410}, {"filename": "/assets/sprites/enemy_ice_swan.png", "start": 3554410, "end": 3558855}, {"filename": "/assets/sprites/enemy_j0.png", "start": 3558855, "end": 3560238}, {"filename": "/assets/sprites/enemy_j1.png", "start": 3560238, "end": 3561135}, {"filename": "/assets/sprites/enemy_j2.png", "start": 3561135, "end": 3562261}, {"filename": "/assets/sprites/enemy_meteor_beetle.png", "start": 3562261, "end": 3565986}, {"filename": "/assets/sprites/enemy_meteor_cannon.png", "start": 3565986, "end": 3570591}, {"filename": "/assets/sprites/enemy_meteor_core.png", "start": 3570591, "end": 3576949}, {"filename": "/assets/sprites/enemy_meteor_drill.png", "start": 3576949, "end": 3581270}, {"filename": "/assets/sprites/enemy_meteor_rock.png", "start": 3581270, "end": 3585801}, {"filename": "/assets/sprites/palette/boss_1.png", "start": 3585801, "end": 3585968}, {"filename": "/assets/sprites/palette/boss_2.png", "start": 3585968, "end": 3586131}, {"filename": "/assets/sprites/palette/boss_3.png", "start": 3586131, "end": 3586350}, {"filename": "/assets/sprites/palette/boss_final.png", "start": 3586350, "end": 3586819}, {"filename": "/assets/sprites/palette/boss_fire.png", "start": 3586819, "end": 3587056}, {"filename": "/assets/sprites/palette/boss_ice.png", "start": 3587056, "end": 3587291}, {"filename": "/assets/sprites/palette/boss_meteor.png", "start": 3587291, "end": 3587526}, {"filename": "/assets/sprites/palette/enemy_a.png", "start": 3587526, "end": 3587710}, {"filename": "/assets/sprites/palette/enemy_antiloop.png", "start": 3587710, "end": 3587941}, {"filename": "/assets/sprites/palette/enemy_b.png", "start": 3587941, "end": 3588058}, {"filename": "/assets/sprites/palette/enemy_c.png", "start": 3588058, "end": 3588278}, {"filename": "/assets/sprites/palette/enemy_d.png", "start": 3588278, "end": 3588640}, {"filename": "/assets/sprites/palette/enemy_e.png", "start": 3588640, "end": 3588765}, {"filename": "/assets/sprites/palette/enemy_fire_cruiser.png", "start": 3588765, "end": 3588961}, {"filename": "/assets/sprites/palette/enemy_fire_drone.png", "start": 3588961, "end": 3589161}, {"filename": "/assets/sprites/palette/enemy_fire_imp.png", "start": 3589161, "end": 3589390}, {"filename": "/assets/sprites/palette/enemy_fire_serpent.png", "start": 3589390, "end": 3589596}, {"filename": "/assets/sprites/palette/enemy_fire_turret.png", "start": 3589596, "end": 3589794}, {"filename": "/assets/sprites/palette/enemy_g.png", "start": 3589794, "end": 3589908}, {"filename": "/assets/sprites/palette/enemy_h.png", "start": 3589908, "end": 3590034}, {"filename": "/assets/sprites/palette/enemy_i.png", "start": 3590034, "end": 3590155}, {"filename": "/assets/sprites/palette/enemy_ice_fortress.png", "start": 3590155, "end": 3590362}, {"filename": "/assets/sprites/palette/enemy_ice_lancer.png", "start": 3590362, "end": 3590574}, {"filename": "/assets/sprites/palette/enemy_ice_prism.png", "start": 3590574, "end": 3590809}, {"filename": "/assets/sprites/palette/enemy_ice_shard.png", "start": 3590809, "end": 3591031}, {"filename": "/assets/sprites/palette/enemy_ice_swan.png", "start": 3591031, "end": 3591157}, {"filename": "/assets/sprites/palette/enemy_j.png", "start": 3591157, "end": 3591294}, {"filename": "/assets/sprites/palette/enemy_meteor_beetle.png", "start": 3591294, "end": 3591459}, {"filename": "/assets/sprites/palette/enemy_meteor_cannon.png", "start": 3591459, "end": 3591647}, {"filename": "/assets/sprites/palette/enemy_meteor_core.png", "start": 3591647, "end": 3591927}, {"filename": "/assets/sprites/palette/enemy_meteor_drill.png", "start": 3591927, "end": 3592137}, {"filename": "/assets/sprites/palette/enemy_meteor_rock.png", "start": 3592137, "end": 3592386}, {"filename": "/assets/sprites/player.png", "start": 3592386, "end": 3608902}, {"filename": "/assets/sprites/player_0.png", "start": 3608902, "end": 3625418}, {"filename": "/assets/sprites/player_1.png", "start": 3625418, "end": 3641934}, {"filename": "/assets/sprites/player_2.png", "start": 3641934, "end": 3658450}, {"filename": "/assets/sprites/player_3.png", "start": 3658450, "end": 3674966}, {"filename": "/assets/sprites/player_4.png", "start": 3674966, "end": 3691482}, {"filename": "/assets/sprites/pow_a0.png", "start": 3691482, "end": 3694578}, {"filename": "/assets/sprites/pow_a1.png", "start": 3694578, "end": 3697647}, {"filename": "/assets/sprites/pow_a2.png", "start": 3697647, "end": 3700792}, {"filename": "/assets/sprites/pow_b0.png", "start": 3700792, "end": 3704330}, {"filename": "/assets/sprites/pow_b1.png", "start": 3704330, "end": 3707780}, {"filename": "/assets/sprites/pow_b2.png", "start": 3707780, "end": 3710893}, {"filename": "/assets/sprites/shot_0.png", "start": 3710893, "end": 3713812}, {"filename": "/assets/sprites/shot_1.png", "start": 3713812, "end": 3716763}, {"filename": "/assets/sprites/shot_2.png", "start": 3716763, "end": 3719719}, {"filename": "/assets/sprites/shot_3.png", "start": 3719719, "end": 3722673}, {"filename": "/assets/sprites/shot_4.png", "start": 3722673, "end": 3725623}, {"filename": "/assets/sprites/star_0.png", "start": 3725623, "end": 3728572}, {"filename": "/assets/sprites/star_1.png", "start": 3728572, "end": 3731519}, {"filename": "/assets/sprites/wing_lights_0.png", "start": 3731519, "end": 3748035}, {"filename": "/assets/sprites/wing_lights_1.png", "start": 3748035, "end": 3764551}, {"filename": "/assets/sprites/wing_lights_2.png", "start": 3764551, "end": 3781067}, {"filename": "/assets/sprites/wing_lights_3.png", "start": 3781067, "end": 3797583}, {"filename": "/assets/sprites/wing_lights_4.png", "start": 3797583, "end": 3814099}], "remote_package_size": 3814099});

  })();
