import type { Locale } from '@/data/dimaData';

export const portalCopy: Record<
  Locale,
  {
    navPill: string;
    gateway: {
      eyebrow: string;
      headline: string;
      subhead: string;
      statusOnline: string;
      statusOffline: string;
      openPortalCta: string;
      createAccountCta: string;
      demoAccountsTitle: string;
      accounts: {
        key: 'dammak' | 'omega' | 'borjdhiafa' | 'admin';
        role: 'Client' | 'Admin';
        name: string;
        email: string;
        pack: string;
        detail: string;
      }[];
      featuresList: { title: string; detail: string }[];
    };
    shell: {
      backToSite: string;
      largeText: string;
      logout: string;
      rolePublic: string;
      roleClient: string;
      roleAdmin: string;
      backendOfflineTitle: string;
      backendOfflineHint: string;
    };
    auth: {
      clientTitle: string;
      adminTitle: string;
      tabLogin: string;
      tabSignup: string;
      emailLabel: string;
      passwordLabel: string;
      loginClientBtn: string;
      loginAdminBtn: string;
      quickDemoTitle: string;
      quickAdminBtn: string;
      signupFields: {
        fullName: string;
        businessName: string;
        businessType: string;
        city: string;
        phone: string;
        pack: string;
        password: string;
        submitBtn: string;
      };
      adminNote: string;
    };
    client: {
      tabs: {
        live: string;
        notifs: string;
        invoices: string;
        ai: string;
        trace: string;
      };
      smtpActive: string;
      smtpDemo: string;
      bannerNormalTitle: string;
      bannerNormalSub: string;
      bannerSurgeTitle: string;
      bannerSurgeSub: string;
      bannerOutageTitle: string;
      btnOutage: string;
      btnSurge: string;
      btnAi: string;
      btnRestore: string;
      kpis: {
        load: string;
        battery: string;
        protections: string;
        aiSavings: string;
        autonomyPrefix: string;
      };
      approvalsTitle: string;
      approveBtn: string;
      rejectBtn: string;
      openTokenLink: string;
      openWhatsappLink: string;
      equipmentsTitle: string;
      addEqTitle: string;
      eqNamePlaceholder: string;
      eqPowerLabel: string;
      eqVitalLabel: string;
      eqVitalOpt: string;
      eqNonVitalOpt: string;
      eqAddBtn: string;
      vitalTag: string;
      nonVitalTag: string;
      offTag: string;
      notifsTitle: string;
      notifsEmpty: string;
      invoicesTitle: string;
      generateInvoiceBtn: string;
      viewPdfBtn: string;
      aiSimTitle: string;
      aiBillLabel: string;
      aiDevicesLabel: string;
      aiCutsLabel: string;
      aiAnnualLabel: string;
      profileTitle: string;
      profilePhone: string;
      profilePack: string;
      profileCycle: string;
      cycleAnnual: string;
      cycleMonthly: string;
      profileSaveBtn: string;
      traceTitle: string;
      exportCsvBtn: string;
    };
    admin: {
      tabs: {
        fleet: string;
        billing: string;
        trace: string;
      };
      kpis: {
        clients: string;
        mrr: string;
        outages: string;
        surges: string;
      };
      fleetTitle: string;
      actions: {
        outage: string;
        ai: string;
        invoice: string;
        restore: string;
      };
      invoicesTitle: string;
      dispatchesTitle: string;
      traceTitle: string;
      exportCsvBtn: string;
    };
  }
