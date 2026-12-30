// Données des projets, au format STAR (Situation, Tâche, Actions, Résultats).
// Pour ajouter un projet : copier un bloc, remplir, déposer les images dans images/.
// banner : image de la carte ; gallery : aperçus affichés dans la fenêtre de détail.
window.PROJECTS = [
  {
    id: "btem",
    fit: "contain",
    banner: "images/projects/btem-assembly.webp",
    tech: ["Python", "SciPy", "Nelder-Mead", "Streamlit"],
    links: [{ href: "https://github.com/ugo-roccamatisi/master-thesis-brake-temperature-estimation-model", label_fr: "Code public assaini", label_en: "Sanitized public code" }],
    gallery: [
      { src: "images/projects/btem-assembly.webp", fr: "Ensemble roue-frein modélisé : vues en coupe, pile de disques S1-R4, tube de couple et capteur", en: "Modelled wheel-brake assembly: cross-sections, S1-R4 disc stack, torque tube and sensor" },
      { src: "images/projects/btem-network.webp", fr: "Réseau thermique à 14 nœuds du mémoire : conduction, convection et rayonnement entre chaque composant", en: "The thesis' 14-node thermal network: conduction, convection and radiation between every component" },
      { src: "images/projects/btem-mechanisms.webp", fr: "Mécanismes de transfert thermique modélisés, phase par phase (roulement, taxi, parking)", en: "Modelled heat transfer mechanisms, phase by phase (roll-out, taxi, parking)" }
    ],
    fr: {
      title: "Température des freins de l'A320 en service",
      excerpt: "Modèle thermique à 14 nœuds, calibré sur vol d'essai puis appliqué à des journées de vols commerciaux d’A320.",
      meta: "Mémoire de recherche, Airbus, Safran & Cranfield · mai à août 2026",
      situation: "Airbus veut connaître la température des freins carbone de l'A320 tout au long d'une journée d'exploitation, en s'appuyant uniquement sur les données enregistrées pendant les vols commerciaux. Mémoire de recherche mené à Cranfield University avec Airbus et Safran.",
      task: "Prédire la température des freins avec peu de données : un seul capteur de température, lu toutes les 30 secondes, et aucune mesure du couple de freinage. L'énergie absorbée par les freins doit donc être reconstruite à partir du mouvement de l'avion.",
      actions: [
        "<b>Modèle thermique.</b> Réseau à paramètres localisés de 14 nœuds en Python, calibré par Nelder-Mead multi-départ en espace logarithmique, mis au point sur vols d'essai puis appliqué aux vols commerciaux.",
        "<b>Énergie de freinage sans capteur de couple.</b> Bilan des forces intégré par petits pas de temps pendant le roulement à l'atterrissage (inverseurs de poussée compris), puis énergie cinétique perdue à chaque décélération au roulage. Sur les vols d'essai, la dérive du capteur de couple est corrigée en continu.",
        "<b>Outil réutilisable.</b> Détection robuste du toucher des roues, enveloppe de sensibilité et calibration transférable d'une journée de vols à l'autre."
      ],
      results: [
        "<b>Précision.</b> Erreur moyenne de 9,3 % et 11,4 % sur deux vols d'essai non utilisés pour la calibration (1,4 % sur le vol de calibration), puis de 14 à 20 % sur des journées de vols commerciaux sans mesure de couple.",
        "<b>Pipeline livré.</b> Segmentation automatique des vols, calibration et prédiction sur toute la journée, en ligne de commande et dans une application Streamlit.",
        "<b>Présentation aux experts.</b> Deux heures de présentation devant un expert en surveillance de l'état des moteurs (41 ans chez Rolls-Royce) et le directeur technique du centre IVHM de Cranfield, en plus de la soutenance."
      ]
    },
    en: {
      title: "In-service A320 brake temperature",
      excerpt: "A 14-node thermal model calibrated on a flight test, then applied to full days of in-service A320 commercial flights.",
      meta: "Research thesis, Airbus, Safran & Cranfield · May to Aug. 2026",
      situation: "Airbus wants to know the temperature of the A320 carbon brakes throughout a full day of operations, using only the data recorded during commercial flights. Research thesis conducted at Cranfield University with Airbus and Safran.",
      task: "Predict brake temperature from sparse data: a single temperature sensor read every 30 seconds and no brake torque measurement, so the energy absorbed by the brakes has to be rebuilt from the aircraft's motion.",
      actions: [
        "<b>Thermal model.</b> A 14-node lumped-parameter network in Python, calibrated with multi-start Nelder-Mead in log-space, developed on flight tests then applied to commercial flights.",
        "<b>Braking energy without a torque sensor.</b> Force balance integrated in small time steps during the landing roll (thrust reversers included), then kinetic energy lost at each deceleration while taxiing. On flight tests, the torque sensor drift is corrected continuously.",
        "<b>Reusable tool.</b> Robust touchdown detection, sensitivity envelope and a calibration that transfers from one flight day to another."
      ],
      results: [
        "<b>Accuracy.</b> Mean absolute percentage error of 9.3% and 11.4% on two held-out flight tests (1.4% on the calibration flight), then 14 to 20% on full days of commercial flights with no torque measurement.",
        "<b>Delivered pipeline.</b> Automatic flight segmentation, calibration and full-day prediction, as a command-line tool and a Streamlit app.",
        "<b>Expert review.</b> A two-hour presentation to an engine health monitoring expert (41 years at Rolls-Royce) and the Technical Director of Cranfield's IVHM Centre, on top of the thesis defence."
      ]
    }
  },
  {
    id: "pinn",
    fit: "contain",
    banner: "images/projects/vue-pinn.webp",
    article: "docs/article-PINN.pdf",
    tech: ["Python", "PyTorch", "PINN", "L-BFGS"],
    links: [{ href: "https://github.com/ugo-roccamatisi/pinn-brake-stack", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/pinn-geometrie.webp", src_en: "images/projects/pinn-geometrie-en.webp", fr: "La pile modélisée : 5 stators (S) et 4 rotors (R), chauffés à leurs 8 interfaces de friction", en: "The modelled stack: 5 stators (S) and 4 rotors (R), heated at their 8 friction interfaces" },
      { src: "images/projects/pinn-non-lineaire.webp", src_en: "images/projects/pinn-non-lineaire-en.webp", fr: "Propriétés variables avec la température : le réseau suit la référence, 49 K sous le modèle linéaire", en: "Temperature-dependent properties: the network follows the reference, 49 K below the linear model" },
      { src: "images/projects/pinn-200-scenarios.webp", src_en: "images/projects/pinn-200-scenarios-en.webp", fr: "Un seul réseau testé sur 200 scénarios : ce qu'il gagne, et là où il se trompe encore", en: "One network tested on 200 scenarios: what it gains, and where it still fails" }
    ],
    fr: {
      title: "PINN pour la thermique d'une pile de freins",
      excerpt: "Du problème direct au problème inverse, avec une vérité terrain numérique entièrement maîtrisée.",
      meta: "Projet personnel de recherche · été 2026",
      situation: "Que peut vraiment apporter un réseau de neurones guidé par la physique (PINN) au calcul de la température des freins d'un A320 ? J'ai cherché la réponse sur un modèle simplifié, avec des données entièrement synthétiques, en comparant chaque fois le réseau à une solution de référence.",
      results: [
        "<b>Là où il est utile.</b> Quand les propriétés du carbone varient avec la température, le réseau capte la baisse du pic de 49 K qu'un modèle linéaire ne voit pas, avec 15 K d'erreur maximale.",
        "<b>Là où il atteint ses limites.</b> Un seul réseau pour 200 scénarios garde des pics exacts, mais dérive au refroidissement (12,6 K d'erreur médiane, 123 K dans le pire cas).",
        "<b>En sens inverse.</b> Il retrouve l'énergie du freinage à environ 1 % près à partir de 5 minutes de mesures bruitées."
      ]
    },
    en: {
      title: "PINNs for brake stack thermal modelling",
      excerpt: "From the direct to the inverse problem, using fully controlled numerical ground truth.",
      meta: "Personal research project · summer 2026",
      situation: "What can a physics-informed neural network (PINN) really add to the computation of an A320's brake temperature? I looked for the answer on a simplified model with fully synthetic data, comparing the network with a reference solution at every step.",
      results: [
        "<b>Where it helps.</b> When carbon properties vary with temperature, the network captures the 49 K peak reduction that a linear model misses, with a maximum error of 15 K.",
        "<b>Where it reaches its limits.</b> A single network keeps the peaks of 200 scenarios accurate, but drifts during cooling (median error of 12.6 K, 123 K in the worst case).",
        "<b>In reverse.</b> It recovers the braking energy to about 1% from 5 minutes of noisy data."
      ]
    }
  },
  {
    id: "bwb",
    banner: "images/projects/bwb-1.webp",
    tech: ["SolidWorks", "3DEXPERIENCE", "Star-CCM+", "OpenVSP", "EASA CS-25"],
    links: [{ href: "https://github.com/ugo-roccamatisi/bwb-hydrogen-aircraft", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/memoire-BWB.pdf", label_fr: "Mémoire individuel", label_en: "Individual thesis" }],
    gallery: [
      { src: "images/projects/bwb-2.webp", fr: "Coupe du turboréacteur BW-25", en: "BW-25 turbofan cross-section" },
      { src: "images/projects/bwb-3.webp", fr: "Nacelle et soufflante", en: "Nacelle and fan" },
      { src: "images/projects/bwb-4.webp", fr: "Architecture structurale du G-VEGA", en: "G-VEGA structural layout" },
      { src: "images/projects/bwb-5.webp", fr: "Coupe : cabine, réservoirs hydrogène et moteur", en: "Cutaway: cabin, hydrogen tanks and engine" }
    ],
    fr: {
      title: "Avion BWB à propulsion hydrogène",
      excerpt: "Responsable intégration moteurs dans une équipe internationale de 62 étudiants.",
      meta: "Cranfield, appuyé par Airbus · projet de groupe (62) · oct. 2025 à mai 2026",
      situation: "Projet phare du MSc à Cranfield, appuyé par Airbus : concevoir un avion aile volante (Blended Wing Body) à propulsion hydrogène pour décarboner le long-courrier, en équipe internationale de 62 étudiants.",
      task: "Responsable de l'intégration moteurs : positionner la propulsion sur l'aile volante et tenir les exigences de certification, en collaboration étroite avec les autres pôles pour concilier les contraintes de chacun.",
      actions: [
        "<b>Moteurs.</b> Positionnement des turboréacteurs, appuyé par une étude CFD préliminaire (Star-CCM+), puis conception de la nacelle et des inverseurs de poussée (SolidWorks, 3DEXPERIENCE).",
        "<b>Compromis.</b> Arbitrages entre traînée d'interférence, accès pour la maintenance et bruit en cabine.",
        "<b>Certification.</b> Analyse de conformité à la norme EASA CS-25, notamment face au risque d'éclatement de rotor (rotor burst)."
      ],
      results: [
        "<b>Soutenance.</b> Configuration défendue devant un jury d'experts de l'industrie.",
        "<b>Rapport.</b> Mémoire individuel sur l'intégration des moteurs, consultable ci-dessous."
      ]
    },
    en: {
      title: "Hydrogen-powered BWB aircraft",
      excerpt: "Engine integration lead in an international team of 62 students.",
      meta: "Cranfield, backed by Airbus · group project (62) · Oct. 2025 to May 2026",
      situation: "Flagship MSc project at Cranfield, backed by Airbus: design a hydrogen-powered Blended Wing Body aircraft to decarbonise long-haul aviation, in an international team of 62 students.",
      task: "Engine integration lead: position the propulsion on the flying wing and meet certification requirements, working closely with the other teams to reconcile everyone's constraints.",
      actions: [
        "<b>Engines.</b> Turbofan positioning, supported by a preliminary CFD study (Star-CCM+), then nacelle and thrust reverser design (SolidWorks, 3DEXPERIENCE).",
        "<b>Trade-offs.</b> Balancing interference drag, maintenance access and cabin noise.",
        "<b>Certification.</b> Compliance analysis against EASA CS-25, notably the rotor burst hazard."
      ],
      results: [
        "<b>Review.</b> Configuration defended before a jury of industry experts.",
        "<b>Report.</b> Individual thesis on engine integration, available below."
      ]
    }
  },
  {
    id: "saab",
    banner: "images/projects/saab-plane.webp",
    tech: ["Python", "SciPy", "Welch", "ruptures"],
    links: [
      { href: "https://github.com/ugo-roccamatisi/saab-landing-analysis", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-Saab-340.pdf", label_fr: "Rapport", label_en: "Report (in French)" }
    ],
    gallery: [
      { src: "images/projects/saab-psd.webp", fr: "PSD de Welch post-toucher : les deux capteurs comparés", en: "Post-touchdown Welch PSD: both sensors compared" },
      { src: "images/projects/saab-spectro.webp", fr: "Spectrogrammes temps-fréquence autour du toucher", en: "Time-frequency spectrograms around touchdown" },
      { src: "images/projects/saab-changepoint.webp", fr: "Détection de rupture RBF vs estimation par pic d'amplitude", en: "RBF change-point detection vs amplitude-peak estimate" }
    ],
    fr: {
      title: "Détection du toucher d'un Saab 340 par analyse des données de vol",
      excerpt: "Analyse spectrale et détection de rupture appliquées à des données FDR réelles.",
      meta: "Cranfield University (IVHM) · travaux pratiques · 2025 à 2026",
      situation: "Données d'essai en vol du Saab 340 de Cranfield (8 minutes autour de l'atterrissage, ≈49 Hz) : deux accéléromètres indépendants, une centrale montée en galley et le capteur du centre de gravité de l'avion, qui ne racontent pas la même histoire, et un toucher invisible à l'œil nu dans l'accélération brute.",
      task: "Évaluer la fiabilité relative des deux capteurs par méthodes spectrales, puis dater précisément le toucher en fusionnant les canaux de l'enregistreur de vol (FDR).",
      actions: [
        "Caractérisation spectrale (méthode de Welch, résolution Δf ≈ 0,38 Hz) : densités spectrales de puissance (PSD), cohérence inter-capteurs, spectrogrammes et niveaux vibratoires RMS (valeur efficace) par bandes, révélant une amplification locale du capteur galley (jusqu'à 14 fois le niveau vibratoire du capteur de référence en hautes fréquences).",
        "Détection de rupture à noyau RBF (fonction de base radiale, bibliothèque ruptures) sur quatre canaux standardisés : altitude radio, sa dérivée, accélérations normale et longitudinale, sur une fenêtre de ±60 s.",
        "Analyse de sensibilité (sous-ensembles de canaux, balayage du paramètre du noyau) et réconciliation des deux estimations."
      ],
      results: [
        "Toucher daté vers 3 332 s, à une ou deux secondes près, quand l'altitude radio est proche de zéro. L'estimation naïve par pic d'amplitude arrive environ 5 s trop tard.",
        "Fiabilité des capteurs quantifiée bande par bande, méthodologie entièrement reproductible (tables de paramètres dans les notebooks)."
      ]
    },
    en: {
      title: "Saab 340 touchdown detection from flight data",
      excerpt: "Spectral analysis and change-point detection applied to real FDR data.",
      meta: "Cranfield University (IVHM) · coursework · 2025 to 2026",
      situation: "Flight-test data from Cranfield's Saab 340 (8 minutes around landing, ≈49 Hz): two independent accelerometers, a galley-mounted IMU and the aircraft's centre-of-gravity sensor, telling different stories, and a touchdown invisible to the naked eye in the raw acceleration.",
      task: "Assess the relative reliability of both sensors with spectral methods, then precisely timestamp the touchdown by fusing flight data recorder (FDR) channels.",
      actions: [
        "Spectral characterisation (Welch's method, Δf ≈ 0.38 Hz resolution): power spectral densities (PSD), inter-sensor coherence, spectrograms and band-limited RMS (root mean square) vibration levels, revealing local amplification at the galley sensor (up to 14 times the reference sensor's vibration level at high frequencies).",
        "RBF (radial basis function) kernel change-point detection (ruptures library) on four standardised channels: radio altitude, its derivative, normal and longitudinal accelerations, within a ±60 s window.",
        "Sensitivity analysis (channel subsets, kernel parameter sweep) and reconciliation of the two estimates."
      ],
      results: [
        "Touchdown dated to around 3,332 s, within one or two seconds, when radio altitude is close to zero. The naive amplitude-peak estimate comes about 5 s too late.",
        "Sensor reliability quantified band by band, with a fully reproducible methodology (parameter tables in the notebooks)."
      ]
    }
  },
  {
    id: "chu",
    banner: "images/projects/vue-chu.webp",
    tech: ["Mistral 7B", "llama.cpp", "XGBoost", "TensorFlow", "scikit-learn", "MIMIC-IV"],
    links: [
      { href: "https://github.com/ugo-roccamatisi/fpdm-hospital-ai", label_fr: "Dépôt GitHub", label_en: "GitHub repo" },
      { href: "https://hal.science/hal-05289706", label_fr: "Article (HAL)", label_en: "Paper (HAL)" },
      { href: "docs/rapport-utilisateur.pdf", label_fr: "Rapport utilisateur", label_en: "User report" },
      { href: "docs/rapport-technique.pdf", label_fr: "Rapport technique", label_en: "Technical report" }
    ],
    gallery: [
      { src: "images/projects/chu-prediction.webp", fr: "Démo de bout en bout : texte clinique en entrée, durée de séjour prédite avec probabilités", en: "End-to-end demo: clinical text in, predicted length of stay with probabilities" },
      { src: "images/projects/chu-llm.webp", fr: "Extraction structurée par le LLM : compte rendu médical vers JSON", en: "LLM structured extraction: medical report to JSON" },
      { src: "images/projects/chu-mimic.webp", fr: "Préparation des données MIMIC-IV : sélection des tables et colonnes", en: "MIMIC-IV data preparation: table and column selection" },
      { src: "images/projects/chu-dataset.webp", fr: "Pipeline du pôle prédiction : de MIMIC-IV au dataset de 134 768 séjours en 7 catégories", en: "Prediction pipeline: from MIMIC-IV to a 134,768-stay dataset in 7 categories" },
      { src: "images/projects/chu-results.webp", fr: "Évaluation par classe : RNN vs XGBoost, précision globale de 0,73", en: "Per-class evaluation: RNN vs XGBoost, 0.73 overall accuracy" },
      { src: "images/projects/chu-archi.webp", fr: "Architecture du système : modules, API et bases de données", en: "System architecture: modules, API and databases" },
      { video: "videos/demo-prediction-form.mp4", fr: "Démo : prédiction de la durée de séjour depuis le formulaire", en: "Demo: length-of-stay prediction from the form" },
      { video: "videos/demo-ui.mp4", fr: "Démo : l'interface de l'application", en: "Demo: the application interface" }
    ],
    fr: {
      title: "Faire parler les données médicales avec l'IA",
      excerpt: "Chaîne locale de structuration clinique et de prévision des durées de séjour hospitalier.",
      meta: "CHU de Lille & Sillage · projet de groupe (12) · sept. 2023 à févr. 2025",
      situation: "Le CHU de Lille et le SIB, éditeur du dossier patient Sillage présent dans 80 % des hôpitaux français, veulent aider les équipes soignantes à anticiper les flux de patients. Projet de 18 mois en équipe de 12 étudiants.",
      task: "Piloter le pôle « prédiction » et transformer des données cliniques brutes en prévisions utiles aux soignants.",
      actions: [
        "<b>LLM local.</b> OpenHermes 2.5 (Mistral 7B) via llama.cpp, qui transforme automatiquement comptes rendus et notes cliniques en fiches structurées.",
        "<b>Prédiction de la durée de séjour.</b> Classifieur XGBoost (avec réduction par ACP) en 7 catégories, entraîné et testé sur 134 768 séjours de la base MIMIC-IV et comparé à un réseau récurrent (TensorFlow).",
        "<b>Coordination.</b> Pilotage du pôle prédiction et rédaction scientifique."
      ],
      results: [
        "<b>Précision.</b> 73 % de bonnes prédictions de la durée de séjour en 7 catégories (XGBoost, évalué sur 26 950 séjours).",
        "<b>Livraison.</b> Outil remis à l'hôpital pour mise en production, après 10 itérations avec le personnel médical et plus de 1 800 heures de travail cumulées.",
        "<b>Publication.</b> Article du projet publié en accès ouvert sur HAL.",
        "<b>Confidentialité.</b> Code non public à la demande des partenaires hospitaliers ; rapports utilisateur et technique consultables ci-dessous."
      ]
    },
    en: {
      title: "Making medical data talk with AI",
      excerpt: "Local pipeline for clinical data structuring and hospital length-of-stay prediction.",
      meta: "CHU de Lille & Sillage · group project (12) · Sept. 2023 to Feb. 2025",
      situation: "CHU de Lille and SIB, developer of the Sillage patient-record software used in 80% of French hospitals, want to help medical teams anticipate patient flows. An 18-month project in a team of 12 students.",
      task: "Lead the prediction team and turn raw clinical data into forecasts useful to caregivers.",
      actions: [
        "<b>Local LLM.</b> OpenHermes 2.5 (Mistral 7B) via llama.cpp, automatically turning clinical reports and notes into structured records.",
        "<b>Length-of-stay prediction.</b> XGBoost classifier (with PCA reduction) over 7 categories, trained and tested on 134,768 stays from the MIMIC-IV database and benchmarked against a recurrent network (TensorFlow).",
        "<b>Coordination.</b> Led the prediction team and contributed to the scientific writing."
      ],
      results: [
        "<b>Accuracy.</b> 73% on 7-category length-of-stay classification (XGBoost, evaluated on 26,950 stays).",
        "<b>Delivery.</b> Tool handed over to the hospital for production use, after 10 iterations with medical staff and over 1,800 hours of cumulative work.",
        "<b>Publication.</b> Project paper published in open access on HAL.",
        "<b>Confidentiality.</b> Code kept private at the hospital partners' request; user and technical reports available below."
      ]
    }
  },
  {
    id: "rsp",
    banner: "images/projects/vue-rsp.webp",
    tech: ["Python", "SciPy", "PyWavelets", "Jupyter", "NumPy"],
    links: [{ href: "https://github.com/ugo-roccamatisi/signal-representations-and-inverse-problems", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-Signal-Images.pdf", label_fr: "Rapport", label_en: "Report (in French)" }],
    gallery: [
      { src: "images/projects/rsp-overview.webp", fr: "Vue d'ensemble des quatre travaux pratiques", en: "Overview of the four labs" },
      { src: "images/projects/rsp-spectrogram.webp", fr: "Analyse temps-fréquence : spectrogramme d'un enregistrement d'oiseau", en: "Time-frequency analysis: spectrogram of a bird recording" },
      { src: "images/projects/rsp-wavelet.webp", fr: "Décomposition en ondelettes 2D d'une image", en: "2D wavelet decomposition of an image" },
      { src: "images/projects/rsp-source-separation.webp", fr: "Séparation aveugle de sources : détection des directions de mélange dans le plan temps-fréquence", en: "Blind source separation: mixture-direction detection in the time-frequency plane" },
      { src: "images/projects/rsp-inpainting.webp", fr: "Inpainting variationnel : reconstruction progressive à partir de 10 % des pixels", en: "Variational inpainting: progressive reconstruction from 10% of the pixels" }
    ],
    fr: {
      title: "Représentation des signaux et problèmes inverses",
      excerpt: "Quatre notebooks reproductibles : analyse temps-fréquence, ondelettes, séparation de sources et reconstruction d'images.",
      meta: "Travail personnel · cours de Centrale Lille",
      situation: "Le module relie quatre familles de méthodes souvent étudiées séparément : représentations temps-fréquence, ondelettes, séparation aveugle de sources et résolution de problèmes inverses en imagerie. Les supports initiaux devaient être complétés et rendus entièrement reproductibles.",
      task: "Reconstruire et corriger les quatre travaux pratiques, expliciter les choix numériques et livrer des notebooks capables de s'exécuter de bout en bout dans un environnement documenté.",
      actions: [
        "Analyse de Fourier à court terme (STFT) sur signaux audio, chirps et fréquences proches, avec étude du compromis entre résolution temporelle et fréquentielle.",
        "Décomposition en ondelettes discrète et stationnaire pour le débruitage d'images ; séparation parcimonieuse de sources par regroupement angulaire et masques temps-fréquence binaires.",
        "Résolution de problèmes de débruitage et d'inpainting par descente de gradient et projection, puis fiabilisation de l'ensemble : chemins relatifs, graines aléatoires fixes, ressources locales et environnement épinglé."
      ],
      results: [
        "Débruitage par ondelettes : PSNR porté de 22,0 dB pour l'image bruitée à 27,9 dB avec la DWT et 29,0 dB avec la SWT.",
        "Séparation de trois sources à partir de deux mélanges : 93,5 % des coefficients temps-fréquence significatifs correctement attribués.",
        "Problèmes inverses : 29,5 dB en débruitage de Tikhonov et 24,4 dB en inpainting à partir de seulement 10 % des pixels.",
        "Quatre notebooks exécutés intégralement sans erreur, avec des instructions de reproduction."
      ]
    },
    en: {
      title: "Signal representations and inverse problems",
      excerpt: "Four reproducible notebooks covering time-frequency analysis, wavelets, source separation and image reconstruction.",
      meta: "Self-study · Centrale Lille course material",
      situation: "The module connects four families of methods that are often studied separately: time-frequency representations, wavelets, blind source separation and inverse problems in imaging. The initial material had to be completed and made fully reproducible.",
      task: "Rebuild and correct the four lab notebooks, explain the numerical choices and deliver notebooks that run end to end in a documented environment.",
      actions: [
        "Short-time Fourier analysis (STFT) on audio signals, chirps and closely spaced frequencies, including the time-frequency resolution trade-off.",
        "Discrete and stationary wavelet decompositions for image denoising; sparse source separation through angular clustering and binary time-frequency masks.",
        "Denoising and inpainting through gradient descent and projection, followed by project-wide reproducibility work: relative paths, fixed random seeds, local resources and a pinned environment."
      ],
      results: [
        "Wavelet denoising: PSNR improved from 22.0 dB for the noisy image to 27.9 dB with DWT and 29.0 dB with SWT.",
        "Three sources separated from two mixtures, with 93.5% of significant time-frequency coefficients assigned correctly.",
        "Inverse problems: 29.5 dB for Tikhonov denoising and 24.4 dB for inpainting from only 10% of the pixels.",
        "Four notebooks executed end to end without errors, with documented reproduction steps."
      ]
    }
  },
  {
    id: "vrp",
    fit: "contain",
    banner: "images/projects/vue-vrp.webp",
    tech: ["Python", "Q-Learning", "Optuna", "Streamlit"],
    links: [{ href: "https://github.com/ugo-roccamatisi/vrp-metaheuristics", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-ICO.pdf", label_fr: "Rapport", label_en: "Report" }],
    gallery: [
      { src: "images/projects/vrp-routes.webp", fr: "Tournées optimisées par recherche tabou : une couleur par véhicule", en: "Routes optimised by tabu search: one colour per vehicle" },
      { src: "images/projects/vrp-benchmark.webp", fr: "Convergence du système multi-agents (instance à 40 clients)", en: "Multi-agent system convergence (40-client instance)" },
      { src: "images/projects/vrp-qlearning.webp", fr: "Entraînement du Q-Learning dans l'application du projet (code non publié)", en: "Q-Learning training in the project application (code not published)" }
    ],
    fr: {
      title: "Tournées de véhicules : métaheuristiques et Q-Learning",
      excerpt: "Recuit simulé puis Q-Learning : la meilleure performance sur le VRP à 100 clients.",
      meta: "Centrale Lille · projet de groupe (6) · févr. à avr. 2025",
      situation: "Électif « Intelligence collaborative » à Centrale Lille : résoudre le problème de tournées de véhicules (VRP), NP-difficile, en équipe de 6.",
      task: "Comparer équitablement métaheuristiques, système multi-agents et apprentissage par renforcement.",
      actions: [
        "<b>Banc d'essai commun.</b> Benchmark reproductible, hyperparamètres réglés avec Optuna.",
        "<b>Système multi-agents.</b> Agents qui coopèrent dans une boucle Top-N.",
        "<b>Approche hybride.</b> Recuit simulé puis Q-Learning tabulaire avec opérateurs 2-opt, et démonstrateur Streamlit."
      ],
      results: [
        "<b>Multi-agents.</b> Coût du pool initial réduit de 7 à 26 % selon les combinaisons d'agents.",
        "<b>Stratégie gagnante.</b> Recuit simulé puis Q-Learning tabulaire (2-opt) : 13,8 % de mieux que la meilleure métaheuristique seule sur l'instance à 100 clients (code du Q-Learning non publié, détaillé dans le rapport)."
      ]
    },
    en: {
      title: "Vehicle routing: metaheuristics & Q-Learning",
      excerpt: "Simulated annealing then Q-Learning: best performance on the 100-client VRP.",
      meta: "Centrale Lille · group project (6) · Feb. to Apr. 2025",
      situation: "Collaborative Intelligence elective at Centrale Lille: the NP-hard vehicle routing problem (VRP), in a team of 6.",
      task: "Fairly compare metaheuristics, a multi-agent system and reinforcement learning.",
      actions: [
        "<b>Shared benchmark.</b> Reproducible setup with Optuna-tuned hyperparameters.",
        "<b>Multi-agent system.</b> Cooperating agents in a Top-N loop.",
        "<b>Hybrid approach.</b> Simulated annealing then tabular Q-Learning with 2-opt operators, plus a Streamlit demo."
      ],
      results: [
        "<b>Multi-agent.</b> Initial pool cost reduced by 7 to 26% depending on agent combinations.",
        "<b>Winning strategy.</b> Simulated annealing then tabular Q-Learning (2-opt): 13.8% better than the best standalone metaheuristic on the 100-client instance (Q-Learning code not published, detailed in the report)."
      ]
    }
  },
  {
    id: "prc",
    fit: "contain",
    banner: "images/projects/vue-prc.webp",
    tech: ["Python", "CatBoost", "XGBoost", "pandas"],
    links: [{ href: "https://github.com/ugo-roccamatisi/prc-data-challenge-2026", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-PRC-Data-Challenge.pdf", label_fr: "Rapport (en anglais)", label_en: "Report" }],
    gallery: [
      { src: "images/projects/prc-fenetre.webp", fr: "L'heure de départ du parking donnée par l'aéroport reste toujours à une heure au plus de la dernière heure annoncée (traits rouges)", en: "The off-block time given by the airport always stays within one hour of the last filed time (red lines)" },
      { src: "images/projects/prc-substitution.webp", fr: "Part des départs où l'heure réelle a été remplacée par l'heure prévue, par aéroport : 18 % à Rome (LIRF)", en: "Share of departures where the actual time was replaced by the scheduled one, by airport: 18% in Rome (LIRF)" }
    ],
    fr: {
      title: "Prédire le temps de roulage des avions",
      excerpt: "PRC Data Challenge 2026 : temps entre le parking et le décollage dans dix grands aéroports européens.",
      meta: "PRC Data Challenge 2026, EUROCONTROL · participation en solo · sept. à oct. 2026",
      situation: "Combien de temps un avion met-il entre son départ du parking et son décollage ? EUROCONTROL a posé la question dans une compétition internationale, avec plus de 2 millions de vols de 2025 dans dix grands aéroports européens. La phase finale se jouait en aveugle, sur des vols de 2026.",
      task: "Construire un modèle qui se généralise à de nouveaux mois, sans le régler sur le classement public.",
      actions: [
        "<b>Comprendre les données.</b> Pour 4,8 % des départs, l'heure réelle a été remplacée par l'heure prévue. Et l'heure de l'aéroport ne s'écarte jamais de plus d'une heure de la dernière heure annoncée, ce qui permet de borner chaque prédiction.",
        "<b>Un modèle à deux régimes.</b> Un classifieur repère les heures remplacées, et un mélange de CatBoost et de XGBoost prédit le roulage des autres vols.",
        "<b>Valider honnêtement.</b> Réglages choisis sur deux mois mis de côté, puis erreur mesurée une seule fois sur deux autres mois."
      ],
      results: [
        "<b>Erreur.</b> 348 s (RMSE) sur les deux mois de contrôle, contre 357 s pour ma version précédente, en partie réglée sur le classement public.",
        "<b>D'où vient l'erreur.</b> Environ 40 % viennent de 26 vols aux horaires aberrants, qu'aucune donnée fournie ne permet de repérer. Sans eux, l'erreur est de 263 s.",
        "<b>Compétition.</b> Classé parmi 95 équipes, sur 512 inscrites."
      ]
    },
    en: {
      title: "Predicting aircraft taxi-out time",
      excerpt: "PRC Data Challenge 2026: time from stand to take-off at ten major European airports.",
      meta: "PRC Data Challenge 2026, EUROCONTROL · solo entry · Sept. to Oct. 2026",
      situation: "How long does an aircraft take between leaving its stand and taking off? EUROCONTROL asked this question in an international competition, with more than 2 million flights from 2025 at ten major European airports. The final phase was blind, on flights from 2026.",
      task: "Build a model that generalises to new months, without tuning it on the public leaderboard.",
      actions: [
        "<b>Understanding the data.</b> For 4.8% of departures, the actual time was replaced by the scheduled one. And the airport time is never more than one hour away from the last filed time, which puts bounds on every prediction.",
        "<b>A two-regime model.</b> A classifier spots the replaced times, and a blend of CatBoost and XGBoost predicts taxi time for the other flights.",
        "<b>Honest validation.</b> Settings chosen on two held-out months, then the error measured only once on two other months."
      ],
      results: [
        "<b>Error.</b> 348 s (RMSE) on the two control months, against 357 s for my previous version, partly tuned on the public leaderboard.",
        "<b>Where the error comes from.</b> About 40% comes from 26 flights with aberrant times that nothing in the data can identify. Without them, the error is 263 s.",
        "<b>Competition.</b> Ranked among 95 teams, out of 512 registered."
      ]
    }
  },
  {
    id: "prophet",
    banner: "images/projects/vue-prophet.webp",
    article: "docs/article-Electricite.pdf",
    tech: ["Python", "Prophet", "LightGBM", "pandas"],
    links: [{ href: "https://github.com/ugo-roccamatisi/energy-forecasting-prophet", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/elec-profils.webp", src_en: "images/projects/elec-profils-en.webp", fr: "Une journée moyenne en janvier et en juillet : par défaut, Prophet prévoit presque la même forme", en: "An average day in January and July: by default, Prophet forecasts almost the same shape" },
      { src: "images/projects/elec-lendemain.webp", src_en: "images/projects/elec-lendemain-en.webp", fr: "Prévision du lendemain : un modèle qui lit les jours précédents suit bien mieux la demande", en: "Day-ahead forecast: a model that reads the previous days follows demand much better" },
      { src: "images/projects/elec-annees.webp", src_en: "images/projects/elec-annees-en.webp", fr: "Erreur sur chaque année, de 2011 à 2017", en: "Error for each year, 2011 to 2017" },
      { src: "images/projects/pjm-map.webp", fr: "Le réseau PJM Interconnection, dans l'Est des États-Unis", en: "The PJM Interconnection grid in the eastern US" }
    ],
    fr: {
      title: "Prévision de consommation électrique",
      excerpt: "Prophet prévoit-il bien la demande d'électricité ? Comparaison avec des méthodes simples sur 16 ans de données.",
      meta: "Projet personnel · 2023, approfondi en 2026",
      situation: "Prophet est un outil de prévision réputé simple à utiliser. Sur plus de 16 ans de consommation horaire de l'est des États-Unis, il obtenait 9,7 % d'erreur. J'ai voulu savoir si c'était un bon résultat, d'où venait l'erreur et comment la réduire.",
      results: [
        "<b>Un défaut trouvé.</b> Par défaut, Prophet ne fait pas mieux qu'un tableau de moyennes (9,25 %) : il applique la même forme de journée en hiver et en été.",
        "<b>Une correction simple.</b> Un profil de journée par saison ramène son erreur de 9,7 à 8,4 % sur 31 mois de test.",
        "<b>Pour le lendemain.</b> Une régression linéaire qui lit les jours précédents descend à 3,6 %, au niveau de LightGBM."
      ]
    },
    en: {
      title: "Electricity consumption forecasting",
      excerpt: "Is Prophet a good forecaster of electricity demand? A comparison with simple methods on 16 years of data.",
      meta: "Personal project · 2023, extended in 2026",
      situation: "Prophet is a forecasting tool known for being easy to use. On more than 16 years of hourly demand in the eastern US, it reached a 9.7% error. I wanted to find out whether that was good, where the error came from and how to reduce it.",
      results: [
        "<b>A flaw found.</b> With default settings, Prophet does no better than a table of averages (9.25%): it uses the same daily shape in winter and summer.",
        "<b>A simple fix.</b> A daily profile per season brings its error from 9.7% to 8.4% over 31 months of test data.",
        "<b>For the next day.</b> A linear regression that reads the previous days gets down to 3.6%, level with LightGBM."
      ]
    }
  },
  {
    id: "tpgpt",
    fit: "contain",
    banner: "images/projects/vue-tpgpt.webp",
    tech: ["Python", "PyTorch", "Hugging Face"],
    links: [{ href: "https://github.com/ugo-roccamatisi/mini-gpt-transformers", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-Mini-GPT.pdf", label_fr: "Rapport", label_en: "Report (in French)" }],
    gallery: [
      { src: "images/projects/tpgpt-ablations.webp", fr: "Ablations : courbes de validation et effet de chaque modification", en: "Ablations: validation curves and effect of each change" },
      { src: "images/projects/tpgpt-loss.webp", fr: "Entraînement du mini-GPT de référence sur Tiny Shakespeare", en: "Training the reference mini-GPT on Tiny Shakespeare" }
    ],
    fr: {
      title: "Transformers : un mini-GPT codé de A à Z",
      excerpt: "Attention causale, GPT au niveau caractère et ablations.",
      meta: "Centrale Lille · travaux pratiques",
      situation: "Travail pratique du cours de deep learning : comprendre un Transformer en le construisant pièce par pièce, puis préparer l'adaptation d'un modèle pré-entraîné, GPT-2.",
      task: "Implémenter un GPT causal au niveau caractère en PyTorch, l'entraîner sur Tiny Shakespeare, mesurer l'effet de chaque hyperparamètre et préparer le fine-tuning de GPT-2.",
      actions: [
        "Auto-attention causale construite d'abord tête par tête, puis en version multi-têtes vectorisée, avec un test de causalité sur les logits.",
        "GPT complet : embeddings de tokens et de positions, blocs Transformer pre-norm, génération autorégressive avec température.",
        "Ablations une modification à la fois (learning rate, profondeur, nombre de têtes, contexte, dropout), puis écriture du code de fine-tuning de GPT-2 avec Hugging Face."
      ],
      results: [
        "Attention naïve et vectorisée identiques à 10⁻⁷ près ; les tokens futurs n'ont aucun effet sur les logits passés.",
        "Perte de validation de 2,31 pour le modèle de référence après 300 itérations, 2,21 avec un contexte de 16.",
        "En 300 itérations, ce qui accélère l'apprentissage (learning rate, contexte court, pas de dropout) compte bien plus que la capacité du modèle.",
        "Fine-tuning de GPT-2 préparé mais pas encore exécuté : le code a été testé avec un petit modèle aléatoire."
      ]
    },
    en: {
      title: "Transformers: a mini-GPT from scratch",
      excerpt: "Causal attention, a character-level GPT and ablations.",
      meta: "Centrale Lille · coursework lab",
      situation: "A deep learning lab: understanding a Transformer by building it piece by piece, then preparing the adaptation of a pre-trained model, GPT-2.",
      task: "Implement a character-level causal GPT in PyTorch, train it on Tiny Shakespeare, measure the effect of each hyperparameter and set up GPT-2 fine-tuning.",
      actions: [
        "Causal self-attention built head by head first, then as a vectorised multi-head version, with a causality test on the logits.",
        "Full GPT: token and position embeddings, pre-norm Transformer blocks, autoregressive generation with temperature.",
        "Ablations one change at a time (learning rate, depth, number of heads, context, dropout), then writing the GPT-2 fine-tuning code with Hugging Face."
      ],
      results: [
        "Naive and vectorised attention agree to within 10⁻⁷; future tokens have no effect on past logits.",
        "Validation loss of 2.31 for the reference model after 300 iterations, 2.21 with a context of 16.",
        "Within 300 iterations, what speeds up learning (learning rate, short context, no dropout) matters far more than model capacity.",
        "GPT-2 fine-tuning prepared but not yet run: the code was tested with a small random model."
      ]
    }
  },
  {
    id: "tprnn",
    fit: "contain",
    banner: "images/projects/vue-tprnn.webp",
    article: "docs/article-Orly.pdf",
    tech: ["Python", "PyTorch", "NumPy"],
    links: [{ href: "https://github.com/ugo-roccamatisi/rnn-weather-forecasting", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/orly-echeances.webp", src_en: "images/projects/orly-echeances-en.webp", fr: "Erreur selon l'échéance : entraîné à un pas, le GRU finit au niveau de la climatologie", en: "Error against the horizon: trained one step ahead, the GRU ends up level with climatology" },
      { src: "images/projects/orly-amplitude.webp", src_en: "images/projects/orly-amplitude-en.webp", fr: "Le GRU à un pas exagère les écarts à la normale. Les corriger suffit à réduire l'erreur", en: "The one-step GRU exaggerates departures from normal. Correcting them is enough to reduce the error" },
      { src: "images/projects/orly-exemples.webp", src_en: "images/projects/orly-exemples-en.webp", fr: "Deux prévisions à 45 heures, en hiver et en été", en: "Two 45-hour forecasts, in winter and in summer" }
    ],
    fr: {
      title: "Réseaux récurrents pour la prévision météo",
      excerpt: "Prévoir la météo d'Orly à 45 heures : ce que gagne un GRU à apprendre sur ses propres prévisions.",
      meta: "Centrale Lille · travail pratique approfondi",
      situation: "Un réseau récurrent entraîné à prédire la mesure suivante peut prévoir plus loin en relisant ses propres prévisions, mais il se dégrade vite. Partant d'un travail pratique sur treize ans de mesures à Orly, j'ai voulu savoir ce qui corrige vraiment ce défaut, face à de bonnes références et avec cinq essais par réseau.",
      results: [
        "<b>Apprendre sur ses prévisions.</b> À 45 heures, l'erreur sur la température passe de 3,83 à 3,19 °C, soit 17 % de moins. Un entraînement plus long ne donne pas ce gain.",
        "<b>D'où vient le gain.</b> Entraîné à un pas, le GRU exagère les écarts à la normale. Corriger leur amplitude suffit à le ramener à 3,12 °C.",
        "<b>Face à une bonne référence.</b> Avec la date et l'heure, le GRU atteint 3,02 °C et une simple régression linéaire 3,16 °C."
      ]
    },
    en: {
      title: "Recurrent networks for weather forecasting",
      excerpt: "Forecasting the weather at Orly 45 hours ahead: what a GRU gains by learning from its own forecasts.",
      meta: "Centrale Lille · extended coursework lab",
      situation: "A recurrent network trained to predict the next measurement can look further ahead by reading its own forecasts, but it degrades quickly. Starting from a coursework lab on thirteen years of measurements at Orly, I wanted to find out what really fixes this, against good baselines and with five runs per network.",
      results: [
        "<b>Learning from its own forecasts.</b> At 45 hours, the temperature error drops from 3.83 to 3.19 °C, or 17% less. Longer training does not bring this gain.",
        "<b>Where the gain comes from.</b> Trained one step ahead, the GRU exaggerates departures from normal. Correcting their size is enough to bring it down to 3.12 °C.",
        "<b>Against a good baseline.</b> With date and hour as inputs, the GRU reaches 3.02 °C and a simple linear regression 3.16 °C."
      ]
    }
  },
  {
    id: "tpfno",
    fit: "contain",
    banner: "images/projects/vue-tpfno.webp",
    article: "docs/article-FNO.pdf",
    tech: ["Python", "PyTorch", "NeuralOperator"],
    links: [{ href: "https://github.com/ugo-roccamatisi/fourier-neural-operator-darcy", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/fno-cartes.webp", src_en: "images/projects/fno-cartes-en.webp", fr: "Un cas de test sur la grille fine : le U-Net se trompe d'amplitude, sauf si on le fait passer par la grille d'entraînement", en: "One test case on the fine grid: the U-Net gets the amplitude wrong, unless it goes through the training grid" },
      { src: "images/projects/fno-erreurs.webp", src_en: "images/projects/fno-erreurs-en.webp", fr: "Erreur de chaque entraînement : une simple interpolation remet les trois réseaux au même niveau", en: "Error of every training run: simple interpolation brings the three networks back to the same level" },
      { src: "images/projects/fno-modes.webp", src_en: "images/projects/fno-modes-en.webp", fr: "Avec trop de modes de Fourier, l'erreur augmente sur la grille fine sans que la grille d'entraînement le montre", en: "With too many Fourier modes, the error grows on the fine grid while the training grid shows nothing" }
    ],
    fr: {
      title: "Fourier Neural Operator sur l'écoulement de Darcy",
      excerpt: "Un FNO change-t-il vraiment de résolution ? Comparaison avec des U-Net et une simple interpolation.",
      meta: "Centrale Lille · travail pratique approfondi",
      situation: "Un opérateur neuronal de Fourier (FNO) apprend à résoudre une équation d'écoulement sur une grille grossière, puis s'utilise sur une grille plus fine sans réentraînement. Partant d'un travail pratique, j'ai voulu mesurer ce que cela apporte vraiment, face à des U-Net bien réglés et à une simple interpolation.",
      results: [
        "<b>Sur la grille d'entraînement.</b> L'écart est faible : 7,9 % d'erreur pour le FNO, 9,9 % pour un U-Net deux fois plus petit.",
        "<b>Sur une grille plus fine.</b> Le FNO tient (10,9 %) là où les U-Net échouent, mais interpoler le résultat de la grille grossière fait encore mieux pour la pression (8,2 %).",
        "<b>Son vrai point fort.</b> Le FNO utilisé directement est meilleur sur le flux : 29,4 % d'erreur contre 33,8 % après interpolation."
      ]
    },
    en: {
      title: "Fourier Neural Operator on Darcy flow",
      excerpt: "Does an FNO really change resolution? A comparison with U-Nets and simple interpolation.",
      meta: "Centrale Lille · extended coursework lab",
      situation: "A Fourier neural operator (FNO) learns to solve a flow equation on a coarse grid, then runs on a finer grid without retraining. Starting from a coursework lab, I wanted to measure what this really brings, against well-tuned U-Nets and simple interpolation.",
      results: [
        "<b>On the training grid.</b> The gap is small: 7.9% error for the FNO, 9.9% for a U-Net half its size.",
        "<b>On a finer grid.</b> The FNO holds (10.9%) where the U-Nets fail, but interpolating the coarse-grid result does even better on the pressure (8.2%).",
        "<b>Where it really helps.</b> Used directly, the FNO is better on the flux: 29.4% error against 33.8% after interpolation."
      ]
    }
  },
  {
    id: "tpdec",
    banner: "images/projects/vue-tpdec.webp",
    tech: ["Python", "scikit-learn", "NumPy", "Matplotlib"],
    links: [{ href: "https://github.com/ugo-roccamatisi/decision-and-machine-learning", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-Machine-Learning.pdf", label_fr: "Rapport", label_en: "Report (in French)" }],
    gallery: [
      { src: "images/projects/tp-decision.webp", fr: "Visages propres obtenus par ACP", en: "Eigenfaces obtained with PCA" },
      { src: "images/projects/tpdec-ridge.webp", fr: "Chemin de régularisation ridge : coefficients en fonction de α", en: "Ridge regularisation path: coefficients as a function of α" },
      { src: "images/projects/tpdec-confusion.webp", fr: "Matrice de confusion de la régression logistique sur les chiffres 3 et 5", en: "Logistic regression confusion matrix on digits 3 and 5" },
      { src: "images/projects/tpdec-regions.webp", fr: "Arbre de décision et régions de décision sur les pétales (Iris)", en: "Decision tree and decision regions on petal features (Iris)" },
      { src: "images/projects/tpdec-reconstruction.webp", fr: "Visage original et reconstruction par ACP avec 300 composantes", en: "Original face and PCA reconstruction with 300 components" }
    ],
    fr: {
      title: "Décision et apprentissage",
      excerpt: "Quatre TP de machine learning : régression régularisée, classification, arbres et forêts, ACP.",
      meta: "Centrale Lille · travaux pratiques",
      situation: "Module de machine learning organisé en quatre travaux pratiques, qui parcourent les grandes familles de méthodes supervisées et non supervisées sur des jeux de données classiques : cancer de la prostate, chiffres manuscrits, Iris et visages Olivetti.",
      task: "Compléter les quatre notebooks, justifier chaque choix de modèle et d'hyperparamètre, et livrer des notebooks exécutés et commentés de bout en bout.",
      actions: [
        "Régression linéaire et ridge, avec vérification de la solution fermée, choix de la régularisation par validation croisée et chemin Lasso en bonus.",
        "Classification des chiffres 3 et 5 par régression logistique (précision, rappel et F1 selon le seuil), puis comparaison avec les k plus proches voisins.",
        "Arbres de décision et régions de décision sur Iris, forêt aléatoire avec erreur out-of-bag, puis ACP des visages Olivetti : variance expliquée, classification et reconstruction."
      ],
      results: [
        "Chiffres 3 et 5 : 93,8 % de bonnes classifications en régression logistique et 97 % avec les k plus proches voisins (k = 11).",
        "Ridge : régularisation α ≈ 1,09 retenue par validation croisée, MSE de test de 0,52 contre 0,54 sans régularisation.",
        "ACP : 123 composantes pour 95 % de la variance ; avec 50 composantes, la classification reste à 96,3 % (97,5 % sur les pixels bruts) pour un apprentissage environ trois fois plus rapide.",
        "Quatre notebooks exécutés, avec leurs résultats et figures sauvegardés."
      ]
    },
    en: {
      title: "Decision and learning",
      excerpt: "Four machine learning labs: regularised regression, classification, trees and forests, PCA.",
      meta: "Centrale Lille · coursework labs",
      situation: "A machine learning module organised as four labs covering the main families of supervised and unsupervised methods on classic datasets: prostate cancer, handwritten digits, Iris and Olivetti faces.",
      task: "Complete the four notebooks, justify every model and hyperparameter choice, and deliver notebooks executed and commented end to end.",
      actions: [
        "Linear and ridge regression, with a check of the closed-form solution, cross-validated regularisation and a Lasso path as a bonus.",
        "Classification of digits 3 and 5 with logistic regression (precision, recall and F1 as a function of the threshold), compared with k-nearest neighbours.",
        "Decision trees and decision regions on Iris, random forest with out-of-bag error, then PCA on Olivetti faces: explained variance, classification and reconstruction."
      ],
      results: [
        "Digits 3 and 5: 93.8% correctly classified with logistic regression and 97% with k-nearest neighbours (k = 11).",
        "Ridge: α ≈ 1.09 selected by cross-validation, test MSE of 0.52 versus 0.54 without regularisation.",
        "PCA: 123 components for 95% of the variance; with 50 components, classification stays at 96.3% (97.5% on raw pixels) with training about three times faster.",
        "Four executed notebooks, with their results and figures saved."
      ]
    }
  },
  {
    id: "tpest",
    banner: "images/projects/vue-tpest.webp",
    tech: ["Python", "NumPy", "SciPy", "scikit-learn"],
    links: [{ href: "https://github.com/ugo-roccamatisi/statistical-estimation", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-Estimation-Statistique.pdf", label_fr: "Rapport", label_en: "Report (in French)" }],
    gallery: [
      { src: "images/projects/tp-estimation.webp", fr: "Densité estimée par noyaux gaussiens (KDE 2D)", en: "Density estimated with Gaussian kernels (2D KDE)" },
      { src: "images/projects/tpest-em.webp", fr: "Algorithme EM : convergence de la log-vraisemblance et composantes du mélange", en: "EM algorithm: log-likelihood convergence and mixture components" },
      { src: "images/projects/tpest-bic.webp", fr: "Critère BIC selon le nombre de composantes K", en: "BIC as a function of the number of components K" },
      { src: "images/projects/tpest-noyaux.webp", fr: "Même largeur de bande, six noyaux différents", en: "Same bandwidth, six different kernels" },
      { src: "images/projects/tpest-chiffres.webp", fr: "Images de chiffres générées par estimation par noyaux en dimension 64", en: "Digit images generated by kernel density estimation in 64 dimensions" }
    ],
    fr: {
      title: "Introduction à l'estimation statistique",
      excerpt: "Algorithme EM, mélanges gaussiens et estimation de densité par noyaux.",
      meta: "Travail personnel · cours de Centrale Lille",
      situation: "Deux travaux pratiques d'estimation de densité, principalement sur les données du geyser Old Faithful : modéliser une distribution inconnue, d'abord de façon paramétrique avec un mélange gaussien, puis de façon non paramétrique.",
      task: "Implémenter les algorithmes, analyser l'influence de leurs réglages et livrer deux notebooks exécutés et commentés.",
      actions: [
        "Algorithme EM pour un mélange gaussien en 2D : initialisations multiples, suivi de la log-vraisemblance et choix du nombre de composantes par le critère BIC.",
        "Histogrammes et estimation par noyaux en 1D : influence de la largeur de bande et comparaison de six noyaux (gaussien, Epanechnikov, triangulaire, cosinus…).",
        "Estimation par noyaux en 2D, puis en dimension 64 utilisée comme modèle génératif pour produire de nouvelles images de chiffres manuscrits."
      ],
      results: [
        "EM : log-vraisemblance portée de −745,8 à −385,5 ; le critère BIC retient deux composantes.",
        "Dix initialisations comparées pour K = 3 : les optima locaux atteints vont de −381,8 à −374,4.",
        "Densités vérifiées numériquement, avec une intégrale de 0,9997 pour l'estimateur 1D.",
        "Une coquille de l'énoncé relevée et corrigée : le signe de l'exposant dans la densité de la loi normale."
      ]
    },
    en: {
      title: "Introduction to statistical estimation",
      excerpt: "EM algorithm, Gaussian mixtures and kernel density estimation.",
      meta: "Self-study · Centrale Lille course material",
      situation: "Two density estimation labs, mainly on the Old Faithful geyser data: modelling an unknown distribution, first parametrically with a Gaussian mixture, then non-parametrically.",
      task: "Implement the algorithms, analyse how their settings affect the results and deliver two executed, commented notebooks.",
      actions: [
        "EM algorithm for a 2D Gaussian mixture: multiple initialisations, log-likelihood monitoring and selection of the number of components with BIC.",
        "Histograms and 1D kernel density estimation: bandwidth effect and comparison of six kernels (Gaussian, Epanechnikov, triangular, cosine…).",
        "2D kernel density estimation, then a 64-dimensional estimator used as a generative model to produce new handwritten digit images."
      ],
      results: [
        "EM: log-likelihood raised from −745.8 to −385.5; BIC selects two components.",
        "Ten initialisations compared for K = 3: local optima range from −381.8 to −374.4.",
        "Densities checked numerically, with an integral of 0.9997 for the 1D estimator.",
        "A typo in the lab statement identified and fixed: the sign of the exponent in the normal density."
      ]
    }
  },
  {
    id: "tpestav",
    fit: "contain",
    banner: "images/projects/tp-estimation-avancee.webp",
    tech: ["Python", "NumPy", "SciPy", "scikit-learn"],
    links: [{ href: "https://github.com/ugo-roccamatisi/advanced-statistical-estimation", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-Statistique-Bayesienne.pdf", label_fr: "Rapport", label_en: "Report (in French)" }],
    gallery: [
      { src: "images/projects/tpestav-importance.webp", fr: "Monte Carlo standard et échantillonnage d'importance pour une probabilité rare", en: "Standard Monte Carlo and importance sampling for a rare-event probability" },
      { src: "images/projects/tpestav-mh.webp", fr: "Metropolis-Hastings : traces et histogrammes pour trois échelles de proposition", en: "Metropolis-Hastings: traces and histograms for three proposal scales" },
      { src: "images/projects/tpestav-gibbs.webp", fr: "Bayesian LASSO : lois a posteriori des coefficients et intervalles crédibles à 95 %", en: "Bayesian LASSO: coefficient posteriors and 95% credible intervals" },
      { src: "images/projects/tpestav-lda.webp", fr: "LDA : part du thème dominant et nombre de thèmes par document", en: "LDA: dominant topic share and number of topics per document" }
    ],
    fr: {
      title: "Estimation statistique avancée",
      excerpt: "Monte Carlo, MCMC, échantillonnage de Gibbs et inférence variationnelle.",
      meta: "Travail personnel · cours de Centrale Lille",
      situation: "Quatre travaux pratiques de statistique computationnelle et bayésienne : simuler des lois, estimer par Monte Carlo, puis approcher des lois a posteriori qui n'ont pas de forme explicite.",
      task: "Implémenter chaque méthode en NumPy, vérifier les résultats par rapport à la théorie et interpréter les diagnostics de convergence.",
      actions: [
        "Génération de variables aléatoires : transformée inverse, Box-Muller, acceptation-rejet et son effondrement en grande dimension, estimation de π et échantillonnage d'importance.",
        "Régression logistique bayésienne par Metropolis-Hastings, puis Bayesian LASSO par échantillonnage de Gibbs (Park et Casella), avec intervalles crédibles et loi prédictive.",
        "Modèle LDA et inférence variationnelle sur les 11 314 documents du corpus 20 Newsgroups, avec huit thèmes."
      ],
      results: [
        "Échantillonnage d'importance : variance divisée par environ 139 pour estimer une probabilité de l'ordre de 1,3 × 10⁻³.",
        "Acceptation-rejet : taux d'acceptation de 82 % en dimension 1, 13,5 % en dimension 10 et 2 × 10⁻⁹ en dimension 100.",
        "Metropolis-Hastings : 74 % d'acceptation et intervalle crédible à 95 % de [−3,60 ; −1,26] pour le paramètre de la régression.",
        "LDA : pour 65,5 % des documents, un seul thème représente plus de la moitié du contenu."
      ]
    },
    en: {
      title: "Advanced statistical estimation",
      excerpt: "Monte Carlo, MCMC, Gibbs sampling and variational inference.",
      meta: "Self-study · Centrale Lille course material",
      situation: "Four labs in computational and Bayesian statistics: simulating distributions, Monte Carlo estimation, then approximating posterior distributions that have no closed form.",
      task: "Implement each method in NumPy, check the results against theory and interpret convergence diagnostics.",
      actions: [
        "Random variable generation: inverse transform, Box-Muller, rejection sampling and its collapse in high dimension, Monte Carlo estimation of π and importance sampling.",
        "Bayesian logistic regression with Metropolis-Hastings, then Bayesian LASSO with Gibbs sampling (Park and Casella), with credible intervals and the predictive distribution.",
        "LDA model and variational inference on the 11,314 documents of the 20 Newsgroups corpus, with eight topics."
      ],
      results: [
        "Importance sampling: variance divided by about 139 when estimating a probability of about 1.3 × 10⁻³.",
        "Rejection sampling: acceptance rate of 82% in dimension 1, 13.5% in dimension 10 and 2 × 10⁻⁹ in dimension 100.",
        "Metropolis-Hastings: 74% acceptance and a 95% credible interval of [−3.60, −1.26] for the regression parameter.",
        "LDA: for 65.5% of documents, a single topic accounts for more than half of the content."
      ]
    }
  },
  {
    id: "tpopt",
    banner: "images/projects/vue-tpopt.webp",
    tech: ["Python", "NumPy", "Matplotlib"],
    links: [{ href: "https://github.com/ugo-roccamatisi/numerical-optimization", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-Optimisation.pdf", label_fr: "Rapport", label_en: "Report (in French)" }],
    gallery: [
      { src: "images/projects/tp-optimisation.webp", fr: "Trajet de la descente de gradient sur les lignes de niveau (C = 4)", en: "Gradient descent path over the level lines (C = 4)" },
      { src: "images/projects/tpopt-conditionnement.webp", fr: "Gradient à pas optimal : zigzag quand le conditionnement augmente (C = 8)", en: "Optimal-step gradient descent: zigzagging as conditioning worsens (C = 8)" },
      { src: "images/projects/tpopt-newton.webp", fr: "Itérés de la méthode de Newton vers le minimum (1, 1)", en: "Newton iterates converging to the minimum (1, 1)" },
      { src: "images/projects/tpopt-contraintes.webp", fr: "Ensemble admissible et lignes de niveau du problème sous contraintes", en: "Feasible set and level lines of the constrained problem" },
      { src: "images/projects/tpopt-anneau.webp", fr: "Classification en anneau utilisée pour l'entraînement stochastique avec pénalité L1", en: "Ring classification used for stochastic training with an L1 penalty" }
    ],
    fr: {
      title: "Optimisation continue",
      excerpt: "Gradient, Newton et BFGS, contraintes (KKT, points intérieurs, Uzawa) et ISTA.",
      meta: "Centrale Lille · travaux pratiques",
      situation: "Quatre travaux pratiques d'optimisation numérique, de la descente de gradient sur une fonction quadratique jusqu'à l'entraînement parcimonieux d'un petit réseau de neurones.",
      task: "Compléter les notebooks, dont les trois premiers étaient partiellement corrigés, réparer ce qui empêchait leur exécution et analyser la convergence de chaque méthode.",
      actions: [
        "Descente de gradient à pas optimal et effet du conditionnement, puis recherche linéaire d'Armijo sur des fonctions à deux et trois variables.",
        "Méthode de Newton et approximation BFGS de l'inverse du Hessien ; problème sous contraintes traité par les conditions KKT, la méthode des points intérieurs et l'algorithme d'Uzawa.",
        "Régularisation L1 par ISTA, puis version stochastique pour entraîner un réseau NumPy 2-8-8-8-1 sur une classification en anneau."
      ],
      results: [
        "BFGS : convergence en 55 itérations vers le minimum (1, 1), à 1,2 × 10⁻¹⁰ près.",
        "Uzawa : minimiseur et multiplicateurs de Lagrange retrouvés, avec un écart à l'optimum de 9 × 10⁻¹⁶.",
        "ISTA : 38 coefficients sur 100 annulés pour λ = 2, et tous pour λ = 5.",
        "Une valeur propre erronée de l'énoncé corrigée ; la bibliothèque manquante du TP4 remplacée par une expérience autonome, documentée comme telle."
      ]
    },
    en: {
      title: "Continuous optimisation",
      excerpt: "Gradient, Newton and BFGS, constraints (KKT, interior points, Uzawa) and ISTA.",
      meta: "Centrale Lille · coursework labs",
      situation: "Four numerical optimisation labs, from gradient descent on a quadratic function to sparse training of a small neural network.",
      task: "Complete the notebooks, the first three of which were partially solved, fix what prevented them from running and analyse the convergence of each method.",
      actions: [
        "Optimal-step gradient descent and the effect of conditioning, then Armijo line search on functions of two and three variables.",
        "Newton's method and the BFGS inverse-Hessian approximation; a constrained problem solved with KKT conditions, the interior-point method and the Uzawa algorithm.",
        "L1 regularisation with ISTA, then a stochastic version to train a 2-8-8-8-1 NumPy network on a ring classification task."
      ],
      results: [
        "BFGS: convergence in 55 iterations to the minimum (1, 1), within 1.2 × 10⁻¹⁰.",
        "Uzawa: minimiser and Lagrange multipliers recovered, with a gap to the optimum of 9 × 10⁻¹⁶.",
        "ISTA: 38 of 100 coefficients set to zero for λ = 2, and all of them for λ = 5.",
        "An incorrect eigenvalue in the lab statement fixed; the missing library in lab 4 replaced by a standalone experiment, documented as such."
      ]
    }
  }

];
