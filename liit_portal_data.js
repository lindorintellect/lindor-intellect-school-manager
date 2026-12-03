(function () {
    const KEYS = {
        STUDENTS: 'liit_students_v1',
        TEACHERS: 'liit_teachers_v1',
        PAYMENTS: 'liit_payments_v1',
        ANNOUNCEMENTS: 'liit_announcements_v1',
        SESSIONS: 'liit_sessions_v1',
        MATERIALS: 'liit_course_materials_v1'
    };

    const SEED_SESSIONS = [
        { code: 'SES-DEC-2026', label: '12 Déc. 2026', dateDebut: '2026-12-12', statut: 'Ouverte' },
        { code: 'SES-JAN-2027', label: '12 Janv. 2027', dateDebut: '2027-01-12', statut: 'Ouverte' },
        { code: 'SES-FEV-2027', label: '15 Fév. 2027', dateDebut: '2027-02-15', statut: 'Planifiée' }
    ];

    const SEED_MATERIALS = [
        {
            id: 'MAT-01',
            date: '2026-11-29',
            programme: 'Programmation Web & Digital Innovation',
            professeur: 'Ing. Lindor Guy Behrmann',
            titre: 'TP #1 — Structure HTML5, CSS3 & Formulaire d\'Inscription',
            type: 'Cours & Devoir',
            lien: 'Atelier Delmas 75 / Labo A'
        },
        {
            id: 'MAT-02',
            date: '2026-11-30',
            programme: 'Informatique Bureautique (9 Mois)',
            professeur: 'Mme Myrlande Joseph',
            titre: 'Fiche Pratique — Tableaux Croisés & Formules Excel',
            type: 'Support de Cours',
            lien: 'Salle B-2'
        }
    ];

    const SEED_STUDENTS = [
        {
            matricule: 'LIIT-2026-001',
            nom: 'Jean Baptiste Marc',
            telephone: '37 12 44 89',
            programme: 'Informatique Bureautique (9 Mois)',
            session: '12 Déc. 2026',
            salle: 'Salle B-2',
            horaire: 'Mar - Jeu • 10h00 - 14h00',
            bourse: 'Demi-bourse',
            fraisTotal: 15000,
            montantPaye: 10000,
            statut: 'Actif',
            notes: [
                { module: 'Windows & Bureautique', note: 88, credit: 4 },
                { module: 'Excel & Access', note: 91, credit: 4 },
                { module: 'Internet & Sécurité', note: 85, credit: 3 }
            ],
            presencePct: 94
        },
        {
            matricule: 'LIIT-2026-002',
            nom: 'Pierre-Louis Nadeige',
            telephone: '42 89 10 34',
            programme: 'Programmation Web & Digital Innovation',
            session: '12 Déc. 2026',
            salle: 'Labo Digital A',
            horaire: 'Lun - Mer - Ven • 09h00 - 13h00',
            bourse: 'Bourse complète',
            fraisTotal: 18000,
            montantPaye: 18000,
            statut: 'Actif',
            notes: [
                { module: 'HTML5 & CSS3', note: 94, credit: 4 },
                { module: 'JavaScript Moderne', note: 89, credit: 5 },
                { module: 'PHP & MySQL', note: 92, credit: 5 }
            ],
            presencePct: 97
        },
        {
            matricule: 'LIIT-2026-003',
            nom: 'Exantus Roody',
            telephone: '48 01 77 52',
            programme: 'Sérigraphie, DTF & Panneaux PVC',
            session: '12 Janv. 2027',
            salle: 'Atelier Village Hall',
            horaire: 'Sam • 09h00 - 15h00',
            bourse: 'Aucune',
            fraisTotal: 12000,
            montantPaye: 5000,
            statut: 'En attente',
            notes: [
                { module: 'Sérigraphie & Cadres', note: 82, credit: 4 },
                { module: 'Impression DTF & PVC', note: 86, credit: 4 }
            ],
            presencePct: 88
        }
    ];

    const SEED_TEACHERS = [
        {
            matricule: 'PROF-LIIT-01',
            nom: 'Ing. Lindor Guy Behrmann',
            roleTitre: 'PDG & Formateur Principal',
            specialite: 'Programmation Web, Systèmes & Sérigraphie DTF',
            horaire: 'Lun - Mer - Ven • 09h00 - 13h00',
            salle: 'Labo Digital A',
            statut: 'Actif'
        },
        {
            matricule: 'PROF-LIIT-02',
            nom: 'Mme Myrlande Joseph',
            roleTitre: 'Formatrice Sénior',
            specialite: 'Informatique Bureautique & Comptabilité',
            horaire: 'Mar - Jeu • 10h00 - 14h00',
            salle: 'Salle B-2',
            statut: 'Actif'
        },
        {
            matricule: 'PROF-LIIT-03',
            nom: 'M. Stanley Desir',
            roleTitre: 'Formateur Pratique',
            specialite: 'Cosmétologie, Couture & Décoration Événementielle',
            horaire: 'Sam • 09h00 - 15h00',
            salle: 'Atelier Village Hall',
            statut: 'Actif'
        }
    ];

    const SEED_PAYMENTS = [
        {
            id: 'PAY-1001',
            date: '2026-11-18 10:15',
            matricule: 'LIIT-2026-001',
            etudiant: 'Jean Baptiste Marc',
            programme: 'Informatique Bureautique (9 Mois)',
            methode: 'MonCash',
            reference: 'MC-884120',
            montant: 10000,
            motif: 'Avance Écolage Session Déc. 2026',
            statut: 'Validé'
        },
        {
            id: 'PAY-1002',
            date: '2026-11-22 14:40',
            matricule: 'LIIT-2026-002',
            etudiant: 'Pierre-Louis Nadeige',
            programme: 'Programmation Web & Digital Innovation',
            methode: 'NatCash',
            reference: 'NC-551908',
            montant: 18000,
            motif: 'Scolarité Complète Web & Innovation',
            statut: 'Validé'
        },
        {
            id: 'PAY-1003',
            date: '2026-11-28 09:05',
            matricule: 'LIIT-2026-003',
            etudiant: 'Exantus Roody',
            programme: 'Sérigraphie, DTF & Panneaux PVC',
            methode: 'MonCash',
            reference: 'MC-992014',
            montant: 5000,
            motif: 'Inscription & 1er Versement Sérigraphie',
            statut: 'En vérification'
        }
    ];

    const SEED_ANNOUNCEMENTS = [
        {
            id: 'ANN-01',
            date: '2026-11-29',
            cible: 'TOUS',
            titre: 'Ouverture Sessions 12 Déc. 2026 & 12 Janv. 2027',
            message: '10 Bourses complètes et 20 Demi-bourses disponibles à Delmas 75 (Village Hall, Rue Buteau, Faustin 1er). Tél : 48 58 25 23.'
        },
        {
            id: 'ANN-02',
            date: '2026-11-30',
            cible: 'PROFESSEUR',
            titre: 'Mise à jour des notes, présences et supports de cours',
            message: 'Merci de vérifier vos listes d\'étudiants, publier vos devoirs/supports et enregistrer les notes du module en cours.'
        }
    ];

    function readList(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) {
                localStorage.setItem(key, JSON.stringify(fallback));
                return fallback.slice();
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : fallback.slice();
        } catch (_) {
            return fallback.slice();
        }
    }

    function writeList(key, list) {
        try {
            localStorage.setItem(key, JSON.stringify(list));
            return true;
        } catch (_) {
            return false;
        }
    }

    window.getStudentsData = function () { return readList(KEYS.STUDENTS, SEED_STUDENTS); };
    window.saveStudentsData = function (list) { return writeList(KEYS.STUDENTS, list); };

    window.getTeachersData = function () { return readList(KEYS.TEACHERS, SEED_TEACHERS); };
    window.saveTeachersData = function (list) { return writeList(KEYS.TEACHERS, list); };

    window.getPaymentsData = function () { return readList(KEYS.PAYMENTS, SEED_PAYMENTS); };
    window.savePaymentsData = function (list) { return writeList(KEYS.PAYMENTS, list); };

    window.getAnnouncementsData = function () { return readList(KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS); };
    window.saveAnnouncementsData = function (list) { return writeList(KEYS.ANNOUNCEMENTS, list); };

    window.getSessionsData = function () { return readList(KEYS.SESSIONS, SEED_SESSIONS); };
    window.saveSessionsData = function (list) { return writeList(KEYS.SESSIONS, list); };

    window.getMaterialsData = function () { return readList(KEYS.MATERIALS, SEED_MATERIALS); };
    window.saveMaterialsData = function (list) { return writeList(KEYS.MATERIALS, list); };

    window.getProgramBaseFee = function (programme) {
        const p = String(programme || '').toLowerCase();
        if (p.includes('web') || p.includes('programmation')) return 18000;
        if (p.includes('sérigraphie') || p.includes('serigraphie') || p.includes('dtf')) return 12000;
        if (p.includes('cosmétologie') || p.includes('couture') || p.includes('déco')) return 14000;
        return 15000;
    };

    window.computeFeeWithScholarship = function (programme, bourse) {
        const base = window.getProgramBaseFee(programme);
        if (bourse === 'Bourse complète') return 0;
        if (bourse === 'Demi-bourse') return Math.round(base * 0.5);
        return base;
    };

    window.computeStudentAverage = function (student) {
        if (!student || !Array.isArray(student.notes) || student.notes.length === 0) return 0;
        let totalWeighted = 0;
        let totalCredits = 0;
        student.notes.forEach(function (n) {
            const cr = Number(n.credit) || 1;
            totalWeighted += (Number(n.note) || 0) * cr;
            totalCredits += cr;
        });
        return totalCredits > 0 ? Number((totalWeighted / totalCredits).toFixed(1)) : 0;
    };

    window.getDashboardSummary = function () {
        const students = window.getStudentsData();
        const teachers = window.getTeachersData();
        const payments = window.getPaymentsData();

        let totalFrais = 0;
        let totalPayeEleves = 0;
        let totalSoldeRestant = 0;
        let boursesCompletes = 0;
        let demiBourses = 0;
        let inscriptionsEnAttente = 0;

        students.forEach(function (s) {
            const frais = Number(s.fraisTotal) || 0;
            const paye = Number(s.montantPaye) || 0;
            const reste = Math.max(0, frais - paye);
            totalFrais += frais;
            totalPayeEleves += paye;
            totalSoldeRestant += reste;
            if (s.bourse === 'Bourse complète') boursesCompletes++;
            if (s.bourse === 'Demi-bourse') demiBourses++;
            if (s.statut !== 'Actif') inscriptionsEnAttente++;
        });

        let encaisseValide = 0;
        let enVerification = 0;
        let paiementsEnAttenteCount = 0;
        payments.forEach(function (p) {
            const amt = Number(p.montant) || 0;
            if (p.statut === 'Validé') encaisseValide += amt;
            else {
                enVerification += amt;
                paiementsEnAttenteCount++;
            }
        });

        return {
            studentsCount: students.length,
            teachersCount: teachers.length,
            paymentsCount: payments.length,
            totalFrais: totalFrais,
            totalPayeEleves: totalPayeEleves,
            totalSoldeRestant: totalSoldeRestant,
            encaisseValide: encaisseValide,
            enVerification: enVerification,
            paiementsEnAttenteCount: paiementsEnAttenteCount,
            inscriptionsEnAttente: inscriptionsEnAttente,
            boursesCompletes: boursesCompletes,
            demiBourses: demiBourses
        };
    };

    window.recordPaymentAndSyncStudent = function (payload) {
        const payments = window.getPaymentsData();
        const students = window.getStudentsData();
        const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
        const amt = Math.max(0, Number(payload.montant) || 0);
        const status = payload.statut || 'Validé';

        const sIdx = students.findIndex(function (s) {
            return String(s.matricule).toUpperCase() === String(payload.matricule || '').toUpperCase();
        });
        const stuProg = payload.programme || (sIdx !== -1 ? students[sIdx].programme : 'Informatique Bureautique (9 Mois)');

        const newPayment = {
            id: 'PAY-' + Math.floor(1000 + Math.random() * 9000),
            date: now,
            matricule: payload.matricule || 'N/A',
            etudiant: payload.etudiant || 'Étudiant',
            programme: stuProg,
            methode: payload.methode || 'MonCash',
            reference: payload.reference || ('REF-' + Date.now().toString().slice(-6)),
            montant: amt,
            motif: payload.motif || 'Paiement Scolarité',
            statut: status
        };

        payments.unshift(newPayment);
        window.savePaymentsData(payments);

        if (sIdx !== -1 && status === 'Validé') {
            students[sIdx].montantPaye = (Number(students[sIdx].montantPaye) || 0) + amt;
            if (students[sIdx].montantPaye >= (Number(students[sIdx].fraisTotal) || 0)) {
                students[sIdx].statut = 'Actif';
            }
            window.saveStudentsData(students);
        }

        if (typeof window.logActivity === 'function') {
            window.logActivity('PAIEMENT_' + String(newPayment.methode).toUpperCase(), newPayment.id + ' • ' + amt + ' HTG (' + status + ') pour ' + newPayment.etudiant);
        }
        return newPayment;
    };

    window.registerStudentWithPayment = function (formPayload) {
        const students = window.getStudentsData();
        const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
        const mat = 'LIIT-2026-' + String(students.length + 101).padStart(3, '0');
        const bourse = formPayload.bourse || 'Aucune';
        const programme = formPayload.programme || 'Informatique Bureautique (9 Mois)';
        const fraisTotal = window.computeFeeWithScholarship(programme, bourse);
        const montantPayeInitial = Math.max(0, Number(formPayload.montantPaye) || 0);
        const methode = formPayload.methode || 'MonCash';
        const reference = (formPayload.reference || '').trim() || ((methode === 'NatCash' ? 'NC-' : 'MC-') + Date.now().toString().slice(-6));
        const paymentStatus = montantPayeInitial > 0 ? 'En vérification' : 'Validé';

        const newStudent = {
            matricule: mat,
            nom: formPayload.nom.trim(),
            telephone: (formPayload.telephone || '').trim() || 'N/A',
            programme: programme,
            session: formPayload.session || '12 Déc. 2026',
            salle: formPayload.salle || 'Labo Digital A',
            horaire: formPayload.horaire || 'Lun - Mer - Ven • 09h00 - 13h00',
            bourse: bourse,
            fraisTotal: fraisTotal,
            montantPaye: 0,
            statut: 'En attente',
            dateInscription: now,
            notes: [{ module: 'Module Introductif', note: 0, credit: 3 }],
            presencePct: 100
        };

        students.unshift(newStudent);
        window.saveStudentsData(students);

        let paymentRecord = null;
        if (montantPayeInitial > 0) {
            paymentRecord = window.recordPaymentAndSyncStudent({
                matricule: mat,
                etudiant: newStudent.nom,
                programme: programme,
                methode: methode,
                reference: reference,
                montant: montantPayeInitial,
                motif: 'Inscription & Versement (' + bourse + ')',
                statut: paymentStatus
            });
        }

        if (typeof window.logActivity === 'function') {
            window.logActivity('NOUVELLE_INSCRIPTION', newStudent.nom + ' (' + mat + ') • ' + programme + ' • ' + bourse);
        }

        return { student: newStudent, payment: paymentRecord };
    };
})();