// Configuration des 6 compétences BTS SIO SISR avec couleurs
const COMPETENCES = {
  'patrimoine': {
    nom: 'Gérer le patrimoine informatique',
    display: 'Gérer le patrimoine informatique',
    couleur: '#2563EB',
    bg: '#DBEAFE',
    border: '#3B82F6'
  },
  'incidents': {
    nom: 'Répondre aux incidents et demandes d\'assistance et d\'évolution',
    display: 'Répondre aux incidents et demandes',
    couleur: '#059669',
    bg: '#D1FAE5',
    border: '#10B981'
  },
  'presence': {
    nom: 'Développer la présence en ligne de l\'organisation',
    display: 'Développer la présence en ligne',
    couleur: '#DC2626',
    bg: '#FEE2E2',
    border: '#EF4444'
  },
  'projet': {
    nom: 'Travailler en mode projet',
    display: 'Travailler en mode projet',
    couleur: '#D97706',
    bg: '#FEF3C7',
    border: '#FBBF24'
  },
  'utilisateurs': {
    nom: 'Mettre à disposition des utilisateurs un service informatique',
    display: 'Mettre à disposition des utilisateurs un service',
    couleur: '#7C3AED',
    bg: '#EDE9FE',
    border: '#A78BFA'
  },
  'developpement': {
    nom: 'Organiser son développement professionnel',
    display: 'Organiser son développement professionnel',
    couleur: '#0891B2',
    bg: '#CFFAFE',
    border: '#06B6D4'
  }
};

// Associations des stages et projets avec les compétences
const STAGES_COMPETENCES = {
  'stage-ltc-2': ['patrimoine', 'utilisateurs'],
  'stage-ltc-1': ['patrimoine', 'incidents', 'utilisateurs', 'developpement']
};

const PROJETS_COMPETENCES = {
  'egnaro': ['patrimoine', 'presence', 'projet', 'utilisateurs', 'developpement'],
  'geltram': ['patrimoine', 'incidents', 'projet', 'utilisateurs', 'developpement'],
  'gsb': ['patrimoine', 'presence', 'incidents', 'projet', 'utilisateurs', 'developpement'],
  'virtualisation-ha': ['patrimoine', 'incidents', 'developpement'],
  'securite-vlan': ['patrimoine', 'incidents', 'developpement']
};

const CERTIFICATIONS_COMPETENCES = {
  'pix': ['developpement'],
  'linux': ['developpement'],
  'cybersecurity': ['developpement'],
  'anssi': ['developpement']
};

// Explications pour les associations (pages détails)
const COMPETENCES_EXPLICATIONS = {
  'stage-ltc-2': {
    'patrimoine': 'Supervision NCM des configurations réseau et gestion du parc GLPI',
    'utilisateurs': 'Support infrastructure et service GLPI pour les techniciens'
  },
  'stage-ltc-1': {
    'patrimoine': 'Maintenance et mise à jour OS de 30 tablettes',
    'incidents': 'Support utilisateur et dépannage matériel en service support',
    'utilisateurs': 'Déploiement du PC kiosk pour consultation publique',
    'developpement': 'Apprentissage Bash et Linux pour l\'automatisation'
  },
  'egnaro': {
    'patrimoine': 'Architecture réseau avec VLANs et segmentation IP',
    'presence': 'Déploiement d\'un serveur web Apache pour site interne',
    'projet': 'Atelier professionnel : structure d\'équipe et cahier des charges',
    'utilisateurs': 'Services DNS, DHCP, Web et Wi-Fi pour utilisateurs',
    'developpement': 'Scripting Python pour automatisation web'
  },
  'geltram': {
    'patrimoine': 'Architecture Active Directory, GLPI/OCS, VLANs, pfSense, FOG, Proxmox',
    'incidents': 'Ticketing GLPI pour gestion des demandes et incidents',
    'projet': 'Atelier professionnel structurant : refonte infrastructure',
    'utilisateurs': 'Services AD, DHCP, DNS, support par ticketing, fichiers, WSUS',
    'developpement': 'Apprentissage complet AD, pfSense, GLPI/OCS, Proxmox'
  },
  'gsb': {
    'patrimoine': 'Défense en profondeur, double pare-feu, IPS, cluster HA, DMZ',
    'presence': 'Cluster de serveurs web avec load balancing',
    'incidents': 'SIEM (Wazuh/Zabbix) pour analyse incidents et supervision',
    'projet': 'Atelier structurant semestres 3-4 : architecture haute dispo',
    'utilisateurs': 'Services web, AD, HA garantissant continuité de service',
    'developpement': 'PowerShell, automatisation, SIEM, défense en profondeur'
  }
};

