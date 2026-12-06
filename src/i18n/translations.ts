export interface AppStrings {
  scriptToggleLabel: string;
  scriptToggleAria: string;
  backToHome: string;
  homeAppTitle: string;
  homeHeroTitle: string;
  homeHeroSubtitle: string;
  availableLinesTitle: string;
  quickTripsTitle: string;
  emptyInputsHint: string;
  stopsLabelShort: string;
  lineSelectorLabel: string;
  busWord: string;
  liveBadge: string;
  fromOrigin: (origin: string) => string;
  swapDirectionTitle: string;
  swapDirectionAria: string;
  nightTitle: string;
  nightDescPrefix: string;
  nightDescMiddle: string;
  delayTitlePrefix: string;
  delayDescSuffix: string;
  normalTitle: string;
  normalDescOriginPrefix: string;
  normalDescAt: string;
  normalDescEvery: string;
  minuteUnit: string;
  searchSectionTitle: string;
  swapStopsButton: string;
  swapStopsAria: string;
  departureStopLabel: string;
  destinationStopLabel: string;
  departurePlaceholder: string;
  destinationPlaceholder: string;
  autoLineLabel: string;
  transferNeededPrefix: string;
  transferActionLabel: string;
  stopNotFoundMessage: string;
  sameStopWarning: string;
  changeDirectionAction: string;
  searchNextBusButton: string;
  beforeDepartureLabel: string;
  firstDepartureSub: string;
  passagePrefix: string;
  tripDurationLabel: string;
  stopSingular: string;
  stopPlural: string;
  estimatedArrivalLabel: string;
  smoothTrafficSub: string;
  delaySubSuffix: string;
  upcomingBusesTitle: string;
  busRankFirst: string;
  busRankSecond: string;
  busRankThird: string;
  inPrefix: string;
  testDelayButton: string;
  testHeavyDelayButton: string;
  testNightButton: string;
  resetSimButton: string;
  allStopsHeader: string;
  clickStopLabel: string;
  pickModeDeparture: string;
  pickModeDestination: string;
  tagDeparture: string;
  tagDestination: string;
  liveBusTitle: string;
  countdownBannerTitle: string;
  countdownImminent: string;
  secondUnit: string;
  approachingStopLabel: string;
  betweenStopsLabel: (fromStop: string, toStop: string) => string;
  liveMapTitle: string;
  followBusButton: string;
  fitRouteButton: string;
  mapLegendBus: string;
  mapLegendDeparture: string;
  mapLegendDestination: string;
  mapLoadingText: string;
  mapUnavailableText: string;
  connectionsLabel: string;
  newSearchButton: string;
  statusMoving: string;
  statusStopDwell: string;
  statusRedLight: string;
  statusTrafficJam: string;
  statusRoadworks: string;
  liveStreetRouteLabel: string;
  liveTrafficSlowLabel: string;
  liveTrafficJamLabel: string;
  conditionControlLabel: string;
  btnFlowNormal: string;
  btnRedLight: string;
  btnTrafficJam: string;
  btnRoadworks: string;
  speedUnit: string;
  stoppedNotice: string;
  installAppButton: string;
  addToHomeScreenButton: string;
  iosInstallTitle: string;
  iosInstallStep1: string;
  iosInstallStep2: string;
  iosInstallStep3: string;
  iosInstallSafariTip: string;
  closeButton: string;
  offlineBadgeText: string;
  theoreticalBadge: string;
  theoreticalSubNotice: string;
  liveRatpBadge: string;
  simulationBadge: string;
  enableSimTestButton: string;
  disableSimTestButton: string;
  noBusLiveNotice: string;
  noBusAtThisHour: string;
  theoreticalTitle: string;
  routeMapTitle: string;
  firstBusLabel: string;
  lastBusLabel: string;
}

