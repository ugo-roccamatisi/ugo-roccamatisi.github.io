// Données des projets, au format STAR (Situation, Tâche, Actions, Résultats).
// Pour ajouter un projet : copier un bloc, remplir, déposer les images dans images/.
// banner : image de la carte ; gallery : aperçus affichés dans la fenêtre de détail.
window.PROJECTS = [
  {
    id: "btem",
    banner: "images/projects/scene-btem.webp",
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
    banner: "images/projects/scene-pinn.webp",
    tech: ["Python", "PyTorch", "PINN", "L-BFGS"],
    links: [{ href: "https://github.com/ugo-roccamatisi/pinn-brake-stack", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/rapport-PINN.pdf", label_fr: "Rapport", label_en: "Report" }],
    gallery: [
      { src: "images/projects/btem-stack.webp", fr: "Géométrie 1D : 5 stators et 4 rotors, interfaces de friction et convection", en: "1D geometry: 5 stators and 4 rotors, friction interfaces and convection" },
      { src: "images/projects/btem-2d.webp", fr: "Champ de température T(z, r), solveur axisymétrique de validation", en: "Temperature field T(z, r), axisymmetric validation solver" },
      { src: "images/projects/btem-pinn-archi.webp", fr: "Architecture du PINN : ansatz analytique + réseau, pertes auto-équilibrées", en: "PINN architecture: analytic ansatz + network, self-balanced losses" },
      { src: "images/projects/btem-day.webp", fr: "Journée de rotations enchaînées : limite décollage 150 °C et cycle limite", en: "A day of chained rotations: 150 °C takeoff limit and limit cycle" },
      { src: "images/projects/btem-inverse.webp", fr: "Problème inverse : énergie identifiée à 2 % près depuis un capteur bruité", en: "Inverse problem: energy identified within 2% from a noisy sensor" }
    ],
    fr: {
      title: "PINN pour la thermique d'une pile de freins",
      excerpt: "Du problème direct au problème inverse, avec une vérité terrain numérique entièrement maîtrisée.",
      meta: "Projet personnel de recherche · été 2026",
      situation: "Projet personnel mené en marge du mémoire : que peut réellement apporter un PINN (réseau de neurones informé par la physique) à la thermique d'une pile de freins d'A320, et où sont ses limites ? Les données sont entièrement synthétiques, donc publiables.",
      task: "Construire la réponse de bout en bout, du problème direct au problème inverse, en documentant honnêtement chaque échec.",
      actions: [
        "<b>Vérité terrain.</b> Simulation par volumes finis (1D axial, 9 disques), validée par un solveur axisymétrique 2D.",
        "<b>PINN à ansatz analytique.</b> La fonction de Green, la méthode des images et une série de cosinus portent la partie connue de la solution : le réseau n'apprend que ce qui échappe au calcul, la physique non linéaire et les paramètres inconnus.",
        "<b>Difficulté croissante.</b> Fenêtre longue, physique non linéaire, version paramétrique, journée complète de rotations, puis problème inverse avec étude d'identifiabilité."
      ],
      results: [
        "<b>Modèle direct.</b> Erreur de ±2 K ; la version non linéaire capte une baisse du pic de 49 K que le modèle linéaire ne voit pas.",
        "<b>Modèle paramétrique.</b> Un seul réseau reste à ±15 K sur 2 h pour des scénarios jamais vus, et s'enchaîne sur une journée complète (limite de 150 °C au décollage, cycle limite).",
        "<b>Problème inverse.</b> Énergie de freinage retrouvée à 2 % près avec 5 minutes de mesures bruitées ; la répartition de la convection s'avère impossible à identifier depuis un capteur central."
      ]
    },
    en: {
      title: "PINNs for brake stack thermal modelling",
      excerpt: "From the direct to the inverse problem, using fully controlled numerical ground truth.",
      meta: "Personal research project · summer 2026",
      situation: "Personal project alongside the thesis: what can a PINN (physics-informed neural network) really bring to the thermal modelling of an A320 brake stack, and where are its limits? The data are fully synthetic, hence publishable.",
      task: "Build the answer end to end, from the direct to the inverse problem, honestly documenting every failure.",
      actions: [
        "<b>Ground truth.</b> Finite-volume simulation (1D axial, 9 discs), validated by a 2D axisymmetric solver.",
        "<b>PINN with an analytic ansatz.</b> A Green function, the method of images and a cosine series carry the known part of the solution: the network only learns what analysis cannot reach, the nonlinear physics and the unknown parameters.",
        "<b>Step-by-step extensions.</b> Long window, nonlinear physics, parametric version, full day of rotations, then the inverse problem with an identifiability study."
      ],
      results: [
        "<b>Direct model.</b> Within ±2 K; the nonlinear version captures a 49 K peak reduction that the linear model misses.",
        "<b>Parametric model.</b> A single network stays within ±15 K over 2 h on unseen scenarios and chains into a full day (150 °C takeoff limit, limit cycle).",
        "<b>Inverse problem.</b> Braking energy recovered within 2% from 5 minutes of noisy data; the convective split turns out to be unidentifiable from a central sensor."
      ]
    }
  },
  {
    id: "bwb",
    banner: "images/projects/scene-bwb.webp",
    tech: ["SolidWorks", "3DEXPERIENCE", "Star-CCM+", "OpenVSP", "EASA CS-25"],
    links: [{ href: "https://github.com/ugo-roccamatisi/bwb-hydrogen-aircraft", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }, { href: "docs/memoire-BWB.pdf", label_fr: "Mémoire de projet", label_en: "Project report" }],
    gallery: [
      { src: "images/projects/bwb-1.webp", fr: "Vue d'ensemble de l'avion aile volante à hydrogène", en: "Overview of the hydrogen flying-wing aircraft" },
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
        "<b>Rapport.</b> Mémoire de projet consultable ci-dessous."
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
        "<b>Report.</b> Project report available below."
      ]
    }
  },
  {
    id: "saab",
    banner: "images/projects/scene-saab.webp",
    tech: ["Python", "SciPy", "Welch", "ruptures"],
    links: [
      { href: "https://github.com/ugo-roccamatisi/saab-landing-analysis", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }
    ],
    gallery: [
      { src: "images/projects/saab-plane.webp", fr: "Le Saab 340 de Cranfield utilisé pour les essais en vol", en: "Cranfield's Saab 340 used for the flight tests" },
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
        "Caractérisation spectrale (méthode de Welch, résolution Δf ≈ 0,38 Hz) : densités spectrales de puissance (PSD), cohérence inter-capteurs, spectrogrammes et niveaux vibratoires RMS (valeur efficace) par bandes, révélant une amplification locale du capteur galley (jusqu'à 14 fois la puissance du capteur de référence en hautes fréquences).",
        "Détection de rupture à noyau RBF (fonction de base radiale, bibliothèque ruptures) sur quatre canaux standardisés : altitude radio, sa dérivée, accélérations normale et longitudinale, sur une fenêtre de ±60 s.",
        "Analyse de sensibilité (sous-ensembles de canaux, balayage du paramètre du noyau) et réconciliation des deux estimations."
      ],
      results: [
        "Toucher daté à ±0,02 s de résolution, cohérent avec l'altitude radio à 0 ft, corrigeant d'environ 5 s l'estimation naïve par pic d'amplitude.",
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
        "Spectral characterisation (Welch's method, Δf ≈ 0.38 Hz resolution): power spectral densities (PSD), inter-sensor coherence, spectrograms and band-limited RMS (root mean square) vibration levels, revealing local amplification at the galley sensor (up to 14 times the reference sensor's power at high frequencies).",
        "RBF (radial basis function) kernel change-point detection (ruptures library) on four standardised channels: radio altitude, its derivative, normal and longitudinal accelerations, within a ±60 s window.",
        "Sensitivity analysis (channel subsets, kernel parameter sweep) and reconciliation of the two estimates."
      ],
      results: [
        "Touchdown timestamped at ±0.02 s resolution, consistent with radio altitude at 0 ft, correcting the naive amplitude-peak estimate by about 5 s.",
        "Sensor reliability quantified band by band, with a fully reproducible methodology (parameter tables in the notebooks)."
      ]
    }
  },
  {
    id: "chu",
    banner: "images/projects/scene-chu.webp",
    tech: ["Mistral 7B", "llama.cpp", "XGBoost", "TensorFlow", "scikit-learn", "MIMIC-IV"],
    links: [
      { href: "https://github.com/ugo-roccamatisi/fpdm-hospital-ai", label_fr: "Dépôt GitHub", label_en: "GitHub repo" },
      { href: "https://hal.science/hal-05289706", label_fr: "Article (HAL)", label_en: "Paper (HAL)" },
      { href: "docs/rapport-utilisateur.pdf", label_fr: "Rapport utilisateur", label_en: "User report" },
      { href: "docs/rapport-technique.pdf", label_fr: "Rapport technique", label_en: "Technical report" }
    ],
    gallery: [
      { src: "images/projects/chu-banner.webp", fr: "Vue d'ensemble du projet avec le CHU de Lille", en: "Project overview with CHU de Lille" },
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
        "<b>Prédiction de la durée de séjour.</b> Classifieur XGBoost (avec réduction par ACP) en 7 catégories, entraîné sur 300 000 patients de la base MIMIC-IV et comparé à un réseau récurrent (TensorFlow).",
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
        "<b>Length-of-stay prediction.</b> XGBoost classifier (with PCA reduction) over 7 categories, trained on 300,000 patients from the MIMIC-IV database and benchmarked against a recurrent network (TensorFlow).",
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
    banner: "images/projects/scene-rsp.webp",
    tech: ["Python", "SciPy", "PyWavelets", "Jupyter", "NumPy"],
    links: [{ href: "https://github.com/ugo-roccamatisi/signal-representations-and-inverse-problems", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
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
    banner: "images/projects/scene-vrp.webp",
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
    id: "prophet",
    banner: "images/projects/scene-prophet.webp",
    tech: ["Python", "Prophet", "pandas"],
    links: [{ href: "https://github.com/ugo-roccamatisi/energy-forecasting-prophet", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/pjm-map.webp", fr: "Le réseau PJM Interconnection, dans l'Est des États-Unis", en: "The PJM Interconnection grid in the eastern US" },
      { src: "images/projects/prophet-forecast.webp", fr: "Mars 2017 : prédiction vs réalité", en: "March 2017: forecast vs reality" },
      { src: "images/projects/prophet-histo.webp", fr: "20 ans de données et zone de prévision", en: "20 years of data and the forecast zone" },
      { src: "images/projects/prophet-saison.webp", fr: "Composantes apprises : tendance et saisonnalités", en: "Learned components: trend and seasonalities" }
    ],
    fr: {
      title: "Prévision de consommation électrique",
      excerpt: "Prophet sur 20 ans de données horaires du réseau PJM : MAPE < 10 %.",
      meta: "Projet personnel · 2023",
      situation: "Projet personnel : 20 ans de consommation électrique horaire du réseau PJM Interconnection (Est des États-Unis, 25 000 à 60 000 MW), aux saisonnalités journalière, hebdomadaire et annuelle imbriquées.",
      task: "Construire une prévision robuste à ces saisonnalités multiples et aux effets calendaires, et l'évaluer rigoureusement.",
      actions: [
        "<b>Exploration.</b> Analyse exploratoire et décomposition de la série en tendance, saisonnalités et résidus.",
        "<b>Modèle.</b> Entraînement d'un modèle Prophet, évalué sur une année complète de test (RMSE, MAE, MAPE).",
        "<b>Jours fériés.</b> Comparaison contrôlée avec et sans les jours fériés américains."
      ],
      results: [
        "<b>Précision.</b> MAPE (erreur moyenne absolue en pourcentage) de 9,7 % sur l'année de test, sous la barre des 10 %, soit une RMSE d'environ 4 100 MW pour une consommation moyenne de 31 000 MW.",
        "<b>Jours fériés.</b> Gain marginal, mesuré et documenté, avec des pistes d'amélioration (météo comme variable explicative, gradient boosting)."
      ]
    },
    en: {
      title: "Electricity consumption forecasting",
      excerpt: "Prophet on 20 years of hourly PJM grid data: MAPE < 10%.",
      meta: "Personal project · 2023",
      situation: "Personal project: 20 years of hourly electricity consumption from the PJM Interconnection grid (eastern US, 25,000 to 60,000 MW), with nested daily, weekly and annual seasonalities.",
      task: "Build a forecast robust to these multiple seasonalities and calendar effects, and evaluate it rigorously.",
      actions: [
        "<b>Exploration.</b> Exploratory analysis and decomposition into trend, seasonalities and residuals.",
        "<b>Model.</b> A Prophet model trained and evaluated on a full test year (RMSE, MAE, MAPE).",
        "<b>Holidays.</b> Controlled comparison with and without US public holidays."
      ],
      results: [
        "<b>Accuracy.</b> MAPE (mean absolute percentage error) of 9.7% on the test year, below the 10% mark, i.e. an RMSE of about 4,100 MW for an average consumption of 31,000 MW.",
        "<b>Holidays.</b> Marginal gain, measured and documented, with ideas for improvement (weather as an external regressor, gradient boosting)."
      ]
    }
  },
  {
    id: "tpgpt",
    banner: "images/projects/scene-tpgpt.webp",
    tech: ["Python", "PyTorch", "Hugging Face"],
    links: [{ href: "https://github.com/ugo-roccamatisi/mini-gpt-transformers", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/tp-gpt.webp", fr: "Vue d'ensemble du mini-GPT", en: "Mini-GPT overview" },
      { src: "images/projects/tpgpt-ablations.webp", fr: "Ablations : courbes de validation et effet de chaque modification", en: "Ablations: validation curves and effect of each change" },
      { src: "images/projects/tpgpt-loss.webp", fr: "Entraînement du mini-GPT de référence sur Tiny Shakespeare", en: "Training the reference mini-GPT on Tiny Shakespeare" }
    ],
    fr: {
      title: "Transformers : un mini-GPT codé de A à Z",
      excerpt: "Attention causale, GPT au niveau caractère, ablations et fine-tuning de GPT-2.",
      meta: "Centrale Lille · travaux pratiques",
      situation: "Travail pratique du cours de deep learning : comprendre un Transformer en le construisant pièce par pièce, puis comparer un modèle entraîné from scratch à un modèle pré-entraîné adapté.",
      task: "Implémenter un GPT causal au niveau caractère en PyTorch, l'entraîner sur Tiny Shakespeare, mesurer l'effet de chaque hyperparamètre et préparer le fine-tuning de GPT-2.",
      actions: [
        "Auto-attention causale construite d'abord tête par tête, puis en version multi-têtes vectorisée, avec un test de causalité sur les logits.",
        "GPT complet : embeddings de tokens et de positions, blocs Transformer pre-norm, génération autorégressive avec température.",
        "Ablations une modification à la fois (learning rate, profondeur, nombre de têtes, contexte, dropout), puis fine-tuning de GPT-2 avec Hugging Face et comparaison en bits par caractère."
      ],
      results: [
        "Attention naïve et vectorisée identiques à 10⁻⁷ près ; les tokens futurs n'ont aucun effet sur les logits passés.",
        "Perte de validation de 2,31 pour le modèle de référence après 300 itérations, 2,21 avec un contexte de 16.",
        "En 300 itérations, ce qui accélère l'apprentissage (learning rate, contexte court, pas de dropout) compte bien plus que la capacité du modèle.",
        "Chaîne de fine-tuning de GPT-2 validée de bout en bout."
      ]
    },
    en: {
      title: "Transformers: a mini-GPT from scratch",
      excerpt: "Causal attention, a character-level GPT, ablations and GPT-2 fine-tuning.",
      meta: "Centrale Lille · coursework lab",
      situation: "A deep learning lab: understanding a Transformer by building it piece by piece, then comparing a model trained from scratch with an adapted pre-trained model.",
      task: "Implement a character-level causal GPT in PyTorch, train it on Tiny Shakespeare, measure the effect of each hyperparameter and set up GPT-2 fine-tuning.",
      actions: [
        "Causal self-attention built head by head first, then as a vectorised multi-head version, with a causality test on the logits.",
        "Full GPT: token and position embeddings, pre-norm Transformer blocks, autoregressive generation with temperature.",
        "Ablations one change at a time (learning rate, depth, number of heads, context, dropout), then GPT-2 fine-tuning with Hugging Face, compared in bits per character."
      ],
      results: [
        "Naive and vectorised attention agree to within 10⁻⁷; future tokens have no effect on past logits.",
        "Validation loss of 2.31 for the reference model after 300 iterations, 2.21 with a context of 16.",
        "Within 300 iterations, what speeds up learning (learning rate, short context, no dropout) matters far more than model capacity.",
        "GPT-2 fine-tuning pipeline validated end to end."
      ]
    }
  },
  {
    id: "tprnn",
    banner: "images/projects/scene-tprnn.webp",
    tech: ["Python", "PyTorch", "NumPy"],
    links: [{ href: "https://github.com/ugo-roccamatisi/rnn-weather-forecasting", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/tp-rnn.webp", fr: "Vue d'ensemble de la prévision par réseaux récurrents", en: "Recurrent network forecasting overview" },
      { src: "images/projects/tprnn-zoom.webp", fr: "Prévision de la température à 3 h sur six jours du jeu de test", en: "3-hour temperature forecast over six days of the test set" },
      { src: "images/projects/tprnn-training.webp", fr: "Courbes d'apprentissage du GRU face à la persistance", en: "GRU learning curves against persistence" },
      { src: "images/projects/tprnn-horizon.webp", fr: "Prévision libre : teacher forcing contre scheduled sampling selon l'horizon", en: "Free-running forecast: teacher forcing vs scheduled sampling by horizon" }
    ],
    fr: {
      title: "Réseaux récurrents pour la prévision météo",
      excerpt: "RNN, GRU et LSTM sur les mesures de la station d'Orly, jusqu'au scheduled sampling.",
      meta: "Centrale Lille · travaux pratiques",
      situation: "Travail pratique du cours de deep learning sur des données météo réelles : sept variables mesurées toutes les 3 heures à Orly entre 2010 et 2023.",
      task: "Construire des modèles récurrents en PyTorch, les comparer à des références simples et rendre les prévisions à plusieurs pas robustes à leurs propres erreurs.",
      actions: [
        "Comparaison des cellules RNN, GRU et LSTM : formes, états et nombre de paramètres.",
        "Préparation des données : normalisation sur le seul jeu d'entraînement, fenêtres glissantes qui évitent les trous de mesure, séparation chronologique.",
        "Prévision à un pas puis prévision libre jusqu'à 45 h, face à la persistance et à la persistance journalière, puis entraînement par scheduled sampling."
      ],
      results: [
        "Prévision à 3 h : erreur réduite d'environ 35 % par rapport à la persistance avec un petit GRU.",
        "Scheduled sampling : erreur en prévision libre réduite de 15 % à architecture égale.",
        "Meilleur résultat : 2,5 °C d'erreur sur la température à 24 h et 3,1 °C à 45 h.",
        "Entraîné en teacher forcing, un petit modèle fait moins bien que la persistance journalière au-delà de 24 h."
      ]
    },
    en: {
      title: "Recurrent networks for weather forecasting",
      excerpt: "RNN, GRU and LSTM on Orly weather station data, up to scheduled sampling.",
      meta: "Centrale Lille · coursework lab",
      situation: "A deep learning lab on real weather data: seven variables measured every 3 hours at Orly airport between 2010 and 2023.",
      task: "Build recurrent models in PyTorch, compare them with simple baselines and make multi-step forecasts robust to their own errors.",
      actions: [
        "Comparison of RNN, GRU and LSTM cells: shapes, states and parameter counts.",
        "Data preparation: normalisation on the training set only, sliding windows that skip measurement gaps, chronological split.",
        "One-step forecasting, then free-running forecasts up to 45 h against persistence and daily persistence, then training with scheduled sampling."
      ],
      results: [
        "3-hour forecast: error reduced by about 35% compared with persistence using a small GRU.",
        "Scheduled sampling: free-running error reduced by 15% at equal architecture.",
        "Best result: 2.5 °C temperature error at 24 h and 3.1 °C at 45 h.",
        "Trained with teacher forcing, a small model does worse than daily persistence beyond 24 h."
      ]
    }
  },
  {
    id: "tpfno",
    banner: "images/projects/scene-tpfno.webp",
    tech: ["Python", "PyTorch", "NeuralOperator"],
    links: [{ href: "https://github.com/ugo-roccamatisi/fourier-neural-operator-darcy", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/tp-fno.webp", fr: "Vue d'ensemble : perméabilité en entrée, pression en sortie", en: "Overview: permeability in, pressure out" },
      { src: "images/projects/tpfno-resolution.webp", fr: "Généralisation en résolution et effet du nombre de modes de Fourier", en: "Resolution generalisation and effect of the number of Fourier modes" },
      { src: "images/projects/tpfno-zeroshot.webp", fr: "Test en 32×32 sans réentraînement : U-Net contre TFNO", en: "Zero-shot 32×32 test: U-Net vs TFNO" },
      { src: "images/projects/tpfno-rollout.webp", fr: "Bonus Navier-Stokes : déroulé autorégressif sur 20 pas de temps", en: "Navier-Stokes bonus: autoregressive rollout over 20 time steps" }
    ],
    fr: {
      title: "Fourier Neural Operator sur l'écoulement de Darcy",
      excerpt: "Apprentissage d'opérateurs : TFNO contre U-Net et super-résolution sans réentraînement.",
      meta: "Centrale Lille · travaux pratiques",
      situation: "Travail pratique du cours de deep learning sur l'apprentissage d'opérateurs : apprendre la relation entre un champ de perméabilité et le champ de pression solution de l'équation de Darcy.",
      task: "Comparer un Fourier Neural Operator tensorisé (TFNO) à un U-Net, y compris sur des grilles plus fines que celle d'entraînement, et isoler l'effet de chaque réglage.",
      actions: [
        "Entraînement d'un TFNO et d'un U-Net avec la bibliothèque NeuralOperator, puis évaluation en 16×16 et en 32×32 sans réentraînement.",
        "Ablations sur deux graines, un paramètre à la fois : perte L2 ou H1, nombre de modes de Fourier, largeur, profondeur, TFNO ou FNO complet, volume de données.",
        "Vérification physique sur le flux −a∇u, puis bonus Navier-Stokes : un FNO à un pas déroulé sur 20 pas de temps."
      ],
      results: [
        "En 16×16, le TFNO réduit l'erreur L2 relative de 30 % (0,19 contre 0,27) avec 135 fois moins de paramètres.",
        "En 32×32 sans réentraînement, le TFNO reste à 0,20 alors que l'erreur du U-Net triple (0,78).",
        "Avec 1 000 échantillons et 50 époques, l'erreur du TFNO descend à 0,08 en 16×16.",
        "Trop de modes de Fourier dégradent la généralisation en résolution."
      ]
    },
    en: {
      title: "Fourier Neural Operator on Darcy flow",
      excerpt: "Operator learning: TFNO vs U-Net and zero-shot super-resolution.",
      meta: "Centrale Lille · coursework lab",
      situation: "A deep learning lab on operator learning: learning the map from a permeability field to the pressure field that solves the Darcy equation.",
      task: "Compare a tensorised Fourier Neural Operator (TFNO) with a U-Net, including on grids finer than the training grid, and isolate the effect of each setting.",
      actions: [
        "Training a TFNO and a U-Net with the NeuralOperator library, then evaluating at 16×16 and at 32×32 without retraining.",
        "Ablations over two seeds, one parameter at a time: L2 or H1 loss, number of Fourier modes, width, depth, TFNO or full FNO, data budget.",
        "Physical check on the flux −a∇u, then a Navier-Stokes bonus: a one-step FNO rolled out over 20 time steps."
      ],
      results: [
        "At 16×16, the TFNO lowers the relative L2 error by 30% (0.19 vs 0.27) with 135 times fewer parameters.",
        "At 32×32 without retraining, the TFNO stays at 0.20 while the U-Net error triples (0.78).",
        "With 1,000 samples and 50 epochs, the TFNO error drops to 0.08 at 16×16.",
        "Too many Fourier modes hurt resolution generalisation."
      ]
    }
  },
  {
    id: "tpdec",
    banner: "images/projects/scene-tpdec.webp",
    tech: ["Python", "scikit-learn", "NumPy", "Matplotlib"],
    links: [{ href: "https://github.com/ugo-roccamatisi/decision-and-machine-learning", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/tp-decision.webp", fr: "Vue d'ensemble des quatre travaux pratiques", en: "Overview of the four labs" },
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
        "ACP : 123 composantes pour 95 % de la variance ; avec 50 composantes, la classification reste à 96,3 % (97,5 % sur les pixels bruts) pour un apprentissage environ six fois plus rapide.",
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
        "PCA: 123 components for 95% of the variance; with 50 components, classification stays at 96.3% (97.5% on raw pixels) with training about six times faster.",
        "Four executed notebooks, with their results and figures saved."
      ]
    }
  },
  {
    id: "tpest",
    banner: "images/projects/scene-tpest.webp",
    tech: ["Python", "NumPy", "SciPy", "scikit-learn"],
    links: [{ href: "https://github.com/ugo-roccamatisi/statistical-estimation", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/tp-estimation.webp", fr: "Vue d'ensemble des deux travaux pratiques", en: "Overview of the two labs" },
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
    banner: "images/projects/scene-tpestav.webp",
    tech: ["Python", "NumPy", "SciPy", "scikit-learn"],
    links: [{ href: "https://github.com/ugo-roccamatisi/advanced-statistical-estimation", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/tp-estimation-avancee.webp", fr: "Vue d'ensemble des quatre travaux pratiques", en: "Overview of the four labs" },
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
    banner: "images/projects/scene-tpopt.webp",
    tech: ["Python", "NumPy", "Matplotlib"],
    links: [{ href: "https://github.com/ugo-roccamatisi/numerical-optimization", label_fr: "Dépôt GitHub", label_en: "GitHub repo" }],
    gallery: [
      { src: "images/projects/tp-optimisation.webp", fr: "Vue d'ensemble des quatre travaux pratiques", en: "Overview of the four labs" },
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
        "Descente de gradient à pas optimal et effet du conditionnement, puis recherche linéaire d'Armijo sur une fonction convexe régulière.",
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
        "Optimal-step gradient descent and the effect of conditioning, then Armijo line search on a smooth convex function.",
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
