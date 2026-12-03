// auth_guard.js - Contrôle d'accès, Journal d'Activité, 5 Flyers Fixes & 3 Vidéos Autoplay
const LIIT_USER_KEY   = 'liit_active_user';
const LIIT_LOG_KEY    = 'liit_activity_log';
const LIIT_FLYERS_KEY = 'liit_flyers_slots_v1';
const LIIT_VIDEOS_KEY = 'liit_videos_slots_v1';

const DEFAULT_FLYER_SLOTS = [
    {
        slot: 1,
        titre: 'Flyer 1 — Informatique (9 Mois) & Bureautique',
        categorie: 'Informatique',
        description: 'Windows, Word, Excel, Access, PowerPoint, Publisher & Internet.',
        image: 'image/flyer_1.png',
        actif: true
    },
    {
        slot: 2,
        titre: 'Flyer 2 — Programmation Web & Digital Innovation',
        categorie: 'Développement Web',
        description: 'HTML, CSS, JavaScript, PHP & MySQL à Delmas 75.',
        image: 'image/flyer_2.png',
        actif: true
    },
    {
        slot: 3,
        titre: 'Flyer 3 — Sérigraphie, DTF & Panneaux PVC',
        categorie: 'Sérigraphie & DTF',
        description: 'Impression t-shirts, transfert DTF, cadres et panneaux publicitaires.',
        image: 'image/flyer_3.png',
        actif: true
    },
    {
        slot: 4,
        titre: 'Flyer 4 — Cosmétologie Moderne, Couture & Déco',
        categorie: 'Métiers Pratiques',
        description: 'Onglerie, Tresses modernes, Mekop, Couture & Décoration Événementielle.',
        image: 'image/flyer_4.png',
        actif: true
    },
    {
        slot: 5,
        titre: 'Flyer 5 — Langues, Auto-École, Musique & Séminaires',
        categorie: 'Langues & Séminaires',
        description: 'Anglais, Espagnol, Auto-École, Musique, Séminaire Album & Produit Industriel.',
        image: 'image/flyer_5.png',
        actif: true
    }
];

const DEFAULT_VIDEO_SLOTS = [
    {
        slot: 1,
        titre: 'Vidéo Pub 1 — Présentation Lindor Intellect Info Tech',
        description: 'Découvrez nos salles et formations à Delmas 75, Rue Buteau, Village Hall.',
        video: 'video/pub_1.mp4',
        actif: true
    },
    {
        slot: 2,
        titre: 'Vidéo Pub 2 — Informatique, Web & Sérigraphie DTF',
        description: 'Pratique réelle en atelier et bourses d\'études disponibles.',
        video: 'video/pub_2.mp4',
        actif: true
    },
    {
        slot: 3,
        titre: 'Vidéo Pub 3 — Cosmétologie, Couture & Événements',
        description: 'Inscriptions ouvertes — Paiement MonCash & NatCash.',
        video: 'video/pub_3.mp4',
        actif: true
    }
];

function getActiveUser() {
    try {
        return JSON.parse(localStorage.getItem(LIIT_USER_KEY) || 'null');
    } catch (_) {
        return null;
    }
}

function getActivityLogs() {
    try {
        return JSON.parse(localStorage.getItem(LIIT_LOG_KEY) || '[]');
    } catch (_) {
        return [];
    }
}

function logActivity(action, detail, customUser) {
    const u = customUser || getActiveUser() || {
        nom_complet: 'Visiteur / Non connecté',
        matricule: 'INVITE',
        role: 'PUBLIC'
    };

    const entry = {
        heure: new Date().toLocaleString('fr-HT'),
        nom: u.nom_complet || u.matricule || 'Utilisateur',
        matricule: u.matricule || 'N/A',
        role: u.role || 'N/A',
        action: action,
        detail: detail || ''
    };

    const logs = getActivityLogs();
    logs.unshift(entry);
    if (logs.length > 200) logs.length = 200;
    localStorage.setItem(LIIT_LOG_KEY, JSON.stringify(logs));
    return entry;
}

function isAdminRole(role) {
    return ['ADMIN_PDG', 'ADMIN', 'PDG'].includes(role);
}

function getFlyerSlots() {
    try {
        const raw = localStorage.getItem(LIIT_FLYERS_KEY);
        if (!raw) {
            localStorage.setItem(LIIT_FLYERS_KEY, JSON.stringify(DEFAULT_FLYER_SLOTS));
            return DEFAULT_FLYER_SLOTS.slice();
        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.length < 5) {
            localStorage.setItem(LIIT_FLYERS_KEY, JSON.stringify(DEFAULT_FLYER_SLOTS));
            return DEFAULT_FLYER_SLOTS.slice();
        }
        return parsed;
    } catch (_) {
        return DEFAULT_FLYER_SLOTS.slice();
    }
}

function saveFlyerSlots(slots) {
    localStorage.setItem(LIIT_FLYERS_KEY, JSON.stringify(slots));
}

function getVideoSlots() {
    try {
        const raw = localStorage.getItem(LIIT_VIDEOS_KEY);
        if (!raw) {
            localStorage.setItem(LIIT_VIDEOS_KEY, JSON.stringify(DEFAULT_VIDEO_SLOTS));
            return DEFAULT_VIDEO_SLOTS.slice();
        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.length < 3) {
            localStorage.setItem(LIIT_VIDEOS_KEY, JSON.stringify(DEFAULT_VIDEO_SLOTS));
            return DEFAULT_VIDEO_SLOTS.slice();
        }
        return parsed;
    } catch (_) {
        return DEFAULT_VIDEO_SLOTS.slice();
    }
}

function saveVideoSlots(slots) {
    localStorage.setItem(LIIT_VIDEOS_KEY, JSON.stringify(slots));
}

function goToConnexionForPage(targetPage) {
    logActivity('REDIRECTION_CONNEXION', 'Connexion requise pour accéder à ' + targetPage);
    window.location.href = 'connexion.html?next=' + encodeURIComponent(targetPage);
}

function openProtectedSpace(targetPage) {
    const user = getActiveUser();
    if (!user || !user.role) {
        goToConnexionForPage(targetPage);
        return;
    }
    logActivity('OUVERTURE_ESPACE', 'Accès à ' + targetPage, user);
    window.location.href = targetPage;
}

function requireRole(allowedRoles) {
    const page = window.location.pathname.split('/').pop() || 'page.html';
    const user = getActiveUser();
    if (!user || !user.role) {
        goToConnexionForPage(page);
        return null;
    }
    if (!allowedRoles.includes(user.role)) {
        logActivity('ACCES_REFUSE', 'Rôle ' + user.role + ' non autorisé sur ' + page, user);
        alert('Accès refusé : votre rôle (' + user.role + ') ne vous autorise pas à ouvrir cette page.');
        if (user.role === 'ETUDIANT') window.location.href = 'etudiant.html';
        else if (user.role === 'PROFESSEUR') window.location.href = 'professeur.html';
        else if (['ADMIN_PDG', 'ADMIN', 'PDG', 'RH', 'FINANCE', 'SECRETAIRE'].includes(user.role)) window.location.href = 'admin.html';
        else window.location.href = 'connexion.html';
        return null;
    }
    return user;
}

function logoutUser() {
    const prevUser = getActiveUser();
    if (prevUser) {
        logActivity('DECONNEXION', 'Déconnexion (' + (window.location.pathname.split('/').pop() || 'index.html') + ')', prevUser);
    }
    localStorage.removeItem(LIIT_USER_KEY);
    window.location.href = 'connexion.html';
}