export const FRENCH_STRINGS: AppStrings = {
  scriptToggleLabel: '0-9 Français',
  scriptToggleAria: 'Passer en mode Poular / Adlam',
  backToHome: 'Accueil',
  homeAppTitle: 'Bus Montreuil · Suivi RATP',
  homeHeroTitle: 'Trouvez votre prochain bus en temps réel',
  homeHeroSubtitle:
    "Tapez librement votre arrêt de départ et votre arrêt d'arrivée : l'application trouve exactement la ligne de bus correspondante.",
  availableLinesTitle: 'Lignes disponibles',
  quickTripsTitle: 'Trajets fréquents',
  emptyInputsHint:
    "Saisissez un arrêt de départ et un arrêt d'arrivée pour rechercher le bus correspondant.",
  stopsLabelShort: 'arrêts',
  lineSelectorLabel: 'Ligne active :',
  busWord: 'Bus',
  liveBadge: 'Temps réel',
  fromOrigin: (origin) => `Depuis ${origin}`,
  swapDirectionTitle: 'Inverser la direction',
  swapDirectionAria: 'Inverser la direction du trajet',
  nightTitle: 'Service de nuit — Aucun bus en circulation',
  nightDescPrefix: 'Reprise du premier bus',
  nightDescMiddle: 'prévue à',
  delayTitlePrefix: 'Retard signalé :',
  delayDescSuffix: 'Les horaires ci-dessous sont recalculés en direct.',
  normalTitle: 'Trafic normal — Bus à l’heure',
  normalDescOriginPrefix: 'Départ du terminus',
  normalDescAt: 'à',
  normalDescEvery: 'toutes les',
  minuteUnit: 'min',
  searchSectionTitle: 'Prochain bus entre deux arrêts',
  swapStopsButton: 'Inverser',
  swapStopsAria: "Inverser l'arrêt de départ et l'arrêt d'arrivée",
  departureStopLabel: 'Arrêt de départ',
  destinationStopLabel: "Arrêt d'arrivée",
  departurePlaceholder: 'Ex : Mairie de Montreuil, Croix de Chavaux...',
  destinationPlaceholder: 'Ex : Château de Vincennes, Val de Fontenay...',
  autoLineLabel: 'Ligne trouvée automatiquement :',
  transferNeededPrefix: 'Correspondance nécessaire à',
  transferActionLabel: 'Voir le 1er trajet',
  stopNotFoundMessage:
    'Aucun arrêt correspondant trouvé sur les lignes 322, 76, 122, 124, 127 et 129. Vérifiez le nom ou choisissez dans la liste.',
  sameStopWarning:
    "L'arrêt de départ et l'arrêt d'arrivée sont identiques. Choisissez deux arrêts différents.",
  changeDirectionAction: 'Changer de sens',
  searchNextBusButton: 'Chercher le prochain bus',
  beforeDepartureLabel: 'Avant départ',
  firstDepartureSub: 'Premier départ',
  passagePrefix: 'Passage',
  tripDurationLabel: 'Durée du trajet',
  stopSingular: 'arrêt traversé',
  stopPlural: 'arrêts traversés',
  estimatedArrivalLabel: 'Arrivée prévue',
  smoothTrafficSub: 'Trafic fluide',
  delaySubSuffix: 'retard',
  upcomingBusesTitle: 'Prochains bus',
  busRankFirst: 'Prochain',
  busRankSecond: 'Suivant',
  busRankThird: 'Ensuite',
  inPrefix: 'dans',
  testDelayButton: 'Tester alerte retard',
  testHeavyDelayButton: 'Simuler retard fort (+9 min)',
  testNightButton: 'Tester service de nuit',
  resetSimButton: 'Revenir à l’heure',
  allStopsHeader: 'Tous les arrêts du parcours',
  clickStopLabel: 'Clic sur arrêt :',
  pickModeDeparture: 'Départ',
  pickModeDestination: 'Arrivée',
  tagDeparture: 'Départ',
  tagDestination: 'Arrivée',
  liveBusTitle: 'Position estimée du bus',
  countdownBannerTitle: 'Prochain bus à votre arrêt dans',
  countdownImminent: 'Arrivée imminente',
  secondUnit: 's',
  approachingStopLabel: 'En approche de',
  betweenStopsLabel: (fromStop, toStop) => `Entre ${fromStop} et ${toStop}`,
  liveMapTitle: 'Carte temps réel — Bus sur le trajet réel',
  followBusButton: 'Suivre le bus',
  fitRouteButton: 'Voir le trajet',
  mapLegendBus: 'Bus en direct',
  mapLegendDeparture: 'Départ',
  mapLegendDestination: 'Arrivée',
  mapLoadingText: 'Chargement de la carte et du tracé routier...',
  mapUnavailableText: 'Carte temporairement indisponible.',
  connectionsLabel: 'Correspondances',
  newSearchButton: 'Nouvelle recherche',
  statusMoving: 'En circulation sur le trajet',
  statusStopDwell: 'À l’arrêt · Montée / descente',
  statusRedLight: 'Bus arrêté · Feu rouge',
  statusTrafficJam: 'Bus bloqué dans le trafic',
  statusRoadworks: 'Bus arrêté · Travaux sur la voie',
  liveStreetRouteLabel: 'Tracé routier & trafic Google en direct',
  liveTrafficSlowLabel: 'Ralentissement trafic détecté',
  liveTrafficJamLabel: 'Bouchon détecté sur la voie',
  conditionControlLabel: 'État réel du bus sur la voie :',
  btnFlowNormal: 'En route',
  btnRedLight: 'Feu rouge',
  btnTrafficJam: 'Trafic',
  btnRoadworks: 'Travaux',
  speedUnit: 'km/h',
  stoppedNotice: 'Position maintenue sur la carte · Temps recalculé en direct',
  installAppButton: "Installer l'app",
  addToHomeScreenButton: "Écran d'accueil",
  iosInstallTitle: "Ajouter sur l'écran d'accueil",
  iosInstallStep1: '1. Ouvrez ce lien directement dans Safari (ou Chrome sur Android).',
  iosInstallStep2: '2. Touchez le bouton Partager (carré avec flèche vers le haut) en bas de Safari.',
  iosInstallStep3: "3. Faites défiler et touchez « Sur l'écran d'accueil », puis « Ajouter ».",
  iosInstallSafariTip:
    "Astuce : si vous voyez encore la barre AI Studio, ouvrez d'abord l'app en plein écran via le lien Partager (Share).",
  closeButton: 'Fermer',
  offlineBadgeText: 'Mode hors ligne — Horaires en cache affichés',
  theoreticalBadge: 'Horaires théoriques RATP',
  theoreticalSubNotice:
    'Horaires estimés selon le jour et l’heure (sans GPS en direct) · Aucun bus inventé sur la carte',
  liveRatpBadge: 'Temps réel RATP (IDFM)',
  simulationBadge: 'Aperçu simulé (test)',
  enableSimTestButton: 'Aperçu simulé (test)',
  disableSimTestButton: 'Revenir aux horaires réels',
  noBusLiveNotice:
    'Aucun suivi GPS en direct connecté — tracé réel et horaires théoriques affichés',
  noBusAtThisHour: 'Aucun bus à cette heure — Service fermé',
  theoreticalTitle: 'Horaires théoriques RATP — Fréquence selon l’heure',
  routeMapTitle: 'Carte du trajet réel et des arrêts',
  firstBusLabel: '1er bus',
  lastBusLabel: 'Dernier bus',
};