// Fonction pour obtenir les compétences en HTML
function getCompetencesHTML(competenceKeys) {
  if (!competenceKeys || competenceKeys.length === 0) return '';

  return '<div class="competences-pills">' +
    competenceKeys.map(key => {
      const comp = COMPETENCES[key];
      if (!comp) return '';
      return `<span class="pill pill-${key}" title="${comp.nom}" style="background-color: ${comp.bg}; border-color: ${comp.border}; color: ${comp.couleur};">
        ${comp.display}
      </span>`;
    }).join('') +
    '</div>';
}

// Fonction pour injecter les pastilles dans les stages et projets
function injectCompetences() {
  // Pour les stages
  Object.entries(STAGES_COMPETENCES).forEach(([id, keys]) => {
    const article = document.querySelector(`[data-stage-id="${id}"]`);
    if (article) {
      const row = article.querySelector('.row');
      if (row) {
        const competencesHTML = getCompetencesHTML(keys);
        row.insertAdjacentHTML('afterend', competencesHTML);
      }
    }
  });

  // Pour les projets
  Object.entries(PROJETS_COMPETENCES).forEach(([id, keys]) => {
    const article = document.querySelector(`[data-project-id="${id}"]`);
    if (article) {
      const tags = article.querySelector('.project-tags');
      if (tags) {
        const competencesHTML = getCompetencesHTML(keys);
        tags.insertAdjacentHTML('afterend', competencesHTML);
      }
    }
  });

  // Pour les certifications
  Object.entries(CERTIFICATIONS_COMPETENCES).forEach(([id, keys]) => {
    const article = document.querySelector(`[data-cert-id="${id}"]`);
    if (article) {
      const row = article.querySelector('.row');
      if (row) {
        const competencesHTML = getCompetencesHTML(keys);
        row.insertAdjacentHTML('afterend', competencesHTML);
      }
    }
  });
}

// Fonction pour afficher les pastilles avec explications (pages détails)
function displayCompetencesWithExplain() {
  // Chercher l'élément de sidebar
  const sidebar = document.querySelector('.project-detail-sidebar');
  if (!sidebar) return;

  // Chercher le logo (premier enfant)
  const logoDiv = sidebar.firstElementChild;
  if (!logoDiv) return;

  // Déterminer l'ID du projet/stage
  const pageTitle = document.querySelector('h1')?.textContent || '';
  let resourceId = null;

  // Chercher dans les explications
  Object.keys(COMPETENCES_EXPLICATIONS).forEach(id => {
    if (pageTitle.includes(id.replace('stage-', '').replace('projet-', ''))) {
      resourceId = id;
    }
  });

  // Chercher par correspondance du titre
  if (!resourceId) {
    if (pageTitle.includes('LTC Lannion (2/2)')) resourceId = 'stage-ltc-2';
    else if (pageTitle.includes('LTC Lannion (1/2)')) resourceId = 'stage-ltc-1';
    else if (pageTitle.includes('EGNARO')) resourceId = 'egnaro';
    else if (pageTitle.includes('GELTRAM')) resourceId = 'geltram';
    else if (pageTitle.includes('GSB')) resourceId = 'gsb';
  }

  if (!resourceId || !COMPETENCES_EXPLICATIONS[resourceId]) return;

  const explications = COMPETENCES_EXPLICATIONS[resourceId];

  // Créer la section compétences
  const competencesSection = document.createElement('div');
  competencesSection.className = 'competences-detail-section';
  competencesSection.innerHTML = `
    <h3>Compétences BTS SIO</h3>
    <div class="competences-detail-list">
      ${Object.entries(explications).map(([competenceKey, explanation]) => {
        const comp = COMPETENCES[competenceKey];
        if (!comp) return '';
        return `
          <div class="competence-item">
            <span class="competence-badge" style="background-color: ${comp.bg}; border-color: ${comp.border}; color: ${comp.couleur};">
              ${comp.display}
            </span>
            <p class="competence-explain">${explanation}</p>
          </div>
        `;
      }).join('')}
    </div>
  `;

  // Créer un wrapper flex pour logo + compétences
  const topWrapper = document.createElement('div');
  topWrapper.className = 'logo-competences-wrapper';

  // Déplacer le logo dans le wrapper
  topWrapper.appendChild(logoDiv.cloneNode(true));
  logoDiv.remove();

  // Ajouter les compétences au wrapper
  topWrapper.appendChild(competencesSection);

  // Insérer le wrapper au début de la sidebar
  sidebar.insertBefore(topWrapper, sidebar.firstChild);
}

