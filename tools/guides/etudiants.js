import { page, p, h, list, steps, checks, note, table, fill, tool, contacts, sources, legal } from './template.js';

export default {
  slug: 'etudiants', file: 'guide-etudiants.pdf', short: 'Guide étudiant', docTitle: 'Étudiant : gérer son argent à La Réunion | Les Ateliers Financiers',
  title: 'Gérer son argent quand on est étudiant',
  subtitle: "Budget, aides, logement, job, arnaques : l'essentiel pour ses études à La Réunion ou en mobilité.",
  theme: { accent: '#F2B134', on: '#1B2430', tint: '#FBE8BE', cover: '#F2B134', coverInk: '#0A3540', art: '#0F4C5C', dot: '#FBF6EC', size: 45 },
  introTitle: "L'essentiel en une minute",
  intro: list([
    '<b>Fais ton budget au début du mois.</b> Dix minutes suffisent, avec le tableau page 4.',
    '<b>Demande tes aides tous les ans.</b> Bourse, Région et logement ne se renouvellent pas tout seuls.',
    '<b>Le repas à 1 € est ouvert à tous les étudiants</b> depuis mai 2026.',
    "<b>Ne prête jamais ton compte bancaire,</b> même contre de l'argent.",
    "<b>Tu es bloqué ?</b> Le Crous peut verser une aide d'urgence. Appelle tôt.",
  ]),
  pages: [
    page('Un budget en quatre lignes', p("Un budget répond à une seule question : <b>combien puis-je dépenser sans me mettre en difficulté ?</b>") +
      table(['Exemple fictif, par mois', 'Montant'], [
        ['Ce qui rentre : bourse 350 €, famille 150 €, job 280 €', '780 €'],
        ['Dépenses fixes : loyer après aide 290 €, transport 40 €, téléphone 35 €, assurance 15 €', '380 €'],
        ['Dépenses variables : courses 180 €, études et santé 50 €, sorties 80 €', '310 €'],
        { total: true, cells: ['Ce qui reste pour les imprévus', '90 €'] },
      ]) +
      h('Trois réflexes qui changent tout') +
      steps([
        ["Mets de côté dès que l'argent arrive", 'Même 10 €. Ce qui reste à la fin du mois est souvent zéro.'],
        ['Divise le reste par semaine', '260 € pour les courses et les sorties, cela fait environ 60 € par semaine.'],
        ['Prévois septembre', "La bourse est versée sur 10 mois et la rentrée coûte cher. Garde une petite réserve pour l'été."],
      ])),
    page('Outil : mon budget du mois', fill(['Ce qui rentre', 'Prévu', 'Réel'], ['Bourse et aides', 'Famille', 'Job', ['Total A', true]]) +
      fill(['Ce qui sort', 'Prévu', 'Réel'], ['Loyer, électricité, eau', 'Transport', 'Téléphone, abonnements', 'Courses et repas', 'Études et santé', 'Sorties', 'Paiements en plusieurs fois', ['Total B', true], ['Reste : A moins B', true]]) +
      tool('/outils.html#budget', 'Mon budget du mois', 'Le même tableau, avec les calculs automatiques.')),
    page('Les aides nationales', h('La bourse sur critères sociaux') +
      p("De <b>1 454 € à 6 335 € par an</b> en 2026-2027 selon l'échelon, sur 10 mois. Elle dépend surtout des revenus de tes parents. On la demande avec le dossier social étudiant, sur messervices.etudiant.gouv.fr. Pour 2026-2027, il fallait le remplir avant le 31 mai : pour la rentrée suivante, <b>surveille l'ouverture dès mars</b>.") +
      h("L'aide d'urgence du Crous") +
      p("En cas de coup dur, une assistante sociale du Crous peut étudier ta situation, même si tu n'es pas boursier. Numéro national : <b>0 806 000 278</b>.") +
      h('Le repas à 1 €') +
      p('Ouvert à tous les étudiants dans les restaurants du Crous depuis le 4 mai 2026, sans condition de revenus. Il faut un compte Izly actif. Un repas à 1 € par service.') +
      h('La CVEC') +
      p("<b>105 €</b> en 2026-2027. Les boursiers du Crous en sont exonérés. Devenu boursier après avoir payé ? Demande le remboursement avant le 31 mai 2027.") +
      h("La prime d'activité") + p("Tu travailles à côté de tes études ? Elle est possible à partir d'un certain niveau de salaire. Fais la simulation sur caf.fr.")),
    page('Les aides de La Réunion', p('La <b>Région</b> propose des aides aux étudiants de moins de 30 ans, sous conditions de ressources. Montants annoncés pour 2026-2027 :') +
      table(['Aide', 'Montant'], [
        ["<b>ARES</b>, études supérieures", "1 000 € à La Réunion, 1 500 € dans l'Hexagone, 4 000 € à l'étranger"],
        ['<b>API</b>, première installation', "1 500 € à La Réunion, 1 700 € dans l'Hexagone, 1 000 € à l'étranger"],
        ['<b>ARRPE</b>, prêt étudiant', "Intérêts et assurance, jusqu'à 3 675 €"],
        ['<b>ASPM</b>, stage en mobilité', '150 € par semaine, 8 semaines maximum'],
      ]) +
      note('Attention aux dates', "Selon les sources, les demandes ferment le 31 décembre 2026 ou le 31 janvier 2027. Ne prends pas de risque : appelle la Région au 0262 31 64 64. Certaines aides ne se cumulent pas avec la bourse du Crous.") +
      h('Et aussi') + list([
        '<b>Le Département</b> : aide aux étudiants, demande sur net-bourses.re.',
        "<b>LADOM</b> : le passeport mobilité études peut financer le billet d'avion si ta formation n'existe pas sur place. Un second aller-retour est possible en première année pour les nouveaux bacheliers.",
      ])),
    page('Se loger sans se faire piéger', steps([
      ['Calcule le coût d\'entrée', "Premier loyer, dépôt de garantie (un mois hors charges en location vide, deux mois au plus en meublé), assurance, ouverture de l'électricité."],
      ['Demande la garantie Visale', "Une caution gratuite, à demander sur visale.fr <b>avant de signer le bail</b>. Pour un étudiant de moins de 30 ans en outre-mer, elle couvre un loyer jusqu'à 840 € charges comprises sans condition de ressources."],
      ["Demande l'aide au logement tout de suite", 'Simulation et demande sur caf.fr dès ton entrée dans les lieux.'],
    ]) +
      note('Étudiant étranger hors Union européenne', "Depuis le 1er juillet 2026, l'aide au logement est en général réservée à ceux qui perçoivent une bourse sur critères sociaux. Il existe des exceptions, par exemple si tu travailles ou si tu es apprenti. Vérifie sur caf.fr.") +
      h('Avant de signer') + checks(["J'ai visité le logement, ou une personne de confiance l'a fait.", "Je n'ai rien versé avant la signature du bail.", "J'ai fait un état des lieux avec des photos."]) +
      tool('/outils.html#logement', 'Mon entrée dans un logement', 'Calcule la somme à réunir avant de déménager.')),
    page('Banque, découvert et paiements en plusieurs fois', p("<b>Le découvert est un crédit.</b> Tu paies des intérêts, et parfois une commission d'intervention : jusqu'à <b>8 € par opération et 80 € par mois</b>. Avec un petit budget, cela va très vite.") +
      h('Tu sens que ça va passer dans le rouge') + steps([
        ['Regarde les prélèvements à venir', 'Loyer, téléphone, abonnements : ce sont eux qui déclenchent les frais.'],
        ['Appelle ta banque avant, pas après', "Demande un geste ou un décalage. C'est plus facile avant l'incident."],
        ['Coupe un abonnement', "Un abonnement à 12 € oublié coûte 144 € par an."],
      ]) +
      h('Payer en 3 ou 4 fois') + p("C'est aussi un crédit, même sans frais. Le danger vient de l'addition : trois achats à 25 € par mois, cela fait 75 € en moins chaque mois. Note chaque échéance dans ton budget.") +
      tool('/outils.html#jour', 'Combien par jour', "Pour tenir jusqu'à la fin du mois.")),
    page('Job étudiant et impôts', p("<b>Bonne nouvelle :</b> si tu as 25 ans au plus au 1er janvier, les salaires de tes jobs étudiants sont exonérés d'impôt jusqu'à trois fois le Smic mensuel. Pour les revenus de 2025, cela faisait <b>5 405 €</b>. Seule la partie au-dessus est imposable.") +
      h('Seul ou avec tes parents ?') + p("Tu peux être rattaché au foyer fiscal de tes parents si tu as moins de 21 ans, ou moins de 25 ans si tu poursuis tes études. Ils gagnent une part ou une déduction, mais tes revenus imposables s'ajoutent aux leurs. Le simulateur d'impots.gouv.fr permet de comparer les deux solutions.") +
      h('Avant de commencer') + checks([
        "J'ai un contrat de travail écrit.", 'Je garde toutes mes fiches de paie, sans limite de temps.',
        'Je connais mon salaire <b>net</b>, celui qui arrive sur mon compte.', "J'ai vérifié que mes horaires laissent de la place aux cours et aux examens.",
      ]) + note('Pas de fiche de paie, pas de droits', "Un travail non déclaré ne compte ni pour le chômage, ni pour la retraite, et te laisse sans protection en cas d'accident.")),
    page('Emprunter pour ses études', p('Un prêt se rembourse toujours, diplôme ou pas.') +
      h("Le prêt étudiant garanti par l'État") + list([
        "Jusqu'à <b>20 000 €</b>, sans caution ni condition de ressources.", 'Il faut avoir moins de 28 ans et être inscrit dans le supérieur.',
        "L'État garantit 70 % du capital <b>à la banque</b>. Toi, tu dois tout rembourser.", 'La banque reste libre de refuser. Le nombre de prêts est limité chaque année.',
      ]) + p('La liste des banques participantes est sur service-public.gouv.fr.') +
      h('Quatre questions à poser à la banque') + steps([
        ['Quel est le TAEG ?', "C'est le seul taux qui compte tous les frais obligatoires. Compare toujours avec lui."],
        ['Combien vais-je rembourser au total, en euros ?'],
        ['Quand vais-je rembourser ?', 'Plus tard, c\'est souvent plus cher.'],
        ["L'assurance est-elle facultative ?", 'Combien coûte-t-elle, et que couvre-t-elle ?'],
      ]) + tool('/outils.html#credit', "Le vrai coût d'un crédit", 'Compare la mensualité et le total remboursé.')),
    page('Quatre arnaques qui visent les étudiants', steps([
      ['La « mule » bancaire', "On te propose de recevoir de l'argent et de le renvoyer contre une commission. C'est du blanchiment : jusqu'à 5 ans de prison et 375 000 € d'amende."],
      ['Le faux conseiller', "Il connaît ton nom et parle d'une fraude en cours. Raccroche et rappelle ta banque avec le numéro inscrit sur ta carte. Une banque ne demande jamais un code ni une validation par téléphone."],
      ['Le faux logement', 'Loyer très bas, propriétaire absent, virement demandé pour réserver. Pas de visite, pas de paiement.'],
      ['Le placement miracle', "Gain garanti et rapide, influenceur, crypto : si c'était vrai, personne ne te le vendrait en message privé. Vérifie les listes noires sur abe-infoservice.fr."],
    ]) + note("Trop tard, j'ai payé", "Appelle ta banque tout de suite pour faire opposition, garde les captures d'écran, puis dépose plainte. Le site 17cyber.gouv.fr t'oriente à toute heure. Transfère les SMS suspects au 33700.") + p("Se faire avoir n'a rien de honteux. Plus tu réagis vite, plus tu as de chances de limiter les pertes.")),
    page('Ma liste à cocher', h('Cette semaine') + checks(['Je remplis mon budget page 4.', "J'active mon compte Izly.", 'Je vérifie si une aide de la Région ou du Département me concerne.', "Je programme un virement d'épargne, même petit."]) +
      h('Mes contacts') + contacts([
        ['Crous Réunion-Mayotte', 'crous-reunionmayotte.fr', "Bourse, logement, service social"], ['Aides étudiantes', '0 806 000 278', 'Numéro national'],
        ['Région Réunion', '0262 31 64 64', 'bourses.region@cr-reunion.fr'], ['Département', 'net-bourses.re'], ['LADOM', 'ladom.fr', 'Mobilité hors de La Réunion'],
        ['Caf', 'caf.fr', "Aide au logement, prime d'activité"], ['Tu ne vas pas bien', '3114', "Prévention du suicide, gratuit, 24 h sur 24"],
      ])),
    page('Sources', sources([
      ['Service Public : bourse sur critères sociaux 2026-2027', 'https://www.service-public.gouv.fr/particuliers/actualites/A18239?lang=fr'],
      ['info.gouv.fr : repas à 1 euro pour tous les étudiants', 'https://www.info.gouv.fr/actualite/repas-a-1-euro-une-mesure-etendue-a-tous-les-etudiants'],
      ["etudiant.gouv.fr : solliciter une aide d'urgence", 'https://www.etudiant.gouv.fr/fr/solliciter-une-aide-d-urgence-361'],
      ['Sorbonne Université : CVEC 2026-2027', 'https://sciences.sorbonne-universite.fr/sites/default/files/media/2026-06/Presentation%20CVEC%202026-2027.pdf'],
      ['Euroguidance : allocation de première installation, Région Réunion', 'https://www.euroguidance-france.org/financer-sa-mobilite/bourses-regionales/reunion/allocation-premiere-installation-equipement-regional/'],
      ['Économie Matin : aides étudiantes régionales à La Réunion', 'https://www.economiematin.fr/?p=238577'],
      ['Académie de La Réunion : aides post-bac 2026', 'https://etab.ac-reunion.fr/lyc-sarda-garriga/wp-content/uploads/sites/98/2026/04/Aides-Post-bac.pdf'],
      ['Outremers360 : passeport mobilité études 2026', 'https://outremers360.com/bassin-atlantique-appli/ladom-lance-la-campagne-2026-du-passeport-mobilite-etudes-pour-les-etudiants-ultramarins'],
      ['Service Public : garantie Visale', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F18493'],
      ['Caf : aide au logement des étudiants étrangers', 'https://caf.fr/allocataires/actualites/actualites-nationales/apl-ce-qui-change-pour-certains-etudiants-partir-du-1er-juillet-2026'],
      ["Banque de France : plafonds des frais d'incidents", 'https://www.banque-france.fr/fr/a-votre-service/particuliers/connaitre-pratiques-bancaires-assurance/compte-frais/offre-clientele-fragile'],
      ['Service Public : impôt et jobs étudiants', 'https://www.service-public.gouv.fr/particuliers/actualites/A17332?lang=fr'],
      ["Service Public : rattachement d'un enfant majeur", 'https://www.service-public.gouv.fr/particuliers/vosdroits/F3085?lang=fr'],
      ["Service Public : prêt étudiant garanti par l'État", 'https://www.service-public.gouv.fr/particuliers/vosdroits/F986'],
      ['La finance pour tous : la fraude à la mule', 'https://www.lafinancepourtous.com/outils/questions-reponses/quest-ce-que-la-fraude-a-la-mule/'],
    ]) + legal),
  ],
};
