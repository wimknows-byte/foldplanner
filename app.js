/* FoldPlanner v1.3 — Multimodal E-Folding Bike + Transitous & iRail Hub Planner
 * New in v1.3: Save any address, place, or station as Favorite via ★ star buttons or free search.
 * Open-Source Client-Side PWA (MIT License)
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'foldplanner_prefs_v12';
  const DEFAULT_WORKER_URL = 'https://autumn-water-6a68.wim-walraevens.workers.dev';

  function escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const I18N = {
    nl: {
      subtitle: 'E-plooifiets + Trein, Metro & Tram',
      installBtn: 'Installeer',
      settingsBtn: 'Instellingen',
      speedUnit: 'km/u',
      placeholderA: 'Vertrekpunt (adres, gemeente, station...)',
      placeholderB: 'Bestemming (adres, gemeente, station...)',
      placeholderFav: 'Zoek station of adres om toe te voegen...',
      favTitleAdd: 'Bewaar als favoriet',
      favTitleRemove: 'Verwijder uit favorieten',
      favEmpty: 'Nog geen favorieten opgeslagen.',
      depNow: 'Nu',
      depCustom: 'Uur',
      calcBtn: 'Bereken route',
      calculating: 'Bezig...',
      clickMap: 'Klik kaart =',
      legBike: 'Fietsroute',
      legTrain: 'OV',
      modeFast: '🚆🚇 Snelle lijnen (Trein/Metro/Tram)',
      modeAll: '🚌 + Bus (De Lijn/MIVB/TEC)',
      settingsTitle: 'Instellingen',
      tabLang: 'Taal',
      tabBike: 'Mijn fiets',
      tabFavs: 'Favorieten',
      tabApi: 'Worker API',
      lblSpeed: 'Kruissnelheid',
      lblFold: 'Opplooitijd + naar perron',
      lblUnfold: 'Uitplooitijd bij aankomst',
      lblRadius: 'Maximale fietsstraal naar hub',
      lblRelief: 'Reliëf-correctie (bergop / bergaf)',
      lblWorker: 'Cloudflare Worker URL (Transitous)',
      testWorker: 'Test verbinding',
      testingWorker: 'Testen...',
      workerOk: 'Verbonden met Cloudflare Worker (Transitous OK).',
      workerErr: 'Geen verbinding met Worker (iRail blijft actief als fallback).',
      workerHelp: 'Via deze Worker combineert FoldPlanner MIVB-metro, De Lijn, TEC en Europese treinen (Transitous) met live NMBS-data (iRail).',
      emptyHint: 'Kies vertrekpunt A en bestemming B (of tik op de kaart) om de snelste plooifiets + trein, metro of tram hubs te vergelijken.',
      fastest: 'SNELSTE',
      bikeOnlyBadge: '100% FIETS',
      directBikeTitle: 'Rechtstreeks fietsen (zonder OV)',
      doorToDoor: 'deur-tot-deur',
      directTrain: 'Rechtstreeks',
      oneTransfer: '1 overstap',
      nTransfers: '{n} overstappen',
      bikeTo: 'Fietsen naar {name}',
      foldAndWait: 'Opplooien & wachten ({fold}m)',
      unfoldAndBike: 'Uitplooien & fietsen ({unfold}m)',
      arriveStation: 'Bestemming aan halte/station',
      track: 'Spoor',
      downhill: 'bergaf',
      uphill: 'bergop',
      flat: 'vlak',
      jitWarn: '{wait} min wachttijd in {station}. Je kan later vertrekken!',
      jitBtn: 'Pas vertrektijd aan naar {time}',
      noRoutes: 'Geen verbinding gevonden binnen je fietsstraal. Probeer eventueel "+ Bus" of vergroot je fietsstraal in Instellingen.',
      gpsLoc: 'Mijn huidige locatie',
      gpsErr: 'Locatie kon niet bepaald worden. Controleer je GPS-toestemming.',
      mapPinA: 'Kaartpunt A',
      mapPinB: 'Kaartpunt B',
      tagStation: 'Station',
      tagPlace: 'Plaats',
      tagAddress: 'Adres',
      delBtn: 'Verwijder',
      installTitle: 'FoldPlanner op je telefoon zetten',
      installIntro: 'FoldPlanner werkt als een echte app zonder App Store en zonder reclame of tracking:',
      iosTitle: '📱 iPhone & iPad (Safari)',
      iosSteps: ['Open deze link in Safari.', 'Tik onderaan op het Deel-icoon (vierkantje met pijl omhoog).', 'Scroll omlaag en tik op "Zet op beginscherm".', 'Tik rechtsboven op "Voeg toe".'],
      androidTitle: '🤖 Android (Chrome / Edge)',
      androidSteps: ['Open deze link in Chrome.', 'Tik rechtsboven op het menu (⋮).', 'Kies "App installeren" of "Toevoegen aan startscherm".']
    },
    fr: {
      subtitle: 'Vélo Pliant + Train, Métro & Tram',
      installBtn: 'Installer',
      settingsBtn: 'Paramètres',
      speedUnit: 'km/h',
      placeholderA: 'Départ (adresse, commune, gare...)',
      placeholderB: 'Destination (adresse, commune, gare...)',
      placeholderFav: 'Chercher une gare ou adresse...',
      favTitleAdd: 'Enregistrer comme favori',
      favTitleRemove: 'Retirer des favoris',
      favEmpty: 'Aucun favori enregistré.',
      depNow: 'Maint.',
      depCustom: 'Heure',
      calcBtn: 'Calculer',
      calculating: 'Calcul...',
      clickMap: 'Clic carte =',
      legBike: 'Vélo',
      legTrain: 'TC',
      modeFast: '🚆🚇 Lignes rapides (Train/Métro/Tram)',
      modeAll: '🚌 + Bus (STIB/De Lijn/TEC)',
      settingsTitle: 'Paramètres',
      tabLang: 'Langue',
      tabBike: 'Mon vélo',
      tabFavs: 'Favoris',
      tabApi: 'API Worker',
      lblSpeed: 'Vitesse de croisière',
      lblFold: 'Temps de pliage + accès quai',
      lblUnfold: 'Temps de dépliage à l’arrivée',
      lblRadius: 'Rayon vélo max. vers une gare',
      lblRelief: 'Correction du relief (montée / descente)',
      lblWorker: 'URL Cloudflare Worker (Transitous)',
      testWorker: 'Tester la connexion',
      testingWorker: 'Test...',
      workerOk: 'Connecté au Cloudflare Worker (Transitous OK).',
      workerErr: 'Worker inaccessible (iRail reste actif en secours).',
      workerHelp: 'Via ce Worker, FoldPlanner combine métro STIB, De Lijn, TEC et trains européens (Transitous) avec les données SNCB en direct (iRail).',
      emptyHint: 'Choisissez un départ A et une destination B (ou touchez la carte) pour comparer les meilleures gares et stations de métro.',
      fastest: 'PLUS RAPIDE',
      bikeOnlyBadge: '100% VÉLO',
      directBikeTitle: 'Vélo direct (sans TC)',
      doorToDoor: 'porte-à-porte',
      directTrain: 'Direct',
      oneTransfer: '1 correspondance',
      nTransfers: '{n} correspondances',
      bikeTo: 'Vélo vers {name}',
      foldAndWait: 'Plier & attente ({fold}m)',
      unfoldAndBike: 'Déplier & vélo ({unfold}m)',
      arriveStation: 'Arrivée à la station',
      track: 'Voie',
      downhill: 'descente',
      uphill: 'montée',
      flat: 'plat',
      jitWarn: '{wait} min d’attente à {station}. Vous pouvez partir plus tard !',
      jitBtn: 'Ajuster le départ à {time}',
      noRoutes: 'Aucune liaison trouvée dans ce rayon. Essayez « + Bus » ou augmentez le rayon dans les Paramètres.',
      gpsLoc: 'Ma position actuelle',
      gpsErr: 'Impossible d’obtenir votre position GPS.',
      mapPinA: 'Point carte A',
      mapPinB: 'Point carte B',
      tagStation: 'Gare',
      tagPlace: 'Lieu',
      tagAddress: 'Adresse',
      delBtn: 'Supprimer',
      installTitle: 'Installer FoldPlanner sur votre téléphone',
      installIntro: 'FoldPlanner s’installe comme une application native, sans publicité ni pistage :',
      iosTitle: '📱 iPhone & iPad (Safari)',
      iosSteps: ['Ouvrez ce lien dans Safari.', 'Touchez l’icône Partager (carré avec flèche vers le haut).', 'Faites défiler et choisissez « Sur l’écran d’accueil ».', 'Touchez « Ajouter » en haut à droite.'],
      androidTitle: '🤖 Android (Chrome / Edge)',
      androidSteps: ['Ouvrez ce lien dans Chrome.', 'Touchez le menu (⋮) en haut à droite.', 'Choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».']
    },
    en: {
      subtitle: 'E-Folding Bike + Train, Metro & Tram',
      installBtn: 'Install',
      settingsBtn: 'Settings',
      speedUnit: 'km/h',
      placeholderA: 'Origin (address, municipality, station...)',
      placeholderB: 'Destination (address, municipality, station...)',
      placeholderFav: 'Search station or address to save...',
      favTitleAdd: 'Save as favorite',
      favTitleRemove: 'Remove from favorites',
      favEmpty: 'No favorites saved yet.',
      depNow: 'Now',
      depCustom: 'Time',
      calcBtn: 'Plan route',
      calculating: 'Planning...',
      clickMap: 'Tap map =',
      legBike: 'Bike route',
      legTrain: 'Transit',
      modeFast: '🚆🚇 Fast lines (Rail/Metro/Tram)',
      modeAll: '🚌 + Bus (De Lijn/STIB/TEC)',
      settingsTitle: 'Settings',
      tabLang: 'Language',
      tabBike: 'My bike',
      tabFavs: 'Favorites',
      tabApi: 'Worker API',
      lblSpeed: 'Cruising speed',
      lblFold: 'Folding time + to platform',
      lblUnfold: 'Unfolding time on arrival',
      lblRadius: 'Max cycling radius to hub',
      lblRelief: 'Elevation adjustment (uphill / downhill)',
      lblWorker: 'Cloudflare Worker URL (Transitous)',
      testWorker: 'Test connection',
      testingWorker: 'Testing...',
      workerOk: 'Connected to Cloudflare Worker (Transitous OK).',
      workerErr: 'Worker unreachable (iRail remains active as fallback).',
      workerHelp: 'Through this Worker, FoldPlanner combines STIB metro, De Lijn, TEC, and European rail (Transitous) with live NMBS/SNCB data (iRail).',
      emptyHint: 'Select origin A and destination B (or tap the map) to compare the fastest folding-bike + train, metro or tram hubs.',
      fastest: 'FASTEST',
      bikeOnlyBadge: '100% BIKE',
      directBikeTitle: 'Cycle directly (no transit)',
      doorToDoor: 'door-to-door',
      directTrain: 'Direct',
      oneTransfer: '1 transfer',
      nTransfers: '{n} transfers',
      bikeTo: 'Cycle to {name}',
      foldAndWait: 'Fold & wait ({fold}m)',
      unfoldAndBike: 'Unfold & cycle ({unfold}m)',
      arriveStation: 'Destination at stop/station',
      track: 'Track',
      downhill: 'downhill',
      uphill: 'uphill',
      flat: 'flat',
      jitWarn: '{wait} min wait at {station}. You can leave later!',
      jitBtn: 'Adjust departure to {time}',
      noRoutes: 'No connections found within your cycling radius. Try "+ Bus" or increase max radius in Settings.',
      gpsLoc: 'My current location',
      gpsErr: 'Could not determine your GPS location.',
      mapPinA: 'Map pin A',
      mapPinB: 'Map pin B',
      tagStation: 'Station',
      tagPlace: 'Place',
      tagAddress: 'Address',
      delBtn: 'Remove',
      installTitle: 'Install FoldPlanner on your phone',
      installIntro: 'FoldPlanner installs directly on your home screen with zero ads or tracking:',
      iosTitle: '📱 iPhone & iPad (Safari)',
      iosSteps: ['Open this link in Safari.', 'Tap the Share icon (square with upward arrow).', 'Scroll down and tap "Add to Home Screen".', 'Tap "Add" in the top-right corner.'],
      androidTitle: '🤖 Android (Chrome / Edge)',
      androidSteps: ['Open this link in Chrome.', 'Tap the three-dot menu (⋮) in the top right.', 'Select "Install app" or "Add to Home screen".']
    }
  };

  const CORE_STATIONS = [
    { key: 'brussel-zuid', irail: 'Brussel-Zuid', nl: 'Brussel-Zuid', fr: 'Bruxelles-Midi', en: 'Brussels-South (Midi)', lat: 50.8357, lon: 4.3365, elev: 22, isHub: true },
    { key: 'brussel-centraal', irail: 'Brussel-Centraal', nl: 'Brussel-Centraal', fr: 'Bruxelles-Central', en: 'Brussels-Central', lat: 50.8455, lon: 4.3571, elev: 28, isHub: true },
    { key: 'brussel-noord', irail: 'Brussel-Noord', nl: 'Brussel-Noord', fr: 'Bruxelles-Nord', en: 'Brussels-North', lat: 50.8597, lon: 4.3608, elev: 20, isHub: true },
    { key: 'brussel-schuman', irail: 'Brussel-Schuman', nl: 'Brussel-Schuman', fr: 'Bruxelles-Schuman', en: 'Brussels-Schuman', lat: 50.8427, lon: 4.3807, elev: 62, isHub: true },
    { key: 'brussel-luxemburg', irail: 'Brussel-Luxemburg', nl: 'Brussel-Luxemburg', fr: 'Bruxelles-Luxembourg', en: 'Brussels-Luxembourg', lat: 50.8389, lon: 4.3735, elev: 64, isHub: true },
    { key: 'etterbeek', irail: 'Etterbeek', nl: 'Etterbeek', fr: 'Etterbeek', en: 'Etterbeek', lat: 50.8222, lon: 4.3895, elev: 76, isHub: true },
    { key: 'ukkel-kalevoet', irail: 'Ukkel-Kalevoet', nl: 'Ukkel-Kalevoet', fr: 'Uccle-Calevoet', en: 'Uccle-Calevoet', lat: 50.7921, lon: 4.3335, elev: 42, isHub: false },
    { key: 'ukkel-stalle', irail: 'Ukkel-Stalle', nl: 'Ukkel-Stalle', fr: 'Uccle-Stalle', en: 'Uccle-Stalle', lat: 50.8025, lon: 4.3248, elev: 32, isHub: false },
    { key: 'diesdelle', irail: 'Diesdelle', nl: 'Diesdelle', fr: "Vivier d'Oie", en: "Vivier d'Oie", lat: 50.7931, lon: 4.3739, elev: 91, isHub: false },
    { key: 'sint-job', irail: 'Sint-Job', nl: 'Sint-Job', fr: 'Saint-Job', en: 'Saint-Job', lat: 50.7934, lon: 4.3630, elev: 82, isHub: false },
    { key: 'boondaal', irail: 'Boondaal', nl: 'Boondaal', fr: 'Boondael', en: 'Boondael', lat: 50.8017, lon: 4.3935, elev: 86, isHub: false },
    { key: 'schaarbeek', irail: 'Schaarbeek', nl: 'Schaarbeek', fr: 'Schaerbeek', en: 'Schaerbeek', lat: 50.8784, lon: 4.3787, elev: 17, isHub: true },
    { key: 'jette', irail: 'Jette', nl: 'Jette', fr: 'Jette', en: 'Jette', lat: 50.8803, lon: 4.3264, elev: 39, isHub: true },
    { key: 'simonis', irail: 'Simonis', nl: 'Simonis', fr: 'Simonis', en: 'Simonis', lat: 50.8639, lon: 4.3296, elev: 35, isHub: false },
    { key: 'delta', irail: 'Delta', nl: 'Delta', fr: 'Delta', en: 'Delta', lat: 50.8185, lon: 4.4041, elev: 74, isHub: false },
    { key: 'merode', irail: 'Merode', nl: 'Merode', fr: 'Merode', en: 'Merode', lat: 50.8393, lon: 4.3987, elev: 73, isHub: false },
    { key: 'antwerpen-centraal', irail: 'Antwerpen-Centraal', nl: 'Antwerpen-Centraal', fr: 'Anvers-Central', en: 'Antwerp-Central', lat: 51.2172, lon: 4.4211, elev: 10, isHub: true },
    { key: 'antwerpen-berchem', irail: 'Antwerpen-Berchem', nl: 'Antwerpen-Berchem', fr: 'Anvers-Berchem', en: 'Antwerp-Berchem', lat: 51.1992, lon: 4.4323, elev: 11, isHub: true },
    { key: 'gent-sint-pieters', irail: 'Gent-Sint-Pieters', nl: 'Gent-Sint-Pieters', fr: 'Gand-Saint-Pierre', en: 'Ghent-Sint-Pieters', lat: 51.0356, lon: 3.7107, elev: 12, isHub: true },
    { key: 'gent-dampoort', irail: 'Gent-Dampoort', nl: 'Gent-Dampoort', fr: 'Gand-Dampoort', en: 'Ghent-Dampoort', lat: 51.0564, lon: 3.7408, elev: 9, isHub: true },
    { key: 'leuven', irail: 'Leuven', nl: 'Leuven', fr: 'Louvain', en: 'Leuven', lat: 50.8813, lon: 4.7157, elev: 29, isHub: true },
    { key: 'mechelen', irail: 'Mechelen', nl: 'Mechelen', fr: 'Malines', en: 'Mechelen', lat: 51.0176, lon: 4.4832, elev: 11, isHub: true },
    { key: 'brugge', irail: 'Brugge', nl: 'Brugge', fr: 'Bruges', en: 'Bruges', lat: 51.1972, lon: 3.2167, elev: 8, isHub: true },
    { key: 'oostende', irail: 'Oostende', nl: 'Oostende', fr: 'Ostende', en: 'Ostend', lat: 51.2283, lon: 2.9261, elev: 5, isHub: true },
    { key: 'hasselt', irail: 'Hasselt', nl: 'Hasselt', fr: 'Hasselt', en: 'Hasselt', lat: 50.9309, lon: 5.3270, elev: 39, isHub: true },
    { key: 'kortrijk', irail: 'Kortrijk', nl: 'Kortrijk', fr: 'Courtrai', en: 'Kortrijk', lat: 50.8244, lon: 3.2647, elev: 19, isHub: true },
    { key: 'namen', irail: 'Namen', nl: 'Namen', fr: 'Namur', en: 'Namur', lat: 50.4689, lon: 4.8622, elev: 87, isHub: true },
    { key: 'luik-guillemins', irail: 'Luik-Guillemins', nl: 'Luik-Guillemins', fr: 'Liège-Guillemins', en: 'Liège-Guillemins', lat: 50.6245, lon: 5.5667, elev: 68, isHub: true }
  ];

  const LOCAL_PLACES = [
    { nl: 'Ukkel (Gemeenteplein)', fr: 'Uccle (Place Communale)', en: 'Uccle (Town Square)', lat: 50.8035, lon: 4.3339, elev: 72 },
    { nl: 'Elsene (Flagey)', fr: 'Ixelles (Flagey)', en: 'Ixelles (Flagey)', lat: 50.8277, lon: 4.3719, elev: 60 },
    { nl: 'Brussel (Grote Markt)', fr: 'Bruxelles (Grand-Place)', en: 'Brussels (Grand-Place)', lat: 50.8467, lon: 4.3525, elev: 24 },
    { nl: 'Antwerpen (Groenplaats)', fr: 'Anvers (Groenplaats)', en: 'Antwerp (Groenplaats)', lat: 51.2190, lon: 4.4017, elev: 9 },
    { nl: 'Gent (Korenmarkt)', fr: 'Gand (Korenmarkt)', en: 'Ghent (Korenmarkt)', lat: 51.0543, lon: 3.7222, elev: 10 },
    { nl: 'Oudergem (Herrmann-Debroux)', fr: 'Auderghem (Herrmann-Debroux)', en: 'Auderghem (Herrmann-Debroux)', lat: 50.8118, lon: 4.4285, elev: 74 }
  ];

  let allStations = CORE_STATIONS.slice();

  function clampNum(v, min, max, fallback) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }

  function loadPrefs() {
    const browserLang = ((navigator.language || 'nl').slice(0, 2)).toLowerCase();
    const defLang = (browserLang === 'fr' || browserLang === 'en') ? browserLang : 'nl';
    const defaults = {
      lang: defLang,
      speedKmh: 22,
      foldMin: 2,
      unfoldMin: 2,
      maxRadiusKm: 7,
      useRelief: true,
      transitMode: 'fast',
      workerUrl: DEFAULT_WORKER_URL,
      favorites: ['brussel-zuid', 'etterbeek', 'ukkel-kalevoet']
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const p = JSON.parse(raw);
      return {
        lang: ['nl', 'fr', 'en'].includes(p.lang) ? p.lang : defaults.lang,
        speedKmh: clampNum(p.speedKmh, 14, 30, 22),
        foldMin: clampNum(p.foldMin, 1, 6, 2),
        unfoldMin: clampNum(p.unfoldMin, 1, 5, 2),
        maxRadiusKm: clampNum(p.maxRadiusKm, 2, 15, 7),
        useRelief: typeof p.useRelief === 'boolean' ? p.useRelief : true,
        transitMode: p.transitMode === 'all' ? 'all' : 'fast',
        workerUrl: (typeof p.workerUrl === 'string' && p.workerUrl.startsWith('https://')) ? p.workerUrl : DEFAULT_WORKER_URL,
        favorites: Array.isArray(p.favorites) ? p.favorites.slice(0, 20) : defaults.favorites
      };
    } catch (_) {
      return defaults;
    }
  }

  const prefs = loadPrefs();
  function savePrefs() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch (_) {}
  }

  function t(key, vars) {
    const dict = I18N[prefs.lang] || I18N.nl;
    let str = dict[key] || I18N.nl[key] || key;
    if (vars && typeof str === 'string') {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return str;
  }

  function stationDisplayName(st) {
    if (!st) return '';
    return st[prefs.lang] || st.name || st.nl || st.irail || '';
  }

  let pointA = null;
  let pointB = null;
  let lastFocusedField = 'A';
  let mapClickTarget = 'A';
  let depMode = 'now';
  let computedRoutes = [];
  let selectedRouteIdx = 0;
  let deferredInstallPrompt = null;

  let map = null;
  let markerA = null;
  let markerB = null;
  let routeLayerGroup = null;

  const $ = (id) => document.getElementById(id);

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  // Unified Favorites helpers (backwards compatible with legacy string keys AND full address objects)
  function getFavoriteObjects() {
    return (prefs.favorites || []).map((f) => {
      if (typeof f === 'string') {
        const st = allStations.find((s) => s.key === f);
        return st ? { id: st.key, label: stationDisplayName(st), lat: st.lat, lon: st.lon, elev: st.elev } : null;
      }
      if (f && typeof f === 'object' && typeof f.lat === 'number' && typeof f.lon === 'number' && f.label) {
        return {
          id: f.id || ('fav-' + f.lat.toFixed(4) + '-' + f.lon.toFixed(4)),
          label: String(f.label),
          lat: f.lat,
          lon: f.lon,
          elev: typeof f.elev === 'number' ? f.elev : undefined
        };
      }
      return null;
    }).filter(Boolean);
  }

  function isPointFavorite(pt) {
    if (!pt || typeof pt.lat !== 'number' || typeof pt.lon !== 'number') return false;
    return getFavoriteObjects().some((f) => haversineKm(f.lat, f.lon, pt.lat, pt.lon) < 0.08);
  }

  function addFavoriteObject(pt) {
    if (!pt || typeof pt.lat !== 'number' || typeof pt.lon !== 'number') return;
    const current = getFavoriteObjects();
    if (current.some((f) => haversineKm(f.lat, f.lon, pt.lat, pt.lon) < 0.08)) return;
    current.push({
      id: 'fav-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 5),
      label: pt.label,
      lat: pt.lat,
      lon: pt.lon,
      elev: typeof pt.elev === 'number' ? pt.elev : undefined
    });
    prefs.favorites = current.slice(0, 20);
    savePrefs();
    renderFavoritesBar();
    renderFavoritesManager();
    updateFavStarButtons();
  }

  function toggleFavoritePoint(pt) {
    if (!pt || typeof pt.lat !== 'number' || typeof pt.lon !== 'number') return;
    const current = getFavoriteObjects();
    const idx = current.findIndex((f) => haversineKm(f.lat, f.lon, pt.lat, pt.lon) < 0.08);
    if (idx >= 0) {
      current.splice(idx, 1);
      prefs.favorites = current;
      savePrefs();
      renderFavoritesBar();
      renderFavoritesManager();
      updateFavStarButtons();
    } else {
      addFavoriteObject(pt);
    }
  }

  function updateFavStarButtons() {
    const bA = $('btn-fav-a');
    const bB = $('btn-fav-b');
    if (bA) {
      const favA = isPointFavorite(pointA);
      bA.textContent = favA ? '★' : '☆';
      bA.classList.toggle('is-fav', favA);
      bA.title = favA ? t('favTitleRemove') : t('favTitleAdd');
    }
    if (bB) {
      const favB = isPointFavorite(pointB);
      bB.textContent = favB ? '★' : '☆';
      bB.classList.toggle('is-fav', favB);
      bB.title = favB ? t('favTitleRemove') : t('favTitleAdd');
    }
  }

  async function fetchWithTimeout(url, timeoutMs, externalSignal) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    if (externalSignal) externalSignal.addEventListener('abort', () => ctrl.abort(), { once: true });
    try {
      const res = await fetch(url, { signal: ctrl.signal, headers: { 'Accept': 'application/json' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function syncIrailStations() {
    try {
      const data = await fetchWithTimeout('https://api.irail.be/stations/?format=json&lang=' + encodeURIComponent(prefs.lang), 6500);
      if (!data || !Array.isArray(data.station)) return;
      const merged = CORE_STATIONS.map((c) => Object.assign({}, c));
      data.station.forEach((s) => {
        const lat = parseFloat(s.locationY);
        const lon = parseFloat(s.locationX);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
        const existing = merged.find((m) => haversineKm(lat, lon, m.lat, m.lon) < 0.35);
        if (existing) {
          existing.irail = s.id || existing.irail;
          existing.name = s.name || existing.name;
          existing[prefs.lang] = s.name || existing[prefs.lang];
        } else {
          merged.push({
            key: (s.id || s.name || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
            irail: s.id || s.name, name: s.name, nl: s.name, fr: s.name, en: s.name,
            lat, lon, elev: estimateLocalElevation(lat, lon), isHub: false
          });
        }
      });
      allStations = merged;
      renderFavoritesBar();
      renderFavoritesManager();
    } catch (_) {}
  }

  function estimateLocalElevation(lat, lon) {
    let bestDist = Infinity, bestElev = 35;
    CORE_STATIONS.concat(LOCAL_PLACES).forEach((r) => {
      const d = haversineKm(lat, lon, r.lat, r.lon);
      if (d < bestDist && typeof r.elev === 'number') { bestDist = d; bestElev = r.elev; }
    });
    return bestElev;
  }

  async function resolveElevationPair(lat1, lon1, lat2, lon2) {
    try {
      const url = 'https://api.open-meteo.com/v1/elevation?latitude=' + lat1.toFixed(5) + ',' + lat2.toFixed(5) + '&longitude=' + lon1.toFixed(5) + ',' + lon2.toFixed(5);
      const data = await fetchWithTimeout(url, 2400);
      if (data && Array.isArray(data.elevation) && data.elevation.length >= 2) {
        return [Math.round(Number(data.elevation[0])), Math.round(Number(data.elevation[1]))];
      }
    } catch (_) {}
    return [estimateLocalElevation(lat1, lon1), estimateLocalElevation(lat2, lon2)];
  }

  const bikeRouteCache = new Map();
  async function computeBikeSegment(p1, p2) {
    const straightKm = haversineKm(p1.lat, p1.lon, p2.lat, p2.lon);
    if (straightKm < 0.06) return { distanceKm: 0, durationMin: 0, elevDiff: 0, coords: [[p1.lat, p1.lon], [p2.lat, p2.lon]] };

    const cacheKey = p1.lat.toFixed(4) + ',' + p1.lon.toFixed(4) + '->' + p2.lat.toFixed(4) + ',' + p2.lon.toFixed(4);
    let distanceKm = straightKm * 1.27;
    let coords = [[p1.lat, p1.lon], [p2.lat, p2.lon]];

    if (bikeRouteCache.has(cacheKey)) {
      const c = bikeRouteCache.get(cacheKey);
      distanceKm = c.distanceKm; coords = c.coords;
    } else {
      try {
        const url = 'https://routing.openstreetmap.de/routed-bike/route/v1/driving/' +
          p1.lon.toFixed(5) + ',' + p1.lat.toFixed(5) + ';' + p2.lon.toFixed(5) + ',' + p2.lat.toFixed(5) + '?overview=full&geometries=geojson';
        const data = await fetchWithTimeout(url, 3800);
        if (data && data.routes && data.routes[0]) {
          distanceKm = data.routes[0].distance / 1000;
          if (data.routes[0].geometry && Array.isArray(data.routes[0].geometry.coordinates)) {
            coords = data.routes[0].geometry.coordinates.map((c) => [c[1], c[0]]);
          }
          bikeRouteCache.set(cacheKey, { distanceKm, coords });
        }
      } catch (_) {}
    }

    let eStart = typeof p1.elev === 'number' ? p1.elev : null;
    let eEnd = typeof p2.elev === 'number' ? p2.elev : null;
    if (eStart == null || eEnd == null) {
      const pair = await resolveElevationPair(p1.lat, p1.lon, p2.lat, p2.lon);
      if (eStart == null) eStart = pair[0];
      if (eEnd == null) eEnd = pair[1];
    }
    const elevDiff = Math.round(eEnd - eStart);

    let effSpeed = prefs.speedKmh;
    if (prefs.useRelief && distanceKm > 0.25) {
      const grade = (elevDiff / (distanceKm * 1000)) * 100;
      if (grade > 0.4) effSpeed = Math.max(12, prefs.speedKmh * (1 - Math.min(0.28, grade * 0.055)));
      else if (grade < -0.4) effSpeed = Math.min(30, prefs.speedKmh * (1 + Math.min(0.16, Math.abs(grade) * 0.035)));
    }
    return { distanceKm, durationMin: Math.max(1, Math.round((distanceKm / effSpeed) * 60)), elevDiff, coords };
  }

  function decodeMotisPolyline(encoded, precisionHint, refLat) {
    if (!encoded || typeof encoded !== 'string') return [];
    function decodeWithFactor(factor) {
      const pts = [];
      let index = 0, lat = 0, lng = 0;
      while (index < encoded.length) {
        let b, shift = 0, result = 0;
        do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
        lat += (result & 1) ? ~(result >> 1) : (result >> 1);
        shift = 0; result = 0;
        do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
        lng += (result & 1) ? ~(result >> 1) : (result >> 1);
        pts.push([lat / factor, lng / factor]);
      }
      return pts;
    }
    const list = precisionHint ? [precisionHint, 7, 6, 5] : [7, 6, 5];
    for (let i = 0; i < list.length; i++) {
      const pts = decodeWithFactor(Math.pow(10, list[i]));
      if (pts.length > 0 && (!Number.isFinite(refLat) || Math.abs(pts[0][0] - refLat) < 1.5)) return pts;
    }
    return [];
  }

  async function fetchTransitousRoutes(ptA, ptB, departMs) {
    const base = (prefs.workerUrl || '').trim().replace(/\/$/, '');
    if (!base.startsWith('https://')) return [];

    const maxBikeSec = Math.min(3600, Math.max(420, Math.round((prefs.maxRadiusKm / prefs.speedKmh) * 3600 * 1.35)));
    const transitModes = prefs.transitMode === 'all' ? 'TRANSIT' : 'RAIL,SUBWAY,METRO,TRAM';
    const url =
      base + '/plan?fromPlace=' + encodeURIComponent(ptA.lat.toFixed(5) + ',' + ptA.lon.toFixed(5)) +
      '&toPlace=' + encodeURIComponent(ptB.lat.toFixed(5) + ',' + ptB.lon.toFixed(5)) +
      '&time=' + encodeURIComponent(new Date(departMs).toISOString()) +
      '&transitModes=' + encodeURIComponent(transitModes) +
      '&maxPreTransitTime=' + maxBikeSec +
      '&maxPostTransitTime=' + maxBikeSec;

    try {
      const data = await fetchWithTimeout(url, 7500);
      if (!data || !Array.isArray(data.itineraries)) return [];
      const out = [];

      for (let i = 0; i < Math.min(data.itineraries.length, 6); i++) {
        const it = data.itineraries[i];
        if (!Array.isArray(it.legs) || it.legs.length === 0) continue;
        const transitLegs = it.legs.filter((l) => l.mode !== 'BIKE' && l.mode !== 'WALK');
        if (transitLegs.length === 0) continue;

        const first = transitLegs[0];
        const last = transitLegs[transitLegs.length - 1];
        const hub1 = { key: first.from.name, nl: first.from.name, fr: first.from.name, en: first.from.name, lat: first.from.lat, lon: first.from.lon };
        const hub2 = { key: last.to.name, nl: last.to.name, fr: last.to.name, en: last.to.name, lat: last.to.lat, lon: last.to.lon };

        const [seg1, seg2] = await Promise.all([computeBikeSegment(ptA, hub1), computeBikeSegment(hub2, ptB)]);
        const depMs = new Date(first.startTime).getTime();
        const arrMs = new Date(last.endTime).getTime();
        const readyMs = departMs + (seg1.durationMin + prefs.foldMin) * 60000;
        if (depMs < readyMs - 30000) continue;

        const pureWaitMin = Math.max(0, Math.round((depMs - readyMs) / 60000));
        const needsSecondRide = seg2.distanceKm >= 0.12;
        const unfoldPlusBikeMin = needsSecondRide ? (prefs.unfoldMin + seg2.durationMin) : 1;
        const finalArriveMs = arrMs + unfoldPlusBikeMin * 60000;

        const lineSummary = transitLegs.map((l) => {
          const prefix = (l.mode === 'SUBWAY' || l.mode === 'METRO') ? 'M ' : (l.mode === 'TRAM' ? 'T ' : (l.mode === 'BUS' ? 'Bus ' : ''));
          return prefix + (l.routeShortName || l.mode);
        }).join(' → ');

        const transitShapes = transitLegs.map((l) =>
          l.legGeometry && l.legGeometry.points
            ? decodeMotisPolyline(l.legGeometry.points, l.legGeometry.precision, l.from && l.from.lat)
            : [[l.from.lat, l.from.lon], [l.to.lat, l.to.lon]]
        );

        out.push({
          type: 'multimodal',
          source: 'transitous',
          hub1, hub2, bike1: seg1, bike2: seg2, needsSecondRide, transitShapes,
          train: {
            realDepMs: depMs,
            realArrMs: arrMs,
            depDelayMin: first.scheduledStartTime ? Math.max(0, Math.round((depMs - new Date(first.scheduledStartTime).getTime()) / 60000)) : 0,
            platform: (first.from && first.from.track) || '-',
            vehicle: lineSummary,
            transfers: Math.max(0, transitLegs.length - 1),
            vias: transitLegs.slice(0, -1).map((l) => ({ station: l.to && l.to.name, lat: l.to && l.to.lat, lon: l.to && l.to.lon }))
          },
          departMs, arriveMs: finalArriveMs,
          totalMin: Math.max(1, Math.round((finalArriveMs - departMs) / 60000)),
          pureWaitMin, foldPlusWaitMin: prefs.foldMin + pureWaitMin,
          trainMin: Math.max(1, Math.round((arrMs - depMs) / 60000)),
          unfoldPlusBikeMin,
          jitDepartMs: depMs - (seg1.durationMin + prefs.foldMin + 3) * 60000
        });
      }
      return out;
    } catch (_) {
      return [];
    }
  }

  function formatBrusselsTime(epochMs) {
    return new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(epochMs));
  }

  function formatIrailDateTime(epochMs) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Brussels', day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date(epochMs));
    const m = {}; parts.forEach((p) => { m[p.type] = p.value; });
    return { date: (m.day || '01') + (m.month || '01') + (m.year || '26'), time: (m.hour || '08') + (m.minute || '00') };
  }

  function formatDuration(totalMin) {
    const m = Math.max(0, Math.round(totalMin));
    if (m < 60) return m + ' min';
    const h = Math.floor(m / 60), rem = m % 60;
    return rem === 0 ? h + 'h' : h + 'h ' + (rem < 10 ? '0' + rem : rem) + 'm';
  }

  function getDepartureEpochMs() {
    const now = Date.now();
    if (depMode === 'plus15') return now + 15 * 60000;
    if (depMode === 'custom') {
      const val = $('input-custom-time').value;
      if (val && /^\d{2}:\d{2}$/.test(val)) {
        const [hh, mm] = val.split(':').map(Number);
        const d = new Date(); d.setSeconds(0, 0); d.setHours(hh, mm, 0, 0);
        if (d.getTime() < now - 10 * 60000) d.setDate(d.getDate() + 1);
        return d.getTime();
      }
    }
    return now;
  }

  function selectCandidateStations(pt, maxCount, isDestination) {
    const withDist = allStations.map((st) => ({ station: st, distKm: haversineKm(pt.lat, pt.lon, st.lat, st.lon) })).sort((a, b) => a.distKm - b.distKm);
    if (withDist.length === 0) return [];
    if (isDestination && withDist[0].distKm < 0.35) {
      const picked = [withDist[0].station];
      if (!withDist[0].station.isHub) {
        const nearHub = withDist.find((x) => x.station.isHub && x.distKm <= prefs.maxRadiusKm);
        if (nearHub) picked.push(nearHub.station);
      }
      return picked;
    }
    const inRadius = withDist.filter((x) => x.distKm <= prefs.maxRadiusKm);
    const pool = inRadius.length > 0 ? inRadius : withDist.slice(0, 2);
    const selected = [], seen = new Set();
    for (let i = 0; i < pool.length && selected.length < 2; i++) { selected.push(pool[i].station); seen.add(pool[i].station.key); }
    for (let i = 0; i < pool.length && selected.length < maxCount; i++) {
      if (pool[i].station.isHub && !seen.has(pool[i].station.key)) { selected.push(pool[i].station); seen.add(pool[i].station.key); }
    }
    return selected;
  }

  async function fetchBestIrailConnection(hub1, hub2, platformReadyMs) {
    const dt = formatIrailDateTime(platformReadyMs);
    const url = 'https://api.irail.be/connections/?from=' + encodeURIComponent(hub1.irail) + '&to=' + encodeURIComponent(hub2.irail) +
      '&date=' + dt.date + '&time=' + dt.time + '&timesel=departure&format=json&lang=' + encodeURIComponent(prefs.lang);
    const data = await fetchWithTimeout(url, 6500);
    if (!data || !data.connection) return null;
    const conns = Array.isArray(data.connection) ? data.connection : [data.connection];
    let best = null;
    for (let i = 0; i < conns.length; i++) {
      const c = conns[i];
      if (!c.departure || !c.arrival || String(c.departure.canceled) === '1' || String(c.arrival.canceled) === '1') continue;
      const depDelaySec = parseInt(c.departure.delay || '0', 10) || 0;
      const arrDelaySec = parseInt(c.arrival.delay || '0', 10) || 0;
      const realDepMs = parseInt(c.departure.time, 10) * 1000 + depDelaySec * 1000;
      const realArrMs = parseInt(c.arrival.time, 10) * 1000 + arrDelaySec * 1000;
      if (realDepMs < platformReadyMs - 30000) continue;
      if (!best || realArrMs < best.realArrMs) {
        const rawVias = c.vias && c.vias.via ? (Array.isArray(c.vias.via) ? c.vias.via : [c.vias.via]) : [];
        best = {
          realDepMs, realArrMs,
          depDelayMin: Math.round(depDelaySec / 60),
          platform: c.departure.platform || '?',
          vehicle: (c.departure.vehicleinfo && c.departure.vehicleinfo.shortname) || String(c.departure.vehicle || '').replace('BE.NMBS.', '') || 'NMBS',
          transfers: rawVias.length,
          vias: rawVias.map((v) => ({ station: v.station || '', lat: v.stationinfo ? parseFloat(v.stationinfo.locationY) : null, lon: v.stationinfo ? parseFloat(v.stationinfo.locationX) : null }))
        };
      }
    }
    return best;
  }

  async function calculateRoutes() {
    if (!pointA || !pointB) return;
    const calcBtn = $('btn-calc'), calcSpan = $('ui-calc-btn');
    calcBtn.disabled = true; calcSpan.textContent = t('calculating');

    const departMs = getDepartureEpochMs();
    const results = [];

    try {
      if (haversineKm(pointA.lat, pointA.lon, pointB.lat, pointB.lon) <= 22) {
        const directSeg = await computeBikeSegment(pointA, pointB);
        results.push({ type: 'bike-only', departMs, arriveMs: departMs + directSeg.durationMin * 60000, totalMin: directSeg.durationMin, bike1: directSeg });
      }

      const transitousPromise = fetchTransitousRoutes(pointA, pointB, departMs);

      const irailPromise = (async () => {
        const startHubs = selectCandidateStations(pointA, 3, false);
        const endHubs = selectCandidateStations(pointB, 2, true);
        const bikeTo = new Map(), bikeFrom = new Map();
        await Promise.all([
          ...startHubs.map(async (h) => bikeTo.set(h.key, await computeBikeSegment(pointA, h))),
          ...endHubs.map(async (h) => bikeFrom.set(h.key, await computeBikeSegment(h, pointB)))
        ]);
        const pairs = [];
        startHubs.forEach((h1) => endHubs.forEach((h2) => { if (h1.key !== h2.key) pairs.push([h1, h2]); }));
        const found = [];
        for (let i = 0; i < pairs.length; i += 3) {
          const batch = pairs.slice(i, i + 3);
          const batchRes = await Promise.all(batch.map(async ([h1, h2]) => {
            const seg1 = bikeTo.get(h1.key), seg2 = bikeFrom.get(h2.key);
            const readyMs = departMs + (seg1.durationMin + prefs.foldMin) * 60000;
            try {
              const train = await fetchBestIrailConnection(h1, h2, readyMs);
              if (!train) return null;
              const pureWaitMin = Math.max(0, Math.round((train.realDepMs - readyMs) / 60000));
              const needsSecondRide = seg2.distanceKm >= 0.12;
              const unfoldPlusBikeMin = needsSecondRide ? (prefs.unfoldMin + seg2.durationMin) : 1;
              const finalArriveMs = train.realArrMs + unfoldPlusBikeMin * 60000;
              return {
                type: 'multimodal', source: 'irail',
                hub1: h1, hub2: h2, bike1: seg1, bike2: seg2, needsSecondRide, train,
                departMs, arriveMs: finalArriveMs,
                totalMin: Math.max(1, Math.round((finalArriveMs - departMs) / 60000)),
                pureWaitMin, foldPlusWaitMin: prefs.foldMin + pureWaitMin,
                trainMin: Math.max(1, Math.round((train.realArrMs - train.realDepMs) / 60000)),
                unfoldPlusBikeMin,
                jitDepartMs: train.realDepMs - (seg1.durationMin + prefs.foldMin + 3) * 60000
              };
            } catch (_) { return null; }
          }));
          batchRes.forEach((r) => { if (r) found.push(r); });
        }
        return found;
      })();

      const [tRoutes, iRoutes] = await Promise.all([transitousPromise, irailPromise]);
      tRoutes.forEach((r) => results.push(r));
      iRoutes.forEach((r) => results.push(r));

      results.sort((a, b) => (a.arriveMs - b.arriveMs) || (a.totalMin - b.totalMin));

      const unique = [], seen = new Set();
      results.forEach((r) => {
        const k = r.type === 'bike-only' ? 'bike-only' : (r.source + ':' + r.hub1.key + '->' + r.hub2.key + '@' + Math.round(r.train.realDepMs / 60000));
        if (!seen.has(k) && unique.length < 6) { seen.add(k); unique.push(r); }
      });

      computedRoutes = unique; selectedRouteIdx = 0;
      renderResults(); drawSelectedRouteOnMap();
    } finally {
      calcBtn.disabled = false; calcSpan.textContent = t('calcBtn');
    }
  }

  function formatReliefNote(seg) {
    if (!prefs.useRelief || seg.distanceKm < 0.25) return seg.distanceKm.toFixed(1) + ' km';
    if (seg.elevDiff <= -8) return seg.distanceKm.toFixed(1) + ' km, ' + t('downhill') + ' ' + seg.elevDiff + 'm';
    if (seg.elevDiff >= 8) return seg.distanceKm.toFixed(1) + ' km, ' + t('uphill') + ' +' + seg.elevDiff + 'm';
    return seg.distanceKm.toFixed(1) + ' km, ' + t('flat');
  }

  function renderResults() {
    const box = $('results-container');
    if (!pointA || !pointB) { box.innerHTML = '<div class="status-box">' + escapeHtml(t('emptyHint')) + '</div>'; return; }
    if (computedRoutes.length === 0) { box.innerHTML = '<div class="status-box">' + escapeHtml(t('noRoutes')) + '</div>'; return; }

    box.innerHTML = computedRoutes.map((r, idx) => {
      const isFastest = idx === 0, isSelected = idx === selectedRouteIdx;
      const depStr = formatBrusselsTime(r.departMs), arrStr = formatBrusselsTime(r.arriveMs);

      if (r.type === 'bike-only') {
        return '<article class="route-card' + (isSelected ? ' selected' : '') + '" data-route-idx="' + idx + '">' +
          '<div class="card-header"><div><div class="card-title-row">' +
          (isFastest ? '<span class="badge-fastest">' + escapeHtml(t('fastest')) + '</span>' : '') +
          '<span class="badge-bikeonly">' + escapeHtml(t('bikeOnlyBadge')) + '</span>' +
          '<span class="card-title">' + escapeHtml(t('directBikeTitle')) + '</span></div>' +
          '<div class="card-meta">' + escapeHtml(depStr) + ' → <strong>' + escapeHtml(arrStr) + '</strong></div></div>' +
          '<div class="card-duration"><div class="duration-big">' + escapeHtml(formatDuration(r.totalMin)) + '</div>' +
          '<div class="duration-sub">' + escapeHtml(t('doorToDoor')) + '</div></div></div>' +
          '<div class="timeline"><div class="step-row"><div class="step-left"><span class="step-dot dot-bike"></span>' +
          '<span><span class="step-label">' + escapeHtml(t('bikeTo', { name: pointB.label })) + '</span> ' +
          '<span class="step-detail">(' + escapeHtml(formatReliefNote(r.bike1)) + ')</span></span></div>' +
          '<span class="step-min">' + escapeHtml(formatDuration(r.bike1.durationMin)) + '</span></div></div></article>';
      }

      const h1Name = stationDisplayName(r.hub1), h2Name = stationDisplayName(r.hub2);
      const transferLabel = r.train.transfers === 0 ? t('directTrain') : r.train.transfers === 1 ? t('oneTransfer') : t('nTransfers', { n: r.train.transfers });
      const delayBadge = r.train.depDelayMin > 0 ? '<span class="delay-pill">+' + escapeHtml(r.train.depDelayMin) + 'm</span>' : '';
      const sourceBadge = r.source === 'transitous' ? '<span class="badge-source transitous">Transitous</span>' : '<span class="badge-source">iRail</span>';
      const trackHtml = r.train.platform && r.train.platform !== '-' ? '<span class="track-pill">' + escapeHtml(t('track') + ' ' + r.train.platform) + '</span>' : '';

      let jitBlock = '';
      if (r.pureWaitMin > 15) {
        const jitTimeStr = formatBrusselsTime(r.jitDepartMs);
        jitBlock = '<div class="jit-alert"><div class="jit-text">⏱ <strong>' +
          escapeHtml(t('jitWarn', { wait: formatDuration(r.pureWaitMin), station: h1Name })) + '</strong></div>' +
          '<button type="button" class="btn-jit" data-jit-time="' + escapeHtml(jitTimeStr) + '">' + escapeHtml(t('jitBtn', { time: jitTimeStr })) + '</button></div>';
      }

      return '<article class="route-card' + (isSelected ? ' selected' : '') + '" data-route-idx="' + idx + '">' +
        '<div class="card-header"><div><div class="card-title-row">' +
        (isFastest ? '<span class="badge-fastest">' + escapeHtml(t('fastest')) + '</span>' : '') + sourceBadge +
        '<span class="card-title">via ' + escapeHtml(h1Name) + ' → ' + escapeHtml(h2Name) + '</span></div>' +
        '<div class="card-meta">' + escapeHtml(depStr) + ' → <strong>' + escapeHtml(arrStr) + '</strong> • ' + escapeHtml(transferLabel) + '</div></div>' +
        '<div class="card-duration"><div class="duration-big">' + escapeHtml(formatDuration(r.totalMin)) + '</div>' +
        '<div class="duration-sub">' + escapeHtml(t('doorToDoor')) + '</div></div></div>' + jitBlock +
        '<div class="timeline">' +
          '<div class="step-row"><div class="step-left"><span class="step-dot dot-bike"></span><span><span class="step-label">' + escapeHtml(t('bikeTo', { name: h1Name })) + '</span> <span class="step-detail">(' + escapeHtml(formatReliefNote(r.bike1)) + ')</span></span></div><span class="step-min">' + escapeHtml(formatDuration(r.bike1.durationMin)) + '</span></div>' +
          '<div class="step-row"><div class="step-left"><span class="step-dot dot-wait"></span><span><span class="step-detail">' + escapeHtml(t('foldAndWait', { fold: prefs.foldMin })) + '</span>' + trackHtml + '</span></div><span class="step-min' + (r.pureWaitMin > 15 ? ' warn' : '') + '">' + escapeHtml(formatDuration(r.foldPlusWaitMin)) + '</span></div>' +
          '<div class="step-row"><div class="step-left"><span class="step-dot dot-train"></span><span><span class="step-label">' + escapeHtml(r.train.vehicle + ' ' + formatBrusselsTime(r.train.realDepMs) + ' → ' + formatBrusselsTime(r.train.realArrMs)) + '</span>' + delayBadge + '</span></div><span class="step-min">' + escapeHtml(formatDuration(r.trainMin)) + '</span></div>' +
          '<div class="step-row"><div class="step-left"><span class="step-dot dot-bike"></span><span><span class="step-label">' + escapeHtml(r.needsSecondRide ? t('unfoldAndBike', { unfold: prefs.unfoldMin }) : t('arriveStation')) + '</span> <span class="step-detail">(' + escapeHtml(r.needsSecondRide ? formatReliefNote(r.bike2) : '0.0 km') + ')</span></span></div><span class="step-min">' + escapeHtml(formatDuration(r.unfoldPlusBikeMin)) + '</span></div>' +
        '</div></article>';
    }).join('');
  }

  function initMap() {
    if (typeof L === 'undefined') return;
    map = L.map('map', { zoomControl: true }).setView([50.838, 4.36], 12);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> | Transitous &amp; iRail'
    }).addTo(map);
    routeLayerGroup = L.layerGroup().addTo(map);
    map.on('click', (e) => {
      if (mapClickTarget === 'A') {
        setPoint('A', { label: t('mapPinA') + ' (' + e.latlng.lat.toFixed(4) + ', ' + e.latlng.lng.toFixed(4) + ')', lat: e.latlng.lat, lon: e.latlng.lng }, true);
        setMapClickTarget('B');
      } else {
        setPoint('B', { label: t('mapPinB') + ' (' + e.latlng.lat.toFixed(4) + ', ' + e.latlng.lng.toFixed(4) + ')', lat: e.latlng.lat, lon: e.latlng.lng }, true);
      }
    });
  }

  function makePinIcon(letter, cls) {
    return L.divIcon({ className: '', html: '<div class="custom-pin ' + cls + '">' + escapeHtml(letter) + '</div>', iconSize: [30, 30], iconAnchor: [15, 15] });
  }

  function syncMarkers() {
    if (!map) return;
    if (pointA) {
      if (!markerA) {
        markerA = L.marker([pointA.lat, pointA.lon], { draggable: true, icon: makePinIcon('A', 'custom-pin-a') }).addTo(map);
        markerA.on('dragend', () => { const ll = markerA.getLatLng(); setPoint('A', { label: t('mapPinA'), lat: ll.lat, lon: ll.lng }, true); });
      } else markerA.setLatLng([pointA.lat, pointA.lon]);
    }
    if (pointB) {
      if (!markerB) {
        markerB = L.marker([pointB.lat, pointB.lon], { draggable: true, icon: makePinIcon('B', 'custom-pin-b') }).addTo(map);
        markerB.on('dragend', () => { const ll = markerB.getLatLng(); setPoint('B', { label: t('mapPinB'), lat: ll.lat, lon: ll.lng }, true); });
      } else markerB.setLatLng([pointB.lat, pointB.lon]);
    }
  }

  function drawSelectedRouteOnMap() {
    if (!map || !routeLayerGroup) return;
    routeLayerGroup.clearLayers();
    const r = computedRoutes[selectedRouteIdx];
    if (!r) return;
    const pts = [];
    if (r.type === 'bike-only') {
      L.polyline(r.bike1.coords, { color: '#10b981', weight: 5, opacity: 0.92 }).addTo(routeLayerGroup);
      r.bike1.coords.forEach((c) => pts.push(c));
    } else {
      L.polyline(r.bike1.coords, { color: '#10b981', weight: 5, opacity: 0.92 }).addTo(routeLayerGroup);
      r.bike1.coords.forEach((c) => pts.push(c));

      if (r.transitShapes && r.transitShapes.length > 0) {
        r.transitShapes.forEach((shape) => {
          if (shape.length >= 2) {
            L.polyline(shape, { color: '#0b1420', weight: 4, dashArray: '8, 7', opacity: 0.9 }).addTo(routeLayerGroup);
            shape.forEach((c) => pts.push(c));
          }
        });
      } else {
        const rail = [[r.hub1.lat, r.hub1.lon]];
        r.train.vias.forEach((v) => { if (Number.isFinite(v.lat) && Number.isFinite(v.lon)) rail.push([v.lat, v.lon]); });
        rail.push([r.hub2.lat, r.hub2.lon]);
        L.polyline(rail, { color: '#0b1420', weight: 4, dashArray: '8, 7', opacity: 0.9 }).addTo(routeLayerGroup);
        rail.forEach((c) => pts.push(c));
      }

      [r.hub1, r.hub2].forEach((h) => {
        L.marker([h.lat, h.lon], {
          icon: L.divIcon({ className: '', html: '<div class="custom-pin custom-pin-hub">🚆</div>', iconSize: [22, 22], iconAnchor: [11, 11] })
        }).bindTooltip(escapeHtml(stationDisplayName(h))).addTo(routeLayerGroup);
      });

      if (r.needsSecondRide) {
        L.polyline(r.bike2.coords, { color: '#10b981', weight: 5, opacity: 0.92 }).addTo(routeLayerGroup);
        r.bike2.coords.forEach((c) => pts.push(c));
      }
    }
    if (pts.length >= 2) map.fitBounds(pts, { padding: [45, 45] });
  }

  function setPoint(which, pt, autoCalc) {
    if (which === 'A') { pointA = pt; $('input-a').value = pt ? pt.label : ''; $('ac-list-a').classList.add('hidden'); }
    else { pointB = pt; $('input-b').value = pt ? pt.label : ''; $('ac-list-b').classList.add('hidden'); }
    syncMarkers();
    updateFavStarButtons();
    if (autoCalc && pointA && pointB) calculateRoutes();
    else renderResults();
  }

  // Unified autocomplete for A, B and Favorites search ('FAV')
  let acTimers = { A: null, B: null, FAV: null };
  let acAbort = { A: null, B: null, FAV: null };
  let acItems = { A: [], B: [], FAV: [] };

  function acListEl(which) {
    return which === 'A' ? $('ac-list-a') : (which === 'B' ? $('ac-list-b') : $('ac-list-fav'));
  }

  function searchLocal(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matches = [];
    allStations.forEach((s) => {
      const hay = ((s.nl || '') + ' ' + (s.fr || '') + ' ' + (s.en || '') + ' ' + (s.name || '')).toLowerCase();
      if (hay.includes(q)) matches.push({ label: stationDisplayName(s), sub: 'NMBS / SNCB', tag: t('tagStation'), lat: s.lat, lon: s.lon, elev: s.elev, score: hay.startsWith(q) ? 0 : 1 });
    });
    LOCAL_PLACES.forEach((p) => {
      const hay = (p.nl + ' ' + p.fr + ' ' + p.en).toLowerCase();
      if (hay.includes(q)) matches.push({ label: p[prefs.lang] || p.nl, sub: 'België / Belgique', tag: t('tagPlace'), lat: p.lat, lon: p.lon, elev: p.elev, score: hay.startsWith(q) ? 0 : 1 });
    });
    matches.sort((a, b) => a.score - b.score);
    return matches.slice(0, 5);
  }

  function renderAutocomplete(which, items) {
    acItems[which] = items;
    const ul = acListEl(which);
    if (!ul) return;
    if (!items || items.length === 0) { ul.classList.add('hidden'); ul.innerHTML = ''; return; }
    ul.innerHTML = items.map((it, idx) =>
      '<li class="ac-item" data-which="' + which + '" data-idx="' + idx + '"><div><div class="ac-item-main">' + escapeHtml(it.label) + '</div>' +
      (it.sub ? '<div class="ac-item-sub">' + escapeHtml(it.sub) + '</div>' : '') + '</div><span class="ac-tag">' + escapeHtml(it.tag) + '</span></li>'
    ).join('');
    ul.classList.remove('hidden');
  }

  function handleAutocompleteInput(which, rawQuery) {
    const q = rawQuery.trim();
    if (q.length < 2) { renderAutocomplete(which, []); return; }
    const localHits = searchLocal(q);
    renderAutocomplete(which, localHits);
    if (acTimers[which]) clearTimeout(acTimers[which]);
    if (acAbort[which]) acAbort[which].abort();
    acTimers[which] = setTimeout(async () => {
      const ctrl = new AbortController(); acAbort[which] = ctrl;
      try {
        const lang = ['nl', 'fr', 'en'].includes(prefs.lang) ? (prefs.lang === 'nl' ? 'default' : prefs.lang) : 'en';
        const data = await fetchWithTimeout('https://photon.komoot.io/api/?q=' + encodeURIComponent(q) + '&lat=50.8467&lon=4.3525&limit=6&lang=' + lang, 3500, ctrl.signal);
        if (!data || !Array.isArray(data.features)) return;
        const remote = [];
        data.features.forEach((f) => {
          if (!f.geometry || !Array.isArray(f.geometry.coordinates)) return;
          const [lon, lat] = f.geometry.coordinates, p = f.properties || {};
          const mainName = p.name || [p.street, p.housenumber].filter(Boolean).join(' ');
          const cityPart = [p.postcode, p.city || p.town || p.village || p.county, p.country].filter(Boolean).join(' ');
          if (!mainName && !cityPart) return;
          const label = mainName ? (cityPart ? mainName + ', ' + (p.city || p.county || p.country || '') : mainName) : cityPart;
          if (!localHits.some((lh) => haversineKm(lat, lon, lh.lat, lh.lon) < 0.15)) {
            remote.push({ label: label.replace(/,\s*$/, ''), sub: cityPart, tag: t('tagAddress'), lat, lon });
          }
        });
        renderAutocomplete(which, localHits.concat(remote).slice(0, 8));
      } catch (_) {}
    }, 260);
  }

  function renderFavoritesBar() {
    $('favorites-bar').innerHTML = getFavoriteObjects()
      .map((fav) => '<button type="button" class="fav-chip" data-fav-id="' + escapeHtml(fav.id) + '"><span class="fav-star">★</span> ' + escapeHtml(fav.label) + '</button>')
      .join('');
  }

  function renderFavoritesManager() {
    const objs = getFavoriteObjects();
    if (objs.length === 0) {
      $('fav-manage-list').innerHTML = '<div class="status-box" style="padding:10px;font-size:0.82rem;">' + escapeHtml(t('favEmpty')) + '</div>';
      return;
    }
    $('fav-manage-list').innerHTML = objs
      .map((fav) => '<div class="fav-manage-item"><span>★ ' + escapeHtml(fav.label) + '</span><button type="button" class="btn-del-fav" data-del-fav-id="' + escapeHtml(fav.id) + '">' + escapeHtml(t('delBtn')) + '</button></div>')
      .join('');
  }

  function setMapClickTarget(target) {
    mapClickTarget = target === 'B' ? 'B' : 'A';
    $('btn-target-a').classList.toggle('active-a', mapClickTarget === 'A');
    $('btn-target-b').classList.toggle('active-b', mapClickTarget === 'B');
  }

  function applyUiText() {
    document.documentElement.lang = prefs.lang;
    $('ui-subtitle').textContent = t('subtitle');
    $('ui-install-btn').textContent = t('installBtn');
    $('ui-settings-btn').textContent = t('settingsBtn');
    $('ui-speed-badge').textContent = prefs.speedKmh + ' ' + t('speedUnit');
    $('input-a').placeholder = t('placeholderA');
    $('input-b').placeholder = t('placeholderB');
    $('input-add-fav').placeholder = t('placeholderFav');
    $('ui-dep-now').textContent = t('depNow');
    $('ui-dep-custom').textContent = t('depCustom');
    $('ui-calc-btn').textContent = t('calcBtn');
    $('ui-click-map').textContent = t('clickMap');
    $('ui-leg-bike').textContent = t('legBike');
    $('ui-leg-train').textContent = t('legTrain');
    $('ui-mode-fast').textContent = t('modeFast');
    $('ui-mode-all').textContent = t('modeAll');
    $('ui-mode-fast').classList.toggle('active', prefs.transitMode === 'fast');
    $('ui-mode-all').classList.toggle('active', prefs.transitMode === 'all');

    $('ui-settings-title').textContent = t('settingsTitle');
    $('ui-tab-lang').textContent = t('tabLang');
    $('ui-tab-bike').textContent = t('tabBike');
    $('ui-tab-favs').textContent = t('tabFavs');
    $('ui-tab-api').textContent = t('tabApi');
    $('ui-lbl-speed').textContent = t('lblSpeed');
    $('ui-lbl-fold').textContent = t('lblFold');
    $('ui-lbl-unfold').textContent = t('lblUnfold');
    $('ui-lbl-radius').textContent = t('lblRadius');
    $('ui-lbl-relief').textContent = t('lblRelief');
    $('ui-lbl-worker').textContent = t('lblWorker');
    $('btn-test-worker').textContent = t('testWorker');
    $('ui-worker-help').textContent = t('workerHelp');
    $('inp-worker-url').value = prefs.workerUrl;

    $('inp-speed').value = prefs.speedKmh; $('val-speed').textContent = prefs.speedKmh + ' ' + t('speedUnit');
    $('inp-fold').value = prefs.foldMin; $('val-fold').textContent = prefs.foldMin + ' min';
    $('inp-unfold').value = prefs.unfoldMin; $('val-unfold').textContent = prefs.unfoldMin + ' min';
    $('inp-radius').value = prefs.maxRadiusKm; $('val-radius').textContent = prefs.maxRadiusKm + ' km';
    $('inp-relief').checked = prefs.useRelief;

    document.querySelectorAll('#lang-options .lang-option').forEach((b) => b.classList.toggle('active', b.getAttribute('data-lang') === prefs.lang));

    $('ui-install-title').textContent = t('installTitle');
    const iosList = (I18N[prefs.lang].iosSteps || I18N.nl.iosSteps).map((s) => '<li>' + escapeHtml(s) + '</li>').join('');
    const andList = (I18N[prefs.lang].androidSteps || I18N.nl.androidSteps).map((s) => '<li>' + escapeHtml(s) + '</li>').join('');
    $('install-guide-content').innerHTML =
      '<p style="margin:0;color:#334155;">' + escapeHtml(t('installIntro')) + '</p>' +
      '<div class="install-box"><h3>' + escapeHtml(t('iosTitle')) + '</h3><ol>' + iosList + '</ol></div>' +
      '<div class="install-box"><h3>' + escapeHtml(t('androidTitle')) + '</h3><ol>' + andList + '</ol></div>';

    renderFavoritesBar();
    renderFavoritesManager();
    updateFavStarButtons();
    renderResults();
  }

  function bindEvents() {
    $('input-a').addEventListener('focus', () => { lastFocusedField = 'A'; });
    $('input-b').addEventListener('focus', () => { lastFocusedField = 'B'; });
    $('input-a').addEventListener('input', (e) => handleAutocompleteInput('A', e.target.value));
    $('input-b').addEventListener('input', (e) => handleAutocompleteInput('B', e.target.value));
    $('input-add-fav').addEventListener('input', (e) => handleAutocompleteInput('FAV', e.target.value));

    ['ac-list-a', 'ac-list-b', 'ac-list-fav'].forEach((id) => {
      $(id).addEventListener('pointerdown', (e) => {
        const li = e.target.closest('.ac-item');
        if (!li) return;
        e.preventDefault();
        const which = li.getAttribute('data-which');
        const idx = parseInt(li.getAttribute('data-idx'), 10);
        const item = acItems[which] && acItems[which][idx];
        if (!item) return;
        if (which === 'FAV') {
          addFavoriteObject(item);
          $('input-add-fav').value = '';
          $('ac-list-fav').classList.add('hidden');
        } else {
          setPoint(which, item, true);
        }
      });
    });

    // Quick star buttons inside A and B route fields
    $('btn-fav-a').addEventListener('click', () => { if (pointA) toggleFavoritePoint(pointA); });
    $('btn-fav-b').addEventListener('click', () => { if (pointB) toggleFavoritePoint(pointB); });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.ac-wrapper')) {
        $('ac-list-a').classList.add('hidden');
        $('ac-list-b').classList.add('hidden');
        $('ac-list-fav').classList.add('hidden');
      }
    });

    $('btn-gps').addEventListener('click', () => {
      if (!navigator.geolocation) { alert(t('gpsErr')); return; }
      navigator.geolocation.getCurrentPosition(
        (pos) => setPoint('A', { label: t('gpsLoc'), lat: pos.coords.latitude, lon: pos.coords.longitude }, true),
        () => alert(t('gpsErr')),
        { enableHighAccuracy: true, timeout: 9000 }
      );
    });

    $('btn-swap').addEventListener('click', () => {
      const tmp = pointA; pointA = pointB; pointB = tmp;
      $('input-a').value = pointA ? pointA.label : ''; $('input-b').value = pointB ? pointB.label : '';
      syncMarkers(); updateFavStarButtons();
      if (pointA && pointB) calculateRoutes(); else renderResults();
    });

    $('favorites-bar').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-fav-id]'); if (!chip) return;
      const fav = getFavoriteObjects().find((f) => f.id === chip.getAttribute('data-fav-id'));
      if (!fav) return;
      setPoint(!pointA ? 'A' : (!pointB ? 'B' : lastFocusedField), { label: fav.label, lat: fav.lat, lon: fav.lon, elev: fav.elev }, true);
    });

    $('fav-manage-list').addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-fav-id]'); if (!del) return;
      const delId = del.getAttribute('data-del-fav-id');
      prefs.favorites = getFavoriteObjects().filter((f) => f.id !== delId);
      savePrefs();
      renderFavoritesBar();
      renderFavoritesManager();
      updateFavStarButtons();
    });

    $('mode-filter-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-transit-mode]'); if (!btn) return;
      prefs.transitMode = btn.getAttribute('data-transit-mode') === 'all' ? 'all' : 'fast';
      savePrefs();
      $('ui-mode-fast').classList.toggle('active', prefs.transitMode === 'fast');
      $('ui-mode-all').classList.toggle('active', prefs.transitMode === 'all');
      if (pointA && pointB) calculateRoutes();
    });

    $('dep-mode-group').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dep-mode]'); if (!btn) return;
      depMode = btn.getAttribute('data-dep-mode');
      document.querySelectorAll('#dep-mode-group .time-pill').forEach((b) => b.classList.toggle('active', b === btn));
      const inp = $('input-custom-time');
      if (depMode === 'custom') { if (!inp.value) inp.value = formatBrusselsTime(Date.now()); inp.classList.remove('hidden'); }
      else inp.classList.add('hidden');
      if (pointA && pointB) calculateRoutes();
    });

    $('input-custom-time').addEventListener('change', () => { if (pointA && pointB) calculateRoutes(); });
    $('btn-calc').addEventListener('click', () => { if (pointA && pointB) calculateRoutes(); });

    $('results-container').addEventListener('click', (e) => {
      const jit = e.target.closest('[data-jit-time]');
      if (jit) {
        e.stopPropagation(); depMode = 'custom';
        document.querySelectorAll('#dep-mode-group .time-pill').forEach((b) => b.classList.toggle('active', b.getAttribute('data-dep-mode') === 'custom'));
        $('input-custom-time').value = jit.getAttribute('data-jit-time');
        $('input-custom-time').classList.remove('hidden');
        calculateRoutes(); return;
      }
      const card = e.target.closest('[data-route-idx]');
      if (card) { selectedRouteIdx = parseInt(card.getAttribute('data-route-idx'), 10) || 0; renderResults(); drawSelectedRouteOnMap(); }
    });

    $('map-click-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-map-target]'); if (btn) setMapClickTarget(btn.getAttribute('data-map-target'));
    });

    $('btn-settings').addEventListener('click', () => $('modal-settings').classList.remove('hidden'));
    $('btn-close-settings').addEventListener('click', () => $('modal-settings').classList.add('hidden'));
    $('modal-settings').addEventListener('click', (e) => { if (e.target === $('modal-settings')) $('modal-settings').classList.add('hidden'); });

    $('settings-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]'); if (!btn) return;
      const tab = btn.getAttribute('data-tab');
      document.querySelectorAll('#settings-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      ['lang', 'bike', 'favs', 'api'].forEach((id) => $('panel-' + id).classList.toggle('hidden', id !== tab));
    });

    $('lang-options').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang]'); if (!btn) return;
      prefs.lang = btn.getAttribute('data-lang'); savePrefs(); applyUiText(); syncIrailStations();
      if (pointA && pointB) calculateRoutes();
    });

    $('inp-speed').addEventListener('input', (e) => { prefs.speedKmh = clampNum(e.target.value, 14, 30, 22); savePrefs(); $('val-speed').textContent = prefs.speedKmh + ' ' + t('speedUnit'); $('ui-speed-badge').textContent = prefs.speedKmh + ' ' + t('speedUnit'); });
    $('inp-speed').addEventListener('change', () => { if (pointA && pointB) calculateRoutes(); });
    $('inp-fold').addEventListener('input', (e) => { prefs.foldMin = clampNum(e.target.value, 1, 6, 2); savePrefs(); $('val-fold').textContent = prefs.foldMin + ' min'; });
    $('inp-fold').addEventListener('change', () => { if (pointA && pointB) calculateRoutes(); });
    $('inp-unfold').addEventListener('input', (e) => { prefs.unfoldMin = clampNum(e.target.value, 1, 5, 2); savePrefs(); $('val-unfold').textContent = prefs.unfoldMin + ' min'; });
    $('inp-unfold').addEventListener('change', () => { if (pointA && pointB) calculateRoutes(); });
    $('inp-radius').addEventListener('input', (e) => { prefs.maxRadiusKm = clampNum(e.target.value, 2, 15, 7); savePrefs(); $('val-radius').textContent = prefs.maxRadiusKm + ' km'; });
    $('inp-radius').addEventListener('change', () => { if (pointA && pointB) calculateRoutes(); });
    $('inp-relief').addEventListener('change', (e) => { prefs.useRelief = Boolean(e.target.checked); savePrefs(); if (pointA && pointB) calculateRoutes(); });

    $('inp-worker-url').addEventListener('change', (e) => {
      const val = e.target.value.trim().replace(/\/$/, '');
      if (val.startsWith('https://')) { prefs.workerUrl = val; savePrefs(); }
    });

    $('btn-test-worker').addEventListener('click', async () => {
      const st = $('worker-status');
      const url = $('inp-worker-url').value.trim().replace(/\/$/, '');
      if (!url.startsWith('https://')) { st.className = 'worker-status err'; st.textContent = t('workerErr'); return; }
      prefs.workerUrl = url; savePrefs();
      st.className = 'worker-status'; st.textContent = t('testingWorker');
      try {
        const res = await fetchWithTimeout(url + '/health', 5000);
        if (res && res.ok) { st.className = 'worker-status ok'; st.textContent = t('workerOk'); }
        else { st.className = 'worker-status err'; st.textContent = t('workerErr'); }
      } catch (_) {
        st.className = 'worker-status err'; st.textContent = t('workerErr');
      }
    });

    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) $('btn-install').classList.add('hidden');
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; $('btn-install').classList.remove('hidden'); });
    window.addEventListener('appinstalled', () => { deferredInstallPrompt = null; $('btn-install').classList.add('hidden'); });
    $('btn-install').addEventListener('click', async () => {
      if (deferredInstallPrompt) { deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; }
      else $('modal-install').classList.remove('hidden');
    });
    $('btn-close-install').addEventListener('click', () => $('modal-install').classList.add('hidden'));
    $('modal-install').addEventListener('click', (e) => { if (e.target === $('modal-install')) $('modal-install').classList.add('hidden'); });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    initMap(); bindEvents(); applyUiText(); registerServiceWorker(); syncIrailStations();
  });
})();
