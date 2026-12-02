/* Pour ajouter un projet : copier un bloc, changer les infos et mettre l'image dans public/img/projets/. */
export type Categorie = 'app' | 'site' | 'jeu'
export type Projet = {
  id: string; nom: string; categorie: Categorie; image: string; url?: string
  accroche: string; texte: string; stack: string[]; bouton?: string; note?: string; statut?: string
}

export const LIBELLE: Record<Categorie, string> = { app: 'Appli', site: 'Site', jeu: 'Jeu' }

export const PROJETS: Projet[] = [
  {
    id: 'galerie', nom: 'Galerie Virginie Aubrieux', categorie: 'site', image: '/img/projets/galerie.webp', url: 'https://galerie-virginie-aubrieux.netlify.app',
    accroche: 'Un musée 3D pour les toiles de ma mère.',
    texte: 'Une visite virtuelle des peintures de ma mère, Virginie Aubrieux. On entre dans la salle, on fait défiler ses 20 œuvres avec leur histoire, on se promène librement et on retrouve ses expositions sur une carte de France.',
    stack: ['React', 'TypeScript', 'Three.js', 'Framer Motion'], bouton: 'Visiter la galerie',
  },
  {
    id: 'miata', nom: 'Miata MX-5', categorie: 'site', image: '/img/projets/miata.webp', url: 'https://miata-mx5-3d.netlify.app',
    accroche: 'Une MX-5 en 3D à configurer, moteur compris.',
    texte: 'Un site autour du roadster de 1989. On change la couleur de la voiture et tout le site la suit, on lève ses phares escamotables et on regarde tourner un moteur 16 soupapes que j’ai modélisé pour expliquer ses 4 temps.',
    stack: ['React', 'TypeScript', 'Three.js'], bouton: 'Voir le site',
  },
  {
    id: 'breaklab', nom: 'Breaklab', categorie: 'site', image: '/img/projets/breaklab.webp', url: 'https://breaklab-studio.netlify.app',
    accroche: 'Un studio de jungle et de DnB dans le navigateur.',
    texte: 'Tout pour apprendre à mixer sans rien installer : une platine 3D avec ses effets et un guide, un beat maker, un studio multipiste, un scanner de BPM et de tonalité, et des pads pour lancer des sets en direct. Tout le moteur audio est écrit à la main avec Web Audio.',
    stack: ['React', 'TypeScript', 'Web Audio', 'Three.js'], bouton: 'Ouvrir le studio',
  },
  {
    id: 'wlw', nom: 'WLW', categorie: 'site', image: '/img/projets/wlw.webp', url: 'https://wlwtees.netlify.app',
    accroche: 'Ma boutique de t-shirts, for the girls and the gays.',
    texte: 'Un e-shop pour ma marque de t-shirts faits main à Paris, produits en petites séries. On filtre par collection, on choisit sa taille, on peut personnaliser le « I love Lucia » avec un prénom, puis on passe commande avec un vrai paiement en ligne et une adresse de livraison en autocomplétion.',
    stack: ['React', 'Node.js', 'Stripe'], bouton: 'Voir la boutique',
  },
  {
    id: 'minecraft', nom: 'Lucia’s Minecraft', categorie: 'jeu', image: '/img/projets/minecraft.webp',
    accroche: 'Un jeu voxel multijoueur dans le navigateur.',
    texte: 'Un monde procédural avec océans, montagnes et plages, des modes survie et créatif, des skins personnalisables, un cycle jour et nuit, des animaux et un tourne-disque avec des vinyles jouables.',
    stack: ['Three.js', 'Node.js', 'Express', 'Socket.io'], statut: 'En maintenance pour l’instant',
  },
  {
    id: 'asciimaster', nom: 'asciimaster', categorie: 'jeu', image: '/img/projets/asciimaster.webp', url: 'https://asciimaster.netlify.app',
    accroche: 'Un jeu de cartes à collectionner sur le code.',
    texte: 'On ouvre des boosters en déchirant le sachet et on collectionne près de 200 cartes : fonctions C, commandes Unix, projets de 42, algos et concepts, avec leurs raretés jusqu’aux mythiques holographiques. Une monnaie, les Octets, une récompense quotidienne, la revente rapide, et la connexion avec son compte 42.',
    stack: ['JavaScript', 'Netlify Functions', 'PostgreSQL', 'OAuth 42'], bouton: 'Jouer',
  },
  {
    id: 'adhd', nom: 'My ADHD Life', categorie: 'app', image: '/img/projets/adhd.webp', url: 'https://myadhdlife.netlify.app',
    accroche: 'Mon appli pour organiser ma vie avec un TDAH.',
    texte: 'Une appli installable sur téléphone, pensée pour un cerveau TDAH : une action principale par écran, de gros boutons et zéro culpabilité. Elle réunit mon argent, mon business et un double 3D de moi.',
    stack: ['React', 'TypeScript', 'Supabase', 'PWA', 'Three.js'], bouton: 'Voir l’appli', note: 'Appli privée : les inscriptions sont fermées, on arrive sur l’écran de connexion.',
  },
  {
    id: 'gouinz', nom: 'Gouinz', categorie: 'app', image: '/img/projets/gouindr.webp', url: 'https://gouinz.fr',
    accroche: '400 utilisatrices, en maintenance pour l’instant.',
    texte: 'Une appli de rencontre géolocalisée pour lesbiennes et femmes queer : une grille par distance, des annonces éphémères « Dispo », des messages en temps réel, des tapotements, « qui m’a vue », des favorites, et une vraie modération avec blocage et signalement. Elle compte 400 utilisatrices.',
    stack: ['Node.js', 'PostgreSQL', 'Supabase', 'Web Push', 'Capacitor'], bouton: 'Voir le site', statut: 'En maintenance pour l’instant',
  },
]

export const MOI = {
  prenom: 'Emilie', nom: 'Emilie Rocherieux', titre: 'Développeuse à l’École 42, tronc commun validé. Micro-entrepreneuse.', ville: 'Paris',
  email: 'emilie.rocherieux@gmail.com', github: 'https://github.com/emrocher', cv: 'https://cv-emilie.netlify.app',
  parcours: [['École 42', 'Tronc commun validé : C, C++, Docker, algo, réseau'], ['L1 MPSI', 'Université Clermont-Ferrand'], ['Bac 2023', 'Spécialités maths et physique']],
  stack: ['C / C++', 'Docker', 'JavaScript', 'React · Vite', 'Node.js · Express', 'Three.js · Socket.io', 'Blender · Procreate'],
  langues: 'Français, espagnol, anglais',
}