export const ADLAM_STRINGS: AppStrings = {
  scriptToggleLabel: '𞥐-𞥙 𞤆𞤵𞤤𞤢𞤪',
  scriptToggleAria: 'Passer en mode Français / Chiffres latins',
  backToHome: '𞤘𞤢𞤤𞥆𞤫',
  homeAppTitle: '𞤑𞤫𞥅𞤳𞤫𞤱𞤶𞤭 Montreuil · RATP',
  homeHeroTitle: '𞤍𞤢𞤩𞥆𞤭𞤼𞤵 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤥𞤢𞥄 𞤶𞤮𞥅𞤲𞤭-𞤶𞤮𞥅𞤲𞤭',
  homeHeroSubtitle:
    '𞤏𞤭𞤲𞤣𞤵 𞤣𞤢𞤪𞤲𞤣𞤫 𞤬𞤮𞤳𞥆𞤭𞤼𞤵𞤺𞤮𞤤 𞤫 𞤣𞤢𞤪𞤲𞤣𞤫 𞤸𞤫𞤱𞤼𞤵𞤺𞤮𞤤 : 𞤤𞤢𞥄𞤱𞤮𞤤 𞤲𞤺𞤮𞤤 𞤸𞤫𞤩𞤢𞤼𞤫 𞤲𞤮𞥅.',
  availableLinesTitle: '𞤂𞤢𞥄𞤱𞤭 𞤺𞤮𞤲𞤯𞤭',
  quickTripsTitle: '𞤁𞤢𞤱𞤮𞥅𞤤𞤭 𞤶𞤢𞤥𞤢𞥄𞤯𞤭',
  emptyInputsHint: '𞤏𞤭𞤲𞤣𞤵 𞤣𞤢𞤪𞤲𞤣𞤫 𞤬𞤮𞤳𞥆𞤭𞤼𞤵𞤺𞤮𞤤 𞤫 𞤣𞤢𞤪𞤲𞤣𞤫 𞤸𞤫𞤱𞤼𞤵𞤺𞤮𞤤.',
  stopsLabelShort: '𞤣𞤢𞤪𞤲𞤣𞤫𞥅𞤶𞤭',
  lineSelectorLabel: '𞤂𞤢𞥄𞤱𞤮𞤤 :',
  busWord: '𞤑𞤫𞥅𞤳𞤫𞤱𞤢𞤤',
  liveBadge: '𞤔𞤮𞥅𞤲𞤭-𞤶𞤮𞥅𞤲𞤭',
  fromOrigin: (origin) => `𞤋𞤱𞤣𞤫 ${origin}`,
  swapDirectionTitle: '𞤏𞤢𞤴𞤤𞤵 𞤬𞤫𞤤𞤮',
  swapDirectionAria: '𞤏𞤢𞤴𞤤𞤵 𞤬𞤫𞤤𞤮 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤲𞤺𞤢𞤤',
  nightTitle: '𞤘𞤮𞤤𞥆𞤫 𞤶𞤫𞤥𞥆𞤢 — 𞤸𞤢𞤴 𞤺𞤮𞥅𞤼𞤢𞤤 𞤢𞤤𞤢𞥄 𞤣𞤮𞤺𞤵𞤣𞤫',
  nightDescPrefix: '𞤊𞤵𞤯𞥆𞤭𞤼𞤢𞤺𞤮𞤤 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤',
  nightDescMiddle: '𞤳𞤮 𞤳𞤢 𞤲𞤶𞤢𞤥𞤣𞤭',
  delayTitlePrefix: '𞤂𞤫𞥅𞤤𞤲𞤺𞤮 𞤭𞤲𞤢 𞤱𞤮𞥅𞤣𞤭 :',
  delayDescSuffix: '𞤘𞤮𞤤𞥆𞤫 𞤶𞤢𞤥𞤯𞤫 𞤯𞤫𞥅 𞤲𞤺𞤮𞤲𞤭 𞤫 𞤸𞤫𞤱𞤼𞤭𞤲𞤣𞤫.',
  normalTitle: '𞤂𞤢𞥄𞤱𞤮𞤤 𞤭𞤲𞤢 𞤸𞤭𞤩𞤮𞤲𞤣𞤭 — 𞤑𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤲𞤺𞤢𞤤 𞤢𞤤𞤢𞥄 𞤤𞤫𞥅𞤤𞤲𞤺𞤮',
  normalDescOriginPrefix: '𞤊𞤮𞤳𞥆𞤭𞤼𞤢𞤲𞤣𞤫 𞤳𞤢',
  normalDescAt: '𞤳𞤮 𞤳𞤢 𞤲𞤶𞤢𞤥𞤣𞤭',
  normalDescEvery: '𞤳𞤢𞤤𞤢',
  minuteUnit: '𞤸𞤮𞤶.',
  searchSectionTitle: '𞤍𞤢𞤩𞥆𞤭𞤼𞤵 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤸𞤭𞤳𞥆𞤭𞤼𞤭𞥅𞤲𞤺𞤢𞤤 𞤲𞤺𞤢𞤤',
  swapStopsButton: '𞤏𞤢𞤴𞤤𞤵',
  swapStopsAria: '𞤏𞤢𞤴𞤤𞤵 𞤣𞤢𞤪𞤲𞤣𞤫 𞤬𞤮𞤳𞥆𞤭𞤼𞤵𞤺𞤮𞤤 𞤫 𞤣𞤢𞤪𞤲𞤣𞤫 𞤸𞤫𞤱𞤼𞤵𞤺𞤮𞤤',
  departureStopLabel: '𞤣𞤢𞤪𞤲𞤣𞤫 𞤬𞤮𞤳𞥆𞤭𞤼𞤵𞤺𞤮𞤤',
  destinationStopLabel: '𞤣𞤢𞤪𞤲𞤣𞤫 𞤸𞤫𞤱𞤼𞤵𞤺𞤮𞤤',
  departurePlaceholder: '𞤏𞤭𞤲𞤣𞤵 𞤣𞤢𞤪𞤲𞤣𞤫 𞤬𞤮𞤳𞥆𞤭𞤼𞤵𞤺𞤮𞤤...',
  destinationPlaceholder: '𞤏𞤭𞤲𞤣𞤵 𞤣𞤢𞤪𞤲𞤣𞤫 𞤸𞤫𞤱𞤼𞤵𞤺𞤮𞤤...',
  autoLineLabel: '𞤂𞤢𞥄𞤱𞤮𞤤 𞤳𞤫𞤩𞤢𞥄𞤲𞤺𞤮𞤤 :',
  transferNeededPrefix: '𞤏𞤢𞤴𞤤𞤭𞤼𞤢𞥄𞤺𞤮𞤤 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤳𞤢',
  transferActionLabel: '𞤖𞤮𞤤𞥆𞤵 𞤤𞤢𞥄𞤱𞤮𞤤 𞤢𞤣𞤢𞤲𞤺𞤮𞤤',
  stopNotFoundMessage:
    '𞤖𞤢𞤴 𞤣𞤢𞤪𞤲𞤣𞤫 𞤺𞤮𞥅𞤼𞤫𞤤 𞤸𞤫𞤩𞤢𞥄𞤳𞤢 𞤫 𞤤𞤢𞥄𞤱𞤭 𞥓𞥒𞥒, 𞥗𞥖, 𞥑𞥒𞥒, 𞥑𞥒𞥔, 𞥑𞥒𞥗 𞤫 𞥑𞥒𞥙.',
  sameStopWarning:
    '𞤁𞤢𞤪𞤲𞤣𞤫 𞤬𞤮𞤳𞥆𞤭𞤼𞤵𞤺𞤮𞤤 𞤫 𞤣𞤢𞤪𞤲𞤣𞤫 𞤸𞤫𞤱𞤼𞤵𞤺𞤮𞤤 𞤭𞤲𞤢 𞤲𞤢𞤲𞤣𞤭. 𞤅𞤵𞤩𞤮 𞤣𞤢𞤪𞤲𞤣𞤫𞥅𞤶𞤭 𞤯𞤭𞤯𞤭.',
  changeDirectionAction: '𞤏𞤢𞤴𞤤𞤵 𞤬𞤫𞤤𞤮',
  searchNextBusButton: '𞤍𞤢𞤩𞥆𞤭𞤼𞤵 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤸𞤭𞤳𞥆𞤭𞤼𞤭𞥅𞤲𞤺𞤢𞤤 𞤲𞤺𞤢𞤤',
  beforeDepartureLabel: '𞤀𞤣𞤮 𞤬𞤮𞤳𞥆𞤭𞤼𞤢𞥄𞤣𞤫',
  firstDepartureSub: '𞤊𞤮𞤳𞥆𞤭𞤼𞤢𞤲𞤣𞤫 𞤢𞤣𞤢𞤲𞤣𞤫',
  passagePrefix: '𞤖𞤢𞤺𞥆𞤮',
  tripDurationLabel: '𞤏𞤢𞤳𞤼𞤵 𞤣𞤢𞤱𞤮𞥅𞤤',
  stopSingular: '𞤣𞤢𞤪𞤲𞤣𞤫',
  stopPlural: '𞤣𞤢𞤪𞤲𞤣𞤫𞥅𞤶𞤭',
  estimatedArrivalLabel: '𞤖𞤫𞤱𞤼𞤵𞤺𞤮𞤤',
  smoothTrafficSub: '𞤂𞤢𞥄𞤱𞤮𞤤 𞤤𞤢𞥄𞤩𞤵𞤲𞤺𞤮𞤤',
  delaySubSuffix: '𞤤𞤫𞥅𞤤𞤲𞤺𞤮',
  upcomingBusesTitle: '𞤑𞤫𞥅𞤳𞤫𞤱𞤶𞤭 𞤸𞤭𞤳𞥆𞤭𞤼𞤭𞥅𞤯𞤭',
  busRankFirst: '𞤖𞤭𞤳𞥆𞤭𞤼𞤭𞥅𞤲𞤺𞤢𞤤',
  busRankSecond: '𞤈𞤫𞤱𞤲𞤺𞤢𞤤',
  busRankThird: '𞤕𞤢𞤺𞥆𞤢𞤤',
  inPrefix: '𞤫 𞤲𞤣𞤫𞤪',
  testDelayButton: '𞤉𞤼𞤢𞥄𞤣𞤫 𞤤𞤫𞥅𞤤𞤲𞤺𞤮',
  testHeavyDelayButton: '𞤂𞤫𞥅𞤤𞤲𞤺𞤮 𞤥𞤢𞤱𞤲𞤺𞤮 (+𞥙 𞤸𞤮𞤶.)',
  testNightButton: '𞤉𞤼𞤢𞥄𞤣𞤫 𞤺𞤮𞤤𞥆𞤫 𞤶𞤫𞤥𞥆𞤢',
  resetSimButton: '𞤈𞤵𞤼𞥆𞤢𞥄𞤣𞤫 𞤫 𞤱𞤢𞤳𞤼𞤵',
  allStopsHeader: '𞤁𞤢𞤪𞤲𞤣𞤫𞥅𞤶𞤭 𞤤𞤢𞥄𞤱𞤮𞤤 𞤲𞤺𞤮𞤤 𞤬𞤮𞤬',
  clickStopLabel: '𞤍𞤮𞤩𞥆𞤵 𞤣𞤢𞤪𞤲𞤣𞤫 :',
  pickModeDeparture: '𞤊𞤮𞤳𞥆𞤭𞤼𞤵𞤺𞤮𞤤',
  pickModeDestination: '𞤖𞤫𞤱𞤼𞤵𞤺𞤮𞤤',
  tagDeparture: '𞤣𞤢𞤪𞤲𞤣𞤫 𞤬𞤮𞤳𞥆𞤭𞤼𞤵𞤺𞤮𞤤',
  tagDestination: '𞤣𞤢𞤪𞤲𞤣𞤫 𞤸𞤫𞤱𞤼𞤵𞤺𞤮𞤤',
  liveBusTitle: '𞤐𞤮𞤳𞥆𞤵 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤',
  countdownBannerTitle: '𞤑𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤸𞤭𞤳𞥆𞤭𞤼𞤭𞥅𞤲𞤺𞤢𞤤 𞤲𞤺𞤢𞤤 𞤸𞤫𞤱𞤼𞤢𞤼𞤢 𞤫 𞤲𞤣𞤫𞤪',
  countdownImminent: '𞤋𞤲𞤢 𞤸𞤫𞤱𞤼𞤢 𞤶𞤮𞥅𞤲𞤭',
  secondUnit: '𞤤𞤫𞤤.',
  approachingStopLabel: '𞤋𞤲𞤢 𞤩𞤢𞤣𞤮𞥅',
  betweenStopsLabel: (fromStop, toStop) => `𞤖𞤢𞤳𞥆𞤵𞤲𞤣𞤫 ${fromStop} 𞤫 ${toStop}`,
  liveMapTitle: '𞤑𞤢𞤪𞤼𞤢𞤤 𞤶𞤮𞥅𞤲𞤭-𞤶𞤮𞥅𞤲𞤭 — 𞤑𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤫 𞤤𞤢𞥄𞤱𞤮𞤤',
  followBusButton: '𞤈𞤫𞤱𞤣𞤵 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤',
  fitRouteButton: '𞤖𞤮𞤤𞥆𞤵 𞤤𞤢𞥄𞤱𞤮𞤤',
  mapLegendBus: '𞤑𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤶𞤮𞥅𞤲𞤭',
  mapLegendDeparture: '𞤊𞤮𞤳𞥆𞤭𞤼𞤵𞤺𞤮𞤤',
  mapLegendDestination: '𞤖𞤫𞤱𞤼𞤵𞤺𞤮𞤤',
  mapLoadingText: '𞤑𞤢𞤪𞤼𞤢𞤤 𞤭𞤲𞤢 𞤤𞤮𞥅𞤼𞤢...',
  mapUnavailableText: '𞤑𞤢𞤪𞤼𞤢𞤤 𞤢𞤤𞤢𞥄 𞤶𞤮𞥅𞤲𞤭.',
  connectionsLabel: '𞤑𞤢𞤴𞤼𞤭𞤲𞤢𞤺𞤮𞤤',
  newSearchButton: '𞤍𞤢𞤩𞥆𞤭𞤼𞤮 𞤸𞤫𞤧𞤮',
  statusMoving: '𞤋𞤲𞤢 𞤣𞤮𞤺𞤢 𞤫 𞤤𞤢𞥄𞤱𞤮𞤤',
  statusStopDwell: '𞤁𞤢𞤪𞤭𞥅𞤥𞤢 · 𞤁𞤢𞤪𞤲𞤣𞤫',
  statusRedLight: '𞤑𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤣𞤢𞤪𞤭𞥅 · 𞤅𞤢𞥄𞤼𞤫 𞤱𞤮𞤯𞤫𞥅𞤪𞤫',
  statusTrafficJam: '𞤁𞤢𞤪𞤭𞥅 𞤫 𞤲𞤣𞤫𞤪 𞤤𞤢𞥄𞤱𞤮𞤤',
  statusRoadworks: '𞤁𞤢𞤪𞤭𞥅 · 𞤘𞤮𞤤𞥆𞤫 𞤤𞤢𞥄𞤱𞤮𞤤',
  liveStreetRouteLabel: '𞤂𞤢𞥄𞤱𞤮𞤤 𞤶𞤮𞥅𞤲𞤭 Google',
  liveTrafficSlowLabel: '𞤂𞤢𞥄𞤱𞤮𞤤 𞤭𞤲𞤢 𞤤𞤫𞥅𞤤𞤭',
  liveTrafficJamLabel: '𞤂𞤢𞥄𞤱𞤮𞤤 𞤭𞤲𞤢 𞤸𞤫𞥅𞤱𞤭',
  conditionControlLabel: '𞤐𞤺𞤮𞤲𞤳𞤢 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤶𞤮𞥅𞤲𞤭 :',
  btnFlowNormal: '𞤁𞤮𞤺𞤵𞤣𞤫',
  btnRedLight: '𞤅𞤢𞥄𞤼𞤫',
  btnTrafficJam: '𞤕𞤵𞤩𞤼𞤵',
  btnRoadworks: '𞤘𞤮𞤤𞥆𞤫',
  speedUnit: '𞤳𞤥/𞤲𞤶.',
  stoppedNotice: '𞤐𞤮𞤳𞥆𞤵 𞤮𞤲 𞤣𞤢𞤪𞤭𞥅 𞤫 𞤳𞤢𞤪𞤼𞤢𞤤 · 𞤏𞤢𞤳𞤼𞤵 𞤸𞤭𞤧𞤢𞥄𞤥𞤢 𞤳𞤢𞤧𞤭𞤲',
  installAppButton: '𞤂𞤮𞥅𞤼𞤵 𞤲𞤺𞤢𞤤',
  addToHomeScreenButton: '𞤄𞤫𞤴𞤣𞤵 𞤸𞤮𞥅𞤪𞤫',
  iosInstallTitle: '𞤄𞤫𞤴𞤣𞤵𞤺𞤮𞤤 𞤲𞤺𞤢𞤤 𞤫 𞤸𞤮𞥅𞤪𞤫 𞤲𞤣𞤫',
  iosInstallStep1: '𞥑. 𞤓𞤣𞥆𞤭𞤼𞤵 𞤲𞤺𞤢𞤤 𞤫 Safari (𞤱𞤢𞤤𞥆𞤢 Chrome 𞤫 Android).',
  iosInstallStep2: '𞥒. 𞤍𞤮𞤩𞥆𞤵 𞤧𞤫𞤲𞤣𞤵𞤺𞤮𞤤 (Partager) 𞤫 𞤤𞤫𞤧 Safari.',
  iosInstallStep3: '𞥓. 𞤅𞤵𞤩𞤮 « Sur l’écran d’accueil », 𞤳𞤢𞤣𞤭 𞤯𞤮𞤩𞤩𞤢 « Ajouter ».',
  iosInstallSafariTip:
    '𞤅𞤮 𞤲𞤺𞤢𞤤 𞤱𞤮𞤲𞤭 𞤫 𞤲𞤣𞤫𞤪 AI Studio, 𞤵𞤣𞥆𞤭𞤼𞤵 𞤳𞤮 𞤫 Safari 𞤲𞤺𞤢𞤥 𞤩𞤫𞤴𞤣𞤵𞤺𞤮𞤤.',
  closeButton: '𞤓𞤣𞥆𞤵',
  offlineBadgeText: '𞤀𞤤𞤢𞥄 𞤲𞤮𞤺𞤮𞤤 — 𞤘𞤮𞤤𞥆𞤫 𞤣𞤫𞤧𞤢𞥄𞤯𞤫 𞤭𞤲𞤢 𞤸𞤮𞤤𞥆𞤭',
  theoreticalBadge: '𞤘𞤮𞤤𞥆𞤫 𞤣𞤫𞤧𞤢𞥄𞤯𞤫 RATP',
  theoreticalSubNotice:
    '𞤘𞤮𞤤𞥆𞤫 𞤴𞤭𞤴𞤼𞤫𞤼𞤫𞥅𞤯𞤫 𞤳𞤮 𞤲𞤦𞤢𞤤𞤢𞤣𞥆𞤭 𞤲𞤴𞤢𞤤𞤢𞤱𞤥𞤢 𞤫 𞤱𞤢𞤳𞤼𞤵 (𞤢𞤤𞤢𞥄 GPS 𞤶𞤮𞥅𞤲𞤭)',
  liveRatpBadge: '𞤔𞤮𞥅𞤲𞤭-𞤶𞤮𞥅𞤲𞤭 RATP (IDFM)',
  simulationBadge: '𞤉𞤼𞤢𞥄𞤣𞤫 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤 (𞤤𞤢𞤣𞥆𞤫)',
  enableSimTestButton: '𞤖𞤮𞤤𞥆𞤵 𞤴𞤫𞤪𞤵 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤',
  disableSimTestButton: '𞤈𞤵𞤼𞥆𞤢𞥄𞤣𞤫 𞤫 𞤺𞤮𞤤𞥆𞤫 𞤣𞤫𞤧𞤢𞥄𞤯𞤫',
  noBusLiveNotice: '𞤖𞤢𞤴 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤 GPS 𞤢𞤤𞤢𞥄 𞤶𞤮𞥅𞤲𞤭 — 𞤤𞤢𞥄𞤱𞤮𞤤 𞤫 𞤺𞤮𞤤𞥆𞤫 𞤣𞤫𞤧𞤢𞥄𞤯𞤫 𞤭𞤲𞤢 𞤸𞤮𞤤𞥆𞤢',
  noBusAtThisHour: '𞤖𞤢𞤴 𞤳𞤫𞥅𞤳𞤫𞤱𞤢𞤤 𞤢𞤤𞤢𞥄 𞤫 𞤱𞤢𞤳𞤼𞤵 𞤮𞥅 — 𞤘𞤮𞤤𞥆𞤫 𞤥𞤢𞤩𞥆𞤢𞥄𞤥𞤢',
  theoreticalTitle: '𞤘𞤮𞤤𞥆𞤫 𞤣𞤫𞤧𞤢𞥄𞤯𞤫 RATP',
  routeMapTitle: '𞤑𞤢𞤪𞤼𞤢𞤤 𞤤𞤢𞥄𞤱𞤮𞤤 𞤫 𞤣𞤢𞤪𞤲𞤣𞤫𞥅𞤶𞤭',
  firstBusLabel: '𞤀𞤣𞤢𞤲𞤺𞤢𞤤',
  lastBusLabel: '𞤕𞤢𞤳𞥆𞤭𞤼𞤭𞥅𞤲𞤺𞤢𞤤',
};

export function getStrings(useAdlam: boolean): AppStrings {
  return useAdlam ? ADLAM_STRINGS : FRENCH_STRINGS;
}
