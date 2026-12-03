// Base de données locale synchronisée entre toutes les pages HTML
const DB = {
    getStudents() {
        return JSON.parse(localStorage.getItem('liit_students')) || [
            { matricule: 'LIIT-2026-1001', nom: 'Genelus Esthère', tel: '4412-3344', filiere: 'Formation informatique en 9 mois', session: '12 Décembre 2026', bourse: 'Demi-Bourse', paiement: 'MonCash (TXN-88412)', statut: 'Payé' },
            { matricule: 'LIIT-2026-1002', nom: 'Pierre-Louis Davidson', tel: '3721-9088', filiere: 'Sérigraphie & Impression DTF', session: '12 Décembre 2026', bourse: 'Standard', paiement: 'NatCash (NC-55201)', statut: 'Payé' }
        ];
    },
    saveStudent(student) {
        const list = this.getStudents();
        list.unshift(student);
        localStorage.setItem('liit_students', JSON.stringify(list));
    },
    getGrades() {
        return JSON.parse(localStorage.getItem('liit_grades')) || [
            { matiere: 'Windows & Système', intra: 88, exam: 92 },
            { matiere: 'Microsoft Word', intra: 90, exam: 94 },
            { matiere: 'Microsoft Excel', intra: 85, exam: 89 },
            { matiere: 'Microsoft Access', intra: 84, exam: 88 },
            { matiere: 'PowerPoint & Publisher', intra: 92, exam: 95 }
        ];
    },
    saveGrades(grades) {
        localStorage.setItem('liit_grades', JSON.stringify(grades));
    },
    getHR() {
        return JSON.parse(localStorage.getItem('liit_hr')) || [
            { code: 'EMP-01', nom: 'Ing. Lindor Guy Behrmann', poste: 'Fondateur & PDG', tel: '48 58 25 23', salaire: 'Direction' },
            { code: 'EMP-02', nom: 'Michel Sony', poste: 'Responsable Financier & MonCash', tel: '48 58 25 23', salaire: '35 000 HTG' },
            { code: 'EMP-03', nom: 'Prof. Jean-Claude', poste: 'Instructeur Bureautique', tel: '3611-2233', salaire: '25 000 HTG' }
        ];
    },
    saveHR(list) {
        localStorage.setItem('liit_hr', JSON.stringify(list));
    },
    getFinances() {
        return JSON.parse(localStorage.getItem('liit_finances')) || [
            { date: '2026-11-20', type: 'RECETTE', libelle: 'Inscriptions Session Décembre (MonCash)', montant: 45000 },
            { date: '2026-11-21', type: 'RECETTE', libelle: 'Frais Scolarité & DTF (NatCash)', montant: 32500 },
            { date: '2026-11-22', type: 'DEPENSE', libelle: 'Achat encres plastisol & papier transfert DTF', montant: 14000 }
        ];
    },
    saveFinances(list) {
        localStorage.setItem('liit_finances', JSON.stringify(list));
    },
    getSettings() {
        return JSON.parse(localStorage.getItem('liit_settings')) || {
            nomEcole: 'LINDOR INTELLECT INFO TECH | DIGITAL INNOVATION',
            pdg: 'Ing. Lindor Guy Behrmann, PDG',
            adresse: 'Village Hall, Rue Buteau, Faustin 1er, Delmas 75',
            tel: '48 58 25 23',
            moncash: '48 58 25 23',
            natcash: '48 58 25 23',
            session1: '12 Décembre 2026',
            session2: '12 Janvier 2027'
        };
    },
    saveSettings(cfg) {
        localStorage.setItem('liit_settings', JSON.stringify(cfg));
    }
};

// Traductions globales (Français / Kreyòl / English)
const TRANSLATIONS = {
    fr: {
        nav_home: "Accueil", nav_courses: "Formations", nav_reg: "Inscription",
        nav_portal: "Portail & Dashboard", nav_about: "À Propos",
        hero_title: "L'Excellence Numérique & Professionnelle à Delmas 75",
        hero_sub: "Inscriptions ouvertes pour les sessions du 12 Décembre 2026 & 12 Janvier 2027. 10 Bourses complètes & 20 Demi-bourses par option !",
        btn_enroll: "S'inscrire (MonCash / NatCash)", btn_dashboard: "Accéder au Dashboard"
    },
    ht: {
        nav_home: "Akèy", nav_courses: "Fòmasyon", nav_reg: "Enskripsyon",
        nav_portal: "Pòtay & Dashboard", nav_about: "À Propos",
        hero_title: "Ekselans Dijital ak Pwofesyonèl nan Delmas 75",
        hero_sub: "Enskripsyon louvri pou sesyon 12 Desanm 2026 & 12 Janvye 2027. 10 Bous konplè & 20 Demi-bous pou chak opsyon !",
        btn_enroll: "Enskri (MonCash / NatCash)", btn_dashboard: "Antre nan Dashboard la"
    },
    en: {
        nav_home: "Home", nav_courses: "Programs", nav_reg: "Registration",
        nav_portal: "Portal & Dashboard", nav_about: "About Us",
        hero_title: "Digital & Vocational Excellence in Delmas 75",
        hero_sub: "Admissions open for December 12, 2026 & January 12, 2027 sessions. 10 Full Scholarships & 20 Half-Scholarships per program!",
        btn_enroll: "Enroll (MonCash / NatCash)", btn_dashboard: "Open Dashboard"
    }
};

function setLanguage(lang) {
    localStorage.setItem('liit_lang', lang);
    document.documentElement.lang = lang;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('liit_lang') || 'fr';
    const sel = document.getElementById('langSwitch');
    if (sel) sel.value = savedLang;
    setLanguage(savedLang);
});
//Mete fonksyon sa a nan app.js
async function envoyerInscriptionMySQL(payload) {
    const res = await fetch('api/inscription_save.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
        throw new Error(data.message || 'Erreur serveur MySQL');
    }
    return data;
}

async function chargerDonneesMySQL() {
    const res = await fetch('api/get_data.php');
    const data = await res.json();
    if (!res.ok || !data.success) {
        throw new Error(data.message || 'Impossible de charger les données');
    }
    return data;
}