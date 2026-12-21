import { page, p, h, list, steps, checks, note, table, fill, lines, tool, letter, contacts, sources, legal } from './template.js';

export default {
  slug: 'entrepreneurs', file: 'guide-entrepreneurs.pdf', short: 'Guide entrepreneur', docTitle: 'Entrepreneur : lancer et piloter son activité à La Réunion | Les Ateliers Financiers',
  title: 'Lancer et piloter son entreprise',
  subtitle: 'Prix, trésorerie, financement, impayés : les bases financières pour entreprendre à La Réunion.',
  theme: { accent: '#0F4C5C', on: '#FBF6EC', tint: '#D7E8EA', cover: '#0F4C5C', coverInk: '#FBF6EC', art: '#5FB3BF', dot: '#F2B134', size: 47 },
  introTitle: "L'essentiel en une minute",
  intro: list([
    "<b>Le chiffre d'affaires n'est pas votre salaire.</b> Il reste à payer les achats, les charges et les cotisations.",
    "<b>Une entreprise s'arrête quand elle n'a plus de trésorerie,</b> même si elle a des clients.",
    '<b>Les cotisations sont réduites à La Réunion,</b> surtout les deux premières années.',
    '<b>Un compte séparé dès le premier jour</b> évite beaucoup de problèmes.',
    "<b>Aux premiers signes de difficulté, parlez-en.</b> Les solutions existent surtout avant la crise.",
  ]),
  pages: [
    page('Outil : mon projet en sept questions', p("Répondez en une phrase. Une case vide n'est pas un échec : c'est votre prochaine recherche.") + lines([
      "1. Qu'est-ce que je vends, exactement ?", '2. À qui ? Où sont ces clients sur l\'île ?', '3. Qui le propose déjà, et à quel prix ?', '4. Combien me coûte une vente ?',
      '5. De combien ai-je besoin pour démarrer ?', '6. Combien de mois puis-je tenir sans me payer ?', '7. Qui peut relire mon projet ?',
    ])),
    page('La micro-entreprise à La Réunion', p("C'est le régime le plus simple : pas de chiffre d'affaires, pas de cotisations. Mais il faut <b>déclarer chaque mois ou chaque trimestre, même à zéro</b>.") +
      table(['Cotisations, en % du chiffre d\'affaires encaissé', 'Jusqu\'à la fin du 7e trimestre', 'Puis jusqu\'à la fin de la 3e année', 'Ensuite'], [
        ['Vente de marchandises', '2,1 %', '6,2 %', '8,2 %'], ['Services artisanaux et commerciaux', '3,6 %', '10,6 %', '14,2 %'], ['Services libéraux', '4,3 %', '12,8 %', '17,1 %'], ['Libéral réglementé (Cipav)', '7,8 %', '11,6 %', '15,5 %'],
      ]) + p("S'ajoute la contribution à la formation, de 0,1 % à 0,3 %. L'impôt sur le revenu se paie à part.") +
      note('Le piège de la troisième année', "Vos cotisations peuvent tripler au 8e trimestre. Intégrez-le dans vos prix dès le départ.") +
      tool('/outils.html#micro', 'Mes cotisations à La Réunion', "Estimez ce qu'il reste après cotisations.")),
    page("Plafonds et inscription", h('Les plafonds de 2026') + p("<b>203 100 €</b> par an pour la vente, <b>83 600 €</b> pour les services. On sort du régime après deux années de dépassement de suite.") +
      h("S'inscrire") + p("Uniquement sur le guichet unique des entreprises, tenu par l'INPI. Méfiez-vous des courriers d'allure officielle qui réclament un paiement après l'inscription.") +
      h('Un régime simple, mais pas toujours avantageux') + p("Les cotisations se calculent sur ce que vous encaissez, <b>sans déduire vos dépenses réelles</b>. Avec beaucoup d'achats, de matériel ou de loyer, un autre statut peut coûter moins cher. Un expert-comptable ou une chambre consulaire peut comparer avec vos chiffres.") +
      h('Avant de vous inscrire') + checks(["J'ai vérifié si mon métier exige un diplôme, une carte ou une autorisation.", "Je sais quelles assurances sont obligatoires pour mon activité.", "J'ai fait le point avec France Travail si je touche une allocation.", "J'ai choisi entre déclaration mensuelle et trimestrielle.", 'Mon loyer, mon bail ou ma copropriété autorise mon activité à domicile.'])),
    page('Créer en étant au chômage', p("Si vous touchez l'allocation chômage, deux options existent. <b>Le choix est important :</b> faites la simulation avec votre conseiller France Travail avant de vous inscrire.") +
      table(['', 'Garder l\'allocation', 'Recevoir un capital (Arce)'], [
        ['<b>Principe</b>', "L'allocation continue chaque mois, en partie, selon vos revenus d'activité", '60 % des droits restants, en deux versements'],
        ['<b>Versement</b>', 'Tous les mois', "La moitié au démarrage, l'autre six mois après si l'activité continue"],
        ['<b>Plutôt adapté si</b>', 'Les revenus vont mettre du temps à venir', 'Vous devez investir dès le départ'],
        ['<b>À savoir</b>', 'Il faut déclarer ses revenus chaque mois', "Il faut avoir obtenu l'Acre. Ce capital ne valide pas de trimestre de retraite"],
      ]) +
      h("L'Acre, une exonération sur demande") + p("La demande se fait <b>au plus tard 60 jours après le début d'activité</b>. Pour une micro-entreprise créée depuis le 1er juillet 2026, la réduction est de 25 %, contre 50 % avant.") +
      note('Demandez à l\'Urssaf', "Les taux de la page 4 sont déjà réduits pour La Réunion. Faites-vous confirmer par écrit ce que l'Acre change dans votre cas.")),
    page('Fixer un prix qui fait vivre', p('Un bon prix couvre trois choses : ce que coûte la vente, les charges fixes, et votre revenu.') +
      h('Exemple fictif : un objet vendu 30 €') + table(null, [['Prix de vente hors taxes', '30 €'], ['Matières, emballage, livraison', '− 12 €'], { total: true, cells: ['Marge sur chaque vente', '18 €'] }]) +
      p("Avec 900 € de charges fixes par mois, il faut vendre <b>50 objets (900 ÷ 18)</b> pour ne rien perdre. À ce stade, vous ne vous êtes pas encore payé. Pour dégager 1 200 € de plus, il en faut <b>117</b>.") +
      h('Mon calcul') + fill(['Pour une vente', 'Montant'], ['Prix de vente', 'Coût direct de la vente', ['Marge (prix moins coût)', true], 'Charges fixes du mois', ['Ventes à réaliser (charges ÷ marge)', true]]) +
      tool('/outils.html#prix', 'Mon prix de vente', 'Avec les coûts, la marge et la TVA à 8,5 %.') + p('Vous vendez votre temps ? Utilisez plutôt le <a href="https://les-ateliers-financiers.netlify.app/outils.html#tjm">calcul du tarif journalier minimum</a>.')),
    page('La trésorerie, votre oxygène', p("Vous vendez 3 000 € en janvier, payés en mars. Le loyer et les fournisseurs, eux, tombent en janvier. <b>L'entreprise est rentable, et pourtant le compte est vide.</b>") +
      fill(['Mon plan de trésorerie', 'Mois 1', 'Mois 2', 'Mois 3', 'Mois 4'], ['Solde de départ', '+ Clients encaissés', '− Fournisseurs', '− Charges fixes', '− Cotisations, impôts', '− Mon revenu', ['= Solde de fin', true]]) +
      p('Reportez le solde de fin dans le mois suivant. <b>Un solde négatif prévu dans trois mois se règle.</b>') +
      h('Quatre leviers') + list(['Demander un acompte à la commande.', 'Facturer le jour même de la livraison.', 'Négocier un délai avec les fournisseurs.', 'Mettre les cotisations de côté à chaque encaissement.']) +
      tool('/outils.html#tresorerie', 'Ma trésorerie sur 12 mois', "Visualisez l'effet des délais de paiement.")),
    page('Se faire payer à temps', p("Entre professionnels, le délai est de <b>30 jours</b> si rien n'est prévu. Un contrat peut aller en général jusqu'à 60 jours après la facture. En cas de retard, des pénalités sont dues sans relance préalable, plus <b>40 € de frais de recouvrement</b> par facture. Ces mentions doivent figurer sur vos factures.") +
      steps([['Avant l\'échéance', 'Un message simple pour confirmer que la facture est bien arrivée.'], ['Un jour après', 'Un appel. Souvent, il suffit.'], ['Une semaine après', 'Une relance écrite, comme ci-dessous.'], ['Ensuite', 'Une mise en demeure en recommandé, puis le tribunal : la procédure d\'injonction de payer est faite pour cela.']]) +
      h('Modèle de relance') + letter(p('Bonjour,') + p("Sauf erreur de ma part, la facture n° …… du …… d'un montant de …… € est arrivée à échéance le …… et reste impayée.") + p("Merci de la régler avant le …… ou de m'indiquer la date prévue. Je rappelle que des pénalités de retard et une indemnité de 40 € sont applicables.") + p("Si un problème explique ce retard, appelez-moi : nous trouverons une solution.")) ),
    page('Financer son démarrage', p('Les financements se complètent. Un apport ou un prêt d\'honneur aide souvent à convaincre une banque.') + table(['Solution', 'Ce qu\'il faut savoir'], [
        ['<b>Apport personnel</b>', "Gardez toujours une réserve pour vivre. N'y mettez pas toute votre épargne."],
        ["<b>Prêt d'honneur</b>", "Prêt personnel à taux zéro, sans garantie. Initiative Réunion Entreprendre annonce 3 000 à 25 000 € : montants à confirmer auprès d'elle."],
        ['<b>Microcrédit</b>', "L'Adie prête jusqu'à 15 000 € quand la banque ne suit pas. Ce n'est pas gratuit : comparez le TAEG et prévoyez un garant pour la moitié."],
        ['<b>Prêt bancaire</b>', "La banque regarde votre apport, vos prévisions et votre connaissance du métier."],
        ['<b>Aides publiques</b>', "Région, Département, chambres consulaires : demandez avant d'engager la dépense."],
      ]) + h('Avant le rendez-vous') + checks(['Mon projet tient sur une page.', "J'ai un prévisionnel prudent, avec un scénario où je vends moins.", "J'ai mes devis et mes trois derniers relevés de compte.", 'Je sais dire combien je demande, et pourquoi.']) +
      tool('/simulation-credit-professionnel/', 'Crédit professionnel', 'Échéances, coût total et capacité de remboursement.')),
    page('Séparer, facturer, anticiper', h('Un compte pour l\'entreprise') + p("Le compte dédié est obligatoire pour les commerçants. En micro-entreprise, il le devient pour tous après <b>deux années de suite au-dessus de 10 000 €</b> de chiffre d'affaires. Ouvrez-le dès le départ : un compte courant séparé peut suffire si la banque l'accepte.") +
      h('Se verser un revenu régulier') + p("Fixez un montant et virez-le à date fixe. Le bon mois sert à remplir la réserve, pas à doubler les dépenses.") +
      h('La facture électronique') + list(['<b>Depuis le 1er septembre 2026</b>, toutes les entreprises concernées doivent pouvoir recevoir des factures électroniques.', '<b>Le 1er septembre 2027</b>, les PME et micro-entreprises devront aussi en émettre.', "La Réunion est dans la réforme. Choisissez votre plateforme sans attendre, à partir de la liste d'impots.gouv.fr."]) +
      h('Chaque fin de mois, en 30 minutes') + checks(["Je pointe ce qui est entré et ce qui est sorti.", 'Je relance les factures en retard.', 'Je mets de côté cotisations et impôts.', 'Je mets à jour ma trésorerie sur trois mois.'])),
    page('Quand ça se complique', p('Plus vous en parlez tôt, plus il existe de solutions.') +
      h('Les signes à prendre au sérieux') + checks(['Je paie les charges avec le découvert, tous les mois.', "Je repousse l'Urssaf ou les impôts.", "J'utilise mon argent personnel pour les fournisseurs.", "Je n'ouvre plus le courrier."]) +
      h('Que faire') + steps([
        ["Demander un délai à l'Urssaf", 'En ligne, dans la messagerie. Continuez à déclarer, même sans pouvoir payer.'],
        ['Saisir la médiation du crédit', "Une banque refuse ou retire un financement ? C'est gratuit et confidentiel : 0262 90 71 00, à l'IEDOM."],
        ['Demander un mandat ad hoc ou une conciliation', 'Un professionnel nommé par le tribunal vous aide à négocier, de façon confidentielle.'],
        ['Respecter le délai de 45 jours', "Si l'entreprise ne peut plus payer ses dettes avec l'argent disponible, il faut demander l'ouverture d'une procédure au tribunal dans les 45 jours."],
      ]) + note('Vous passez avant votre entreprise', "Trop lourd à porter ? Appelez le 3114, gratuit, jour et nuit. L'association Apesa soutient aussi les entrepreneurs.")),
    page('Mes contacts', contacts([
        ['IEDOM, correspondant TPE-PME', '0262 90 71 00', 'tpe974@iedom.fr'], ['Urssaf, micro-entreprise', 'autoentrepreneur.urssaf.fr', 'Déclarer, payer, demander un délai'],
        ['Guichet unique', 'procedures.inpi.fr', 'Créer, modifier, fermer'], ['CCI Réunion', 'reunion.cci.fr', 'Commerce, industrie, services'], ['Chambre de métiers', 'artisanat.fr', 'Artisans : annuaire des chambres'],
        ['Adie', '0 969 328 110', 'Microcrédit et accompagnement'], ['Initiative Réunion Entreprendre', "6 bis route de Savannah, Saint-Paul", "Prêt d'honneur"], ['Conseillers Entreprises', 'conseillers-entreprises.service-public.gouv.fr', 'Service public : un conseiller vous rappelle'],
      ]) + h('Mes deux prochaines actions') + lines(['Cette semaine', 'Ce mois-ci'])),
    page('Sources', sources([
      ["Bpifrance Création : régime social en outre-mer (janvier 2026)", 'https://bpifrance-creation.fr/encyclopedie/aides-a-creation-a-reprise-dentreprise/aides-outre-mer/regime-social-du-chef'],
      ['Service Public : plafonds de la micro-entreprise', 'https://entreprendre.service-public.gouv.fr/vosdroits/F32353?lang=fr'],
      ["Service Public : réforme de l'Acre en 2026", 'https://entreprendre.service-public.gouv.fr/actualites/A18795?lang=fr'],
      ["Service Public : aide à la création d'entreprise (Arce)", 'https://www.service-public.gouv.fr/particuliers/vosdroits/F15252?lang=fr'],
      ['Service Public : délais de paiement et pénalités', 'https://entreprendre.service-public.gouv.fr/vosdroits/F23211?lang=fr'],
      ['Service Public : compte bancaire du micro-entrepreneur', 'https://entreprendre.service-public.gouv.fr/vosdroits/F35991?lang=fr'],
      ['Service Public : facturation électronique', 'https://entreprendre.service-public.gouv.fr/actualites/A15683'],
      ['Infogreffe : microcrédit de l\'Adie', 'https://mesaidespubliques.infogreffe.fr/aides/micro-credit-pour-creation-developpement-entreprises'],
      ["Les-aides.fr : prêt d'honneur Initiative Réunion (fiche de 2021)", 'https://les-aides.fr/aide/aFX9/initiative-reunion-entreprendre/pret-d-honneur-creation.html'],
      ['Banque de France : médiation du crédit', 'https://www.banque-france.fr/fr/a-votre-service/entreprises/mediation-credit'],
      ['Service Public : qui aide les entreprises en difficulté', 'https://entreprendre.service-public.gouv.fr/vosdroits/F38670'],
      ["Service Public : délai de paiement à l'Urssaf", 'https://entreprendre.service-public.gouv.fr/vosdroits/F38674'],
      ['Service Public : redressement judiciaire', 'https://www.service-public.gouv.fr/entreprendre/vosdroits/F22314'],
      ['INPI : créer en tant que micro-entrepreneur', 'https://www.inpi.fr/realiser-demarches/formalites-dentreprises/creer-en-tant-que-micro-entrepreneur'],
    ]) + legal),
  ],
};