// Fonction pour remplacer la section "Compétences visées" par les pastilles (pages détails avec .project-detail-sidebar)
function replaceSidebarCompetences() {
  const pageTitle = document.querySelector('h1')?.textContent || '';
  let resourceId = null;

  // Déterminer l'ID du projet/stage basé sur le titre
  if (pageTitle.includes('LTC Lannion (2/2)')) resourceId = 'stage-ltc-2';
  else if (pageTitle.includes('LTC Lannion (1/2)')) resourceId = 'stage-ltc-1';
  else if (pageTitle.includes('EGNARO')) resourceId = 'egnaro';
  else if (pageTitle.includes('GELTRAM')) resourceId = 'geltram';
  else if (pageTitle.includes('GSB')) resourceId = 'gsb';

  if (!resourceId) return;

  // Obtenir les compétences appropriées
  const competenceKeys = STAGES_COMPETENCES[resourceId] || PROJETS_COMPETENCES[resourceId];
  if (!competenceKeys) return;

  // Trouver la section "Compétences visées"
  const sidebar = document.querySelector('.project-detail-sidebar');
  if (!sidebar) return;

  const headings = sidebar.querySelectorAll('h3');
  let competencesHeading = null;

  for (let h3 of headings) {
    if (h3.textContent.trim().includes('Compétences visées')) {
      competencesHeading = h3;
      break;
    }
  }

  if (!competencesHeading) return;

  // Récupérer la liste ul suivante
  let nextUl = competencesHeading.nextElementSibling;
  if (!nextUl || nextUl.tagName !== 'UL') return;

  // Créer le HTML des pastilles
  const pillsHTML = `<div class="competences-pills" style="margin-top: 10px;">
    ${competenceKeys.map(key => {
      const comp = COMPETENCES[key];
      if (!comp) return '';
      return `<span class="pill pill-${key}" title="${comp.nom}" style="background-color: ${comp.bg}; border-color: ${comp.border}; color: ${comp.couleur}; font-size: 0.8rem; padding: 4px 8px;">
        ${comp.display}
      </span>`;
    }).join('')}
  </div>`;

  // Remplacer la liste ul par les pastilles
  nextUl.outerHTML = pillsHTML;
}

// Fonction pour remplacer la section "Compétences visées" par les pastilles (pages détails avec structure .card/.grid)
function replaceCardCompetences() {
  const pageTitle = document.querySelector('h2')?.textContent || '';
  let resourceId = null;

  // Déterminer l'ID du projet basé sur le titre
  if (pageTitle.includes('Virtualisation')) resourceId = 'virtualisation-ha';
  else if (pageTitle.includes('Sécurité') && pageTitle.includes('VLAN')) resourceId = 'securite-vlan';

  if (!resourceId) return;

  // Obtenir les compétences appropriées
  const competenceKeys = PROJETS_COMPETENCES[resourceId];
  if (!competenceKeys) return;

  // Trouver l'article .card contenant "Compétences visées"
  const cards = document.querySelectorAll('.card');
  let competencesCard = null;

  for (let card of cards) {
    const h3 = card.querySelector('h3');
    if (h3 && h3.textContent.trim().includes('Compétences visées')) {
      competencesCard = card;
      break;
    }
  }

  if (!competencesCard) return;

  // Récupérer la liste ul
  const ul = competencesCard.querySelector('ul');
  if (!ul) return;

  // Créer le HTML des pastilles
  const pillsHTML = `<div class="competences-pills" style="margin-top: 10px;">
    ${competenceKeys.map(key => {
      const comp = COMPETENCES[key];
      if (!comp) return '';
      return `<span class="pill pill-${key}" title="${comp.nom}" style="background-color: ${comp.bg}; border-color: ${comp.border}; color: ${comp.couleur}; font-size: 0.8rem; padding: 4px 8px;">
        ${comp.display}
      </span>`;
    }).join('')}
  </div>`;

  // Remplacer la liste ul par les pastilles
  ul.outerHTML = pillsHTML;
}

// Exécuter au chargement
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    injectCompetences();
    replaceSidebarCompetences();
    replaceCardCompetences();
  });
} else {
  injectCompetences();
  replaceSidebarCompetences();
  replaceCardCompetences();
}