> = {
  en: {
    navPill: 'Client & Admin Portal',
    gateway: {
      eyebrow: '09B · Live Full-Stack Operations Portal',
      headline: 'Launch the DimaEnergy Client & Admin Portal.',
      subhead:
        'Directly powered by our live Flask + SQLite operations backend: test real STEG outage simulations (<14 ms), approve non-priority load shedding via WhatsApp/Email tokens, manage equipments, generate TVA 19% PDF invoices, and inspect the full audit trail.',
      statusOnline: 'SQLite & Flask Backend Live (:5000)',
      statusOffline: 'Backend Idle — Run start-all.bat or python backend/app.py',
      openPortalCta: 'Open Full-Stack Portal',
      createAccountCta: 'Register New Client Account',
      demoAccountsTitle: 'Instant Sfax Demo Accounts (1-Click Portal Entry)',
      accounts: [
        {
          key: 'dammak',
          role: 'Client',
          name: 'Pâtisserie Dammak',
          email: 'dammak@sfax.tn',
          pack: 'Pack Pro · 10.24 kWh',
          detail: 'Cold rooms, vitrines, POS & sheddable HVAC',
        },
        {
          key: 'omega',
          role: 'Client',
          name: 'Salle de sport Omega',
          email: 'omega@sfax.tn',
          pack: 'Pack Pro · 10.24 kWh',
          detail: 'Cardio treadmills, access gates & locker heaters',
        },
        {
          key: 'borjdhiafa',
          role: 'Client',
          name: 'Hôtel Borj Dhiafa',
          email: 'borjdhiafa@sfax.tn',
          pack: 'Pack Intense · 15.36 kWh',
          detail: 'Reception PMS, kitchen cold chain & facade loads',
        },
        {
          key: 'admin',
          role: 'Admin',
          name: 'DimaEnergy Ops Sfax',
          email: 'admin@dimaenergy.tn',
          pack: 'Fleet Supervisor',
          detail: 'Live MRR, remote outage/AI triggers & CSV audit log',
        },
      ],
      featuresList: [
        {
          title: 'Equipment & Priority Control',
          detail: 'Add/delete loads, toggle Vital vs Non-Priority, and watch battery autonomy recalculate in real time.',
        },
        {
          title: 'WhatsApp & Token Turn-Off Approvals',
          detail: 'Trigger an outage or AI loss alert to mint real /approve/<token> links and clickable wa.me alerts.',
        },
        {
          title: 'Official PDF Invoices & CSV Audit',
          detail: 'Issue HT + 19% TVA printable reports (/invoice/<id>) and export SQLite traceability logs.',
        },
      ],
    },
    shell: {
      backToSite: '← Landing Showcase',
      largeText: 'A+ Text',
      logout: 'Log Out',
      rolePublic: 'PORTAL GATEWAY',
      roleClient: 'CLIENT PORTAL',
      roleAdmin: 'ADMIN OPS SFAX',
      backendOfflineTitle: 'Flask Backend Offline',
      backendOfflineHint:
        'Start Nour’s backend (`python app.py` inside `E:\\Dima energy\\backend`) or double-click `start-all.bat` to activate SQLite persistence, approvals, and PDF invoices.',
    },
    auth: {
      clientTitle: 'Client Portal · Business Owner',
      adminTitle: 'Admin Operations · Sfax Team',
      tabLogin: 'Sign In',
      tabSignup: 'Create Account',
      emailLabel: 'Email',
      passwordLabel: 'Password',
      loginClientBtn: 'Sign In to Client Portal',
      loginAdminBtn: 'Sign In as Operations Admin',
      quickDemoTitle: '1-Click Sfax Demo Logins',
      quickAdminBtn: '1-Click Admin Login (admin@dimaenergy.tn)',
      signupFields: {
        fullName: 'Manager Name',
        businessName: 'Establishment Name',
        businessType: 'Category',
        city: 'City',
        phone: 'WhatsApp Phone',
        pack: 'Subscription Pack',
        password: 'Password (min 4 chars)',
        submitBtn: 'Create Live SQLite Account',
      },
      adminNote:
        'Supervise all active Sfax establishments, monitor live MRR, trigger remote STEG/DimaAI scenarios, issue invoices, and export global traceability.',
    },
    client: {
      tabs: {
        live: 'Live & Equipments',
        notifs: 'WhatsApp & Email',
        invoices: 'Invoices & PDF',
        ai: 'DimaAI & Plan',
        trace: 'Traceability',
      },
      smtpActive: 'Real SMTP + WhatsApp Active',
      smtpDemo: 'WhatsApp (wa.me) + Built-in Test Inbox',
      bannerNormalTitle: 'STEG Grid Nominal (230V) — Cabinet in Active Standby',
      bannerNormalSub: '365-day surge protection active · Ready for <20 ms battery switchover.',
      bannerSurgeTitle: '265V SURGE BLOCKED — Critical Equipment Protected',
      bannerSurgeSub: 'Peak transient clamped safely before reaching compressors. Click Restore Grid.',
      bannerOutageTitle: 'BACKUP MODE ACTIVE — STEG Cut Bridged (14 ms Transfer)',
      btnOutage: '⚡ Simulate STEG Outage',
      btnSurge: '🛡️ Simulate 265V Surge',
      btnAi: '🤖 Trigger DimaAI Alert',
      btnRestore: '✓ Restore STEG Grid',
      kpis: {
        load: 'Active Load',
        battery: 'LiFePO4 Charge',
        protections: 'Outages / Surges Blocked',
        aiSavings: 'Validated AI Savings',
        autonomyPrefix: 'Current autonomy:',
      },
      approvalsTitle: 'Pending Remote Load-Shedding Approvals',
      approveBtn: '✓ Approve Turn-Off',
      rejectBtn: 'Keep Running',
      openTokenLink: 'Open Approval Page',
      openWhatsappLink: 'Open in WhatsApp',
      equipmentsTitle: 'Connected Site Equipments',
      addEqTitle: 'Add Equipment to SQLite',
      eqNamePlaceholder: 'e.g. Pastry Display Fridge #2…',
      eqPowerLabel: 'Power (kW)',
      eqVitalLabel: 'Priority',
      eqVitalOpt: 'Vital (Always Protected)',
      eqNonVitalOpt: 'Non-Priority (Sheddable)',
      eqAddBtn: 'Add Equipment',
      vitalTag: 'Vital Protected',
      nonVitalTag: 'Non-Priority',
      offTag: 'OFF',
      notifsTitle: 'Dispatched WhatsApp & Email Alerts',
      notifsEmpty: 'No notifications recorded yet. Trigger an outage or invoice!',
      invoicesTitle: 'Monthly Invoices & Value Reports',
      generateInvoiceBtn: 'Generate & Send Invoice (HT + 19% TVA)',
      viewPdfBtn: 'View / Print PDF',
      aiSimTitle: 'DimaAI Annual Loss & Savings Estimator',
      aiBillLabel: 'Monthly STEG Bill (DT)',
      aiDevicesLabel: 'Non-Vital Controllable Equipments',
      aiCutsLabel: 'STEG Outages / Month',
      aiAnnualLabel: 'Estimated Annual Value',
      profileTitle: 'Subscription & WhatsApp Settings',
      profilePhone: 'WhatsApp Number',
      profilePack: 'BaaS Pack',
      profileCycle: 'Billing Cycle',
      cycleAnnual: 'Annual Commitment',
      cycleMonthly: 'Monthly',
      profileSaveBtn: 'Save Changes',
      traceTitle: 'Site Audit & Traceability Log',
      exportCsvBtn: 'Export CSV',
    },
    admin: {
      tabs: {
        fleet: 'Client Fleet',
        billing: 'Invoices & Dispatches',
        trace: 'Global Traceability',
      },
      kpis: {
        clients: 'Active BaaS Sites',
        mrr: 'Live Fleet MRR',
        outages: 'Active Outages / Pending Approvals',
        surges: 'Total Surges Blocked',
      },
      fleetTitle: 'Supervised Sfax Establishments',
      actions: {
        outage: '⚡ Cut',
        ai: '🤖 AI Alert',
        invoice: '📄 Invoice',
        restore: '✓ Restore',
      },
      invoicesTitle: 'Issued Invoices',
      dispatchesTitle: 'Recent WhatsApp & Email Dispatches',
      traceTitle: 'Global System Audit Log',
      exportCsvBtn: 'Export Full CSV',
    },
  },
  fr: {
    navPill: 'Portail Client & Admin',
    gateway: {
      eyebrow: '09B · Portail Opérationnel Full-Stack',
      headline: 'Accédez au Portail Live DimaEnergy.',
      subhead:
        'Propulsé directement par le backend Flask + SQLite : simulez des coupures STEG (14 ms), approuvez l’arrêt des équipements non prioritaires par lien WhatsApp/Email, gérez vos appareils, éditez des factures PDF (TVA 19 %) et exportez la traçabilité.',
      statusOnline: 'Backend Flask & SQLite Actif (:5000)',
      statusOffline: 'Backend Inactif — Lancez start-all.bat ou python backend/app.py',
      openPortalCta: 'Ouvrir le Portail Complet',
      createAccountCta: 'Créer un Compte Client',
      demoAccountsTitle: 'Comptes Démo Sfax Instantanés (Connexion 1-Clic)',
      accounts: [
        {
          key: 'dammak',
          role: 'Client',
          name: 'Pâtisserie Dammak',
          email: 'dammak@sfax.tn',
          pack: 'Pack Pro · 10,24 kWh',
          detail: 'Chambres froides, vitrines, caisses POS & clim délestable',
        },
        {
          key: 'omega',
          role: 'Client',
          name: 'Salle de sport Omega',
          email: 'omega@sfax.tn',
          pack: 'Pack Pro · 10,24 kWh',
          detail: 'Tapis cardio, contrôle d’accès & chauffe-eau vestiaires',
        },
        {
          key: 'borjdhiafa',
          role: 'Client',
          name: 'Hôtel Borj Dhiafa',
          email: 'borjdhiafa@sfax.tn',
          pack: 'Pack Intense · 15,36 kWh',
          detail: 'Réception PMS, froid cuisine & façade secondaire',
        },
        {
          key: 'admin',
          role: 'Admin',
          name: 'DimaEnergy Ops Sfax',
          email: 'admin@dimaenergy.tn',
          pack: 'Supervision Flotte',
          detail: 'MRR temps réel, coupures/alertes IA à distance & CSV',
        },
      ],
      featuresList: [
        {
          title: 'Gestion des Équipements',
          detail: 'Ajoutez, basculez Vital vs Non-prioritaire et visualisez l’autonomie recalculée en direct.',
        },
        {
          title: 'Approbations WhatsApp & Email',
          detail: 'Déclenchez une coupure ou alerte IA pour générer un lien /approve/<token> et lien wa.me.',
        },
        {
          title: 'Factures PDF & Traçabilité CSV',
          detail: 'Émettez des factures officielles HT + TVA 19 % (/invoice/<id>) et exportez l’audit SQLite.',
        },
      ],
    },
    shell: {
      backToSite: '← Retour Vitrine',
      largeText: 'Texte A+',
      logout: 'Déconnexion',
      rolePublic: 'PORTAIL',
      roleClient: 'PORTAIL CLIENT',
      roleAdmin: 'ADMIN OPS SFAX',
      backendOfflineTitle: 'Backend Flask Hors Ligne',
      backendOfflineHint:
        'Lancez `python app.py` dans `E:\\Dima energy\\backend` ou double-cliquez sur `start-all.bat` pour activer SQLite, les approbations et les factures PDF.',
    },
    auth: {
      clientTitle: 'Portail Client · Entreprise',
      adminTitle: 'Administration · Équipe Sfax',
      tabLogin: 'Connexion',
      tabSignup: 'Créer un compte',
      emailLabel: 'Email',
      passwordLabel: 'Mot de passe',
      loginClientBtn: 'Accéder au Portail Client',
      loginAdminBtn: 'Connexion Admin Opérations',
      quickDemoTitle: 'Connexion Démo Sfax en 1 Clic',
      quickAdminBtn: 'Connexion Admin 1-Clic (admin@dimaenergy.tn)',
      signupFields: {
        fullName: 'Nom du gérant',
        businessName: 'Nom de l’établissement',
        businessType: 'Secteur',
        city: 'Ville',
        phone: 'Téléphone WhatsApp',
        pack: 'Pack choisi',
        password: 'Mot de passe (min 4 car.)',
        submitBtn: 'Créer le Compte SQLite',
      },
      adminNote:
        'Supervisez tous les établissements à Sfax, suivez le MRR en direct, déclenchez des scénarios à distance et exportez la traçabilité globale.',
    },
    client: {
      tabs: {
        live: 'Suivi & Équipements',
        notifs: 'WhatsApp & Email',
        invoices: 'Factures & PDF',
        ai: 'IA & Abonnement',
        trace: 'Traçabilité',
      },
      smtpActive: 'SMTP Réel + WhatsApp Actifs',
      smtpDemo: 'WhatsApp (wa.me) + Boîte Email Test',
      bannerNormalTitle: 'Réseau STEG Normal (230V) — Armoire en veille active',
      bannerNormalSub: 'Protection surtensions 365 j/an active · Prête à basculer en <20 ms.',
      bannerSurgeTitle: 'SURTENSION 265V BLOQUÉE — Équipements indemnes',
      bannerSurgeSub: 'Le pic a été filtré avant vos compresseurs. Cliquez sur Rétablir STEG.',
      bannerOutageTitle: 'MODE SECOURS ACTIF — Coupure STEG (Relais 14 ms)',
      btnOutage: '⚡ Simuler Coupure STEG',
      btnSurge: '🛡️ Simuler Surtension 265V',
      btnAi: '🤖 Déclencher Alerte DimaAI',
      btnRestore: '✓ Rétablir STEG',
      kpis: {
        load: 'Charge Active',
        battery: 'Charge LiFePO4',
        protections: 'Coupures / Surtensions',
        aiSavings: 'Économies IA Validées',
        autonomyPrefix: 'Autonomie actuelle :',
      },
      approvalsTitle: 'Demandes d’Arrêt à Distance en Attente',
      approveBtn: '✓ Approuver l’arrêt',
      rejectBtn: 'Garder allumé',
      openTokenLink: 'Ouvrir Page Validation',
      openWhatsappLink: 'Ouvrir dans WhatsApp',
      equipmentsTitle: 'Équipements Connectés du Site',
      addEqTitle: 'Ajouter un Équipement',
      eqNamePlaceholder: 'ex. Vitrine Réfrigérée #2…',
      eqPowerLabel: 'Puissance (kW)',
      eqVitalLabel: 'Priorité',
      eqVitalOpt: 'Vital (Toujours protégé)',
      eqNonVitalOpt: 'Non-prioritaire (Délestable)',
      eqAddBtn: 'Ajouter l’équipement',
      vitalTag: 'Vital protégé',
      nonVitalTag: 'Non-prioritaire',
      offTag: 'Éteint',
      notifsTitle: 'Alertes WhatsApp & Email Envoyées',
      notifsEmpty: 'Aucune notification encore envoyée. Simulez une coupure ou facture !',
      invoicesTitle: 'Factures Mensuelles & Rapports',
      generateInvoiceBtn: 'Générer & Envoyer Facture (HT + TVA 19%)',
      viewPdfBtn: 'Voir / Imprimer PDF',
      aiSimTitle: 'Simulateur d’Économies Annuelles DimaAI',
      aiBillLabel: 'Facture STEG mensuelle (DT)',
      aiDevicesLabel: 'Équipements non vitaux pilotables',
      aiCutsLabel: 'Coupures STEG / mois',
      aiAnnualLabel: 'Valeur Annuelle Estimée',
      profileTitle: 'Profil & Abonnement',
      profilePhone: 'Numéro WhatsApp',
      profilePack: 'Pack BaaS',
      profileCycle: 'Cycle de facturation',
      cycleAnnual: 'Engagement Annuel',
      cycleMonthly: 'Mensuel',
      profileSaveBtn: 'Enregistrer',
      traceTitle: 'Journal de Traçabilité du Site',
      exportCsvBtn: 'Exporter CSV',
    },
    admin: {
      tabs: {
        fleet: 'Flotte Clients',
        billing: 'Factures & Envois',
        trace: 'Traçabilité Globale',
      },
      kpis: {
        clients: 'Sites BaaS Actifs',
        mrr: 'MRR Flotte Direct',
        outages: 'Coupures Actives / Approbations',
        surges: 'Total Surtensions Bloquées',
      },
      fleetTitle: 'Établissements Supervisés à Sfax',
      actions: {
        outage: '⚡ Coupure',
        ai: '🤖 Alerte IA',
        invoice: '📄 Facture',
        restore: '✓ Rétablir',
      },
      invoicesTitle: 'Factures Émises',
      dispatchesTitle: 'Envois WhatsApp & Email Récents',
      traceTitle: 'Journal d’Audit Global',
      exportCsvBtn: 'Exporter CSV Global',
    },
  },
};

