import { page, p, h, list, steps, checks, note, big, chart, timeline, table, fill, lines, tool, letter, contacts, sources, legal } from './template.js';

export default {
  slug: 'entrepreneurs', file: 'guide-entrepreneurs.pdf', short: 'Guide entrepreneur', docTitle: 'Entrepreneur : lancer et piloter son activité à La Réunion | Les Ateliers Financiers',
  title: 'Lancer et piloter son entreprise',
  subtitle: 'Prix, seuils, trésorerie, banque : les mécanismes qui font vivre ou tomber une entreprise, calculés pour La Réunion.',
  theme: { accent: '#0F4C5C', on: '#FBF6EC', tint: '#D7E8EA', cover: '#0F4C5C', coverInk: '#FBF6EC', art: '#5FB3BF', dot: '#F2B134', size: 47 },
  introTitle: 'Ce que vous allez découvrir',
  intro: list([
    "Pourquoi le même chiffre d'affaires peut vous rapporter <b>212 € de moins par mois</b> trois ans plus tard.",
    'Pourquoi une remise de 10 % oblige à vendre <b>20 % de plus</b>.',
    "Pourquoi une entreprise qui grandit peut se retrouver <b>sans argent</b>.",
    "Pourquoi l'option fiscale la plus simple peut coûter <b>408 € pour rien</b>.",
  ]),
  pages: [
    page('Outil : mon projet en sept questions', p("Répondez en une phrase. Une case vide n'est pas un échec : c'est votre prochaine recherche.") + lines([
      "1. Qu'est-ce que je vends, exactement ?", '2. À qui ? Où sont ces clients sur l\'île ?', '3. Qui le propose déjà, et à quel prix ?', '4. Combien me coûte une vente ?',
      '5. De combien ai-je besoin pour démarrer ?', '6. Combien de mois puis-je tenir sans me payer ?', '7. Qui peut relire mon projet ?',
    ])),
    page('Le réveil de la quatrième année', p("À La Réunion, les cotisations de la micro-entreprise démarrent très bas, puis montent en deux marches.") +
      table(['Cotisations, en % du chiffre d\'affaires encaissé', 'Jusqu\'à la fin du 7e trimestre', 'Puis jusqu\'à la fin de la 3e année', 'Ensuite'], [
        ['Vente de marchandises', '2,1 %', '6,2 %', '8,2 %'], ['Services artisanaux et commerciaux', '3,6 %', '10,6 %', '14,2 %'], ['Services libéraux', '4,3 %', '12,8 %', '17,1 %'], ['Libéral réglementé (Cipav)', '7,8 %', '11,6 %', '15,5 %'],
      ]) + h('Exemple fictif : un artisan, 2 000 € encaissés par mois') +
      p("Avec 400 € de frais et 0,3 % pour la formation, il lui reste avant impôt :") +
      chart([['Au départ : 78 € de cotisations', 1522, '1 522 €'], ['Du 8e trimestre à la 3e année : 218 €', 1382, '1 382 €'], ['À partir de la 4e année : 290 €', 1310, '1 310 €', true]]) +
      p("<b>Même travail, même chiffre d'affaires, 212 € de moins par mois.</b> Calculez vos prix avec le taux de la quatrième année.") +
      tool('/outils.html#micro', 'Mes cotisations à La Réunion', "Votre reste après cotisations, année par année.")),
    page('Les seuils à surveiller', p("Montants 2026, du premier seuil au dernier :") +
      table(['Seuil annuel', 'Vente', 'Services', 'Ce qui change'], [
        ['<b>CFE</b>', '5 000 €', '5 000 €', "Au-dessus, la cotisation foncière est due, sauf la première année"],
        ['<b>Compte dédié</b>', '10 000 €', '10 000 €', 'Obligatoire après deux années de suite au-dessus'],
        ['<b>TVA, seuil de base</b>', '85 000 €', '37 500 €', "TVA à facturer dès le 1er janvier suivant"],
        ['<b>TVA, seuil majoré</b>', '93 500 €', '41 250 €', 'TVA à facturer dès le jour du dépassement'],
        ['<b>Plafond micro</b>', '203 100 €', '83 600 €', 'Sortie du régime après deux années de suite'],
      ]) + p("<b>Le seuil de TVA est le plus piégeux.</b> Si vous gardez le même prix de 100 € pour un particulier, la TVA à 8,5 % vous en prend 7,83 €.") +
      note('La CFE oubliée', "L'année de création, vous ne payez rien, mais il faut envoyer la déclaration 1447-C aux impôts <b>avant le 31 décembre</b>. Ensuite, l'avis est en ligne, à payer mi-décembre.") +
      h('Avant de vous inscrire') + checks(["J'ai vérifié si mon métier exige un diplôme, une carte ou une assurance.", "Je m'inscris sur le guichet unique de l'INPI, et j'ignore les courriers qui réclament un paiement."])),
    page('Quand la micro coûte trop cher', p("En micro-entreprise, l'impôt ne regarde pas vos vraies dépenses. Il suppose un pourcentage fixe.") +
      table(['Activité', 'Frais supposés', 'À vérifier'], [
        ['Vente', '71 %', 'Mes vrais frais dépassent-ils 71 % ?'], ['Services artisanaux', '50 %', 'Dépassent-ils 50 % ?'], ['Services libéraux', '34 %', 'Dépassent-ils 34 % ?'],
      ]) + p("Si oui, <b>vous êtes imposé sur un bénéfice que vous n'avez pas gagné</b>. Faites comparer avec le régime réel : à La Réunion, hors micro, un indépendant au bénéfice modeste est exonéré de certaines cotisations pendant 24 mois.") +
      h('Le versement libératoire : simple, mais pas toujours gagnant') +
      p("Cette option règle l'impôt par un pourcentage du chiffre d'affaires. Exemple fictif : un artisan célibataire, 24 000 € encaissés, sans autre revenu.") +
      chart([['Avec le versement libératoire : 24 000 × 1,7 %', 408, '408 €', true], ["Sans l'option ni autre revenu : 12 000 € imposables", 1, '0 € après décote']]) +
      note('Et la retraite ?', "Quatre trimestres en 2026 : 24 868 € encaissés en vente, 14 424 € en services artisanaux, 10 928 € en libéral.")),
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
      tool('/outils.html#prix', 'Mon prix de vente', 'Avec les coûts, la marge et la TVA à 8,5 %.')),
    page('La remise de 10 % qui en coûte 20', p("Un « petit geste » pour un client : combien de ventes en plus ?") +
      table(['Notre objet à 30 €', 'Prix normal', 'Avec 10 % de remise'], [
        ['Prix de vente', '30 €', '27 €'], ['Coût direct', '12 €', '12 €'], { total: true, cells: ['Marge', '18 €', '15 €'] }, ['Ventes pour couvrir 900 € de charges', '50', '60'],
      ]) + p("La marge, elle, baisse de 17 %. <b>Il faut 20 % de ventes en plus</b> pour revenir au même point. Avec une marge plus mince, c'est pire :") +
      chart([['Marge de 60 % du prix', 20, '+ 20 % de ventes'], ['Marge de 40 %', 33.3, '+ 33 %'], ['Marge de 20 %', 100, '+ 100 %, le double', true]]) +
      p("Pour refaire le calcul : <b>remise ÷ (marge − remise)</b>.") +
      p('<b>À proposer plutôt :</b> un service en plus qui vous coûte peu, ou une prestation réduite à un prix réduit.') +
      tool('/outils.html#rentabilite', 'Mon seuil de rentabilité', 'Testez une baisse ou une hausse de prix.')),
    page('90 € ou 237 € par jour ?', p("Vous voulez vous verser 1 800 € par mois. Le réflexe : diviser par 20 jours, donc 90 €. <b>À ce tarif, vous n'y arriverez pas.</b> Exemple fictif, en profession libérale :") +
      table(['Ce que le calcul rapide oublie', 'Par an'], [
        ['Le revenu voulu : 1 800 € × 12', '21 600 €'], ['Les frais : 300 € par mois', '+ 3 600 €'],
        ['Cotisations, formation et versement libératoire, taux de la 4e année : 19,5 %', '+ 6 104 €'], { total: true, cells: ["Chiffre d'affaires nécessaire", '31 304 €'] },
      ]) + p("Reste à savoir combien de jours seront <b>vraiment facturés</b>. Sur 220 jours ouvrés, il y a les devis, la comptabilité, les creux. À 60 % vendus : 132.") +
      big('237 €', 'par jour : 31 304 € ÷ 132 jours. Soit 2,6 fois le tarif du calcul rapide.') +
      h('Ce que ce chiffre vous dit') + list(["<b>C'est un plancher,</b> pas votre prix. Il ne contient ni bénéfice, ni épargne.", 'Vendre dix jours de plus par an baisse ce plancher de 17 €.', "Si le marché n'accepte pas ce tarif, c'est l'offre ou la clientèle qu'il faut revoir, pas votre repos."]) +
      tool('/outils.html#tjm', 'Mon tarif journalier minimum', 'Le même calcul, avec vos chiffres.')),
    page('La trésorerie, votre oxygène', p("Vous vendez 3 000 € en janvier, payés en mars. Le loyer et les fournisseurs, eux, tombent en janvier. <b>L'entreprise est rentable, et pourtant le compte est vide.</b>") +
      fill(['Mon plan de trésorerie', 'Mois 1', 'Mois 2', 'Mois 3', 'Mois 4'], ['Solde de départ', '+ Clients encaissés', '− Fournisseurs', '− Charges fixes', '− Cotisations, impôts', '− Mon revenu', ['= Solde de fin', true]]) +
      p('Reportez le solde de fin dans le mois suivant. <b>Un solde négatif prévu dans trois mois se règle.</b>') +
      h('Quatre leviers') + list(['Demander un acompte à la commande.', 'Facturer le jour même de la livraison.', 'Négocier un délai avec les fournisseurs.', 'Mettre les cotisations de côté à chaque encaissement.']) +
      tool('/outils.html#tresorerie', 'Ma trésorerie sur 12 mois', "Visualisez l'effet des délais de paiement.")),
    page('Grandir peut vider le compte', p("<b>Exemple fictif.</b> Vous vendez pour 5 000 € par mois. Achats et charges coûtent 3 000 €, payés tout de suite. Vos clients paient à 60 jours.") +
      timeline([
        ['Mois 1', 'Vous payez 3 000 €. Rien ne rentre. Compte : − 3 000 €.'],
        ['Mois 2', 'Encore 3 000 € à payer. Compte : − 6 000 €.'],
        ['Mois 3', 'Le premier client paie 5 000 €, vous payez 3 000 €. Compte : − 4 000 €.'],
        ['Mois 5', 'Le compte repasse à zéro. Pourtant, vous gagnez 2 000 € par mois depuis le début.'],
      ]) + p("Ce trou de 6 000 € s'appelle le <b>besoin en fonds de roulement</b>. Si vos ventes doublent, il double aussi : 12 000 €.") +
      h('Trois leviers, sur le même exemple') + table(['Ce que vous changez', 'Le trou devient'], [
        ['Acompte de 30 % à la commande', '3 000 €'], ['Clients à 30 jours au lieu de 60', '3 000 €'], ['Fournisseurs et charges payés à 30 jours', '3 000 €'],
      ]) + tool('/outils.html#bfr', 'Mon besoin en fonds de roulement', 'La somme à prévoir avant de grandir.')),
    page('Se faire payer à temps', p("Entre professionnels, le délai est de <b>30 jours</b> si rien n'est prévu, 60 jours au plus en général. En cas de retard, des pénalités sont dues sans relance, plus <b>40 € de frais de recouvrement</b> par facture. Le taux ne peut pas descendre sous trois fois le taux légal, soit 8,25 % fin 2026. Pour 3 000 € payés 45 jours trop tard : 30,51 € de pénalités et 40 € de frais.") +
      steps([['Avant l\'échéance', 'Un message pour confirmer que la facture est bien arrivée.'], ['Un jour après', 'Un appel.'], ['Une semaine après', 'Une relance écrite, comme ci-dessous.'], ['Ensuite', 'Une mise en demeure en recommandé, puis une injonction de payer au tribunal.']]) +
      h('Modèle de relance') + letter(p('Bonjour,') + p("Sauf erreur de ma part, la facture n° …… du …… d'un montant de …… € est arrivée à échéance le …… et reste impayée.") + p("Merci de la régler avant le …… ou de m'indiquer la date prévue. Je rappelle que des pénalités de retard et une indemnité de 40 € sont applicables.") + p("Si un problème explique ce retard, appelez-moi : nous trouverons une solution.")) ),
    page('Financer son démarrage', p('Les financements se complètent. Un apport ou un prêt d\'honneur aide souvent à convaincre une banque.') + table(['Solution', 'Ce qu\'il faut savoir'], [
        ['<b>Apport personnel</b>', "Gardez toujours une réserve pour vivre. N'y mettez pas toute votre épargne."],
        ["<b>Prêt d'honneur</b>", "Prêt personnel à taux zéro, sans garantie, associé à un prêt bancaire. Initiative Réunion prête jusqu'à 50 000 €, 9 000 € en moyenne : 0262 55 26 44."],
        ['<b>Microcrédit</b>', "L'Adie prête jusqu'à 15 000 € quand la banque ne suit pas. Ce n'est pas gratuit : comparez le TAEG et prévoyez un garant pour la moitié."],
        ['<b>Prêt bancaire</b>', "La banque regarde votre apport, vos prévisions et votre connaissance du métier."],
        ['<b>Aides publiques</b>', "Région, Département, chambres consulaires : demandez avant d'engager la dépense."],
      ]) + h('Avant le rendez-vous') + checks(['Mon projet tient sur une page.', "J'ai un prévisionnel prudent, avec un scénario où je vends moins.", "J'ai mes devis et mes trois derniers relevés de compte.", 'Je sais dire combien je demande, et pourquoi.'])),
    page('Ce que la banque calcule', h('Exemple fictif : 15 000 € à 5 %') + table(['Durée', 'Par mois', 'Coût des intérêts'], [['5 ans', '283 €', '1 984 €'], ['7 ans', '212 €', '2 809 €']]) +
      p("Sur 7 ans, vous payez 71 € de moins par mois, mais le crédit coûte <b>825 € de plus</b>.") +
      h('Le ratio à calculer avant lui') + table(null, [['Argent dégagé sur un an, après charges et votre revenu', '4 500 €'], ['Remboursements de l\'année : 283 € × 12', '÷ 3 397 €'], { total: true, cells: ['Couverture de la dette', '1,3'] }]) +
      p("À 1, tout part à la banque : un mauvais mois et vous ne payez plus. <b>Refaites le calcul avec 20 % de ventes en moins.</b> Chaque banque a ses critères.") +
      h('Les questions qui changent le coût') + checks(['Quel est le TAEG, assurance obligatoire comprise ?', 'Sur quels biens porte la garantie ? Ma maison est-elle engagée ?']) +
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
        ['Adie', '0 969 328 110', 'Microcrédit et accompagnement'], ['Initiative Réunion Entreprendre', '0262 55 26 44', "Prêt d'honneur. 6 bis route de Savannah, Saint-Paul"], ['Conseillers Entreprises', 'conseillers-entreprises.service-public.gouv.fr', 'Service public : un conseiller vous rappelle'],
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
      ["Initiative Réunion : le prêt d'honneur", 'https://www.initiative-reunion.fr/financement-le-pret-dhonneur.html'],
      ['Service Public : franchise en base de TVA', 'https://www.service-public.gouv.fr/entreprendre/vosdroits/F21746'],
      ['Service Public : CFE du micro-entrepreneur', 'https://entreprendre.service-public.gouv.fr/vosdroits/F23999?device=m'],
      ['Service Public : régime fiscal de la micro-entreprise', 'https://entreprendre.service-public.gouv.fr/vosdroits/F23267?lang=en'],
      ["Service Public : barème de l'impôt et décote", 'https://www.service-public.gouv.fr/particuliers/actualites/A14660'],
      ['Bpifrance Création : micro-entreprise et trimestres de retraite', 'https://bpifrance-creation.fr/encyclopedie/micro-entreprise-regime-auto-entrepreneur/lessentiel-ce-regime/micro-entrepreneurs'],
      ["Service Public : taux d'intérêt légal, second semestre 2026", 'https://www.service-public.gouv.fr/entreprendre/actualites/A15398'],
      ['Banque de France : médiation du crédit', 'https://www.banque-france.fr/fr/a-votre-service/entreprises/mediation-credit'],
      ['Service Public : qui aide les entreprises en difficulté', 'https://entreprendre.service-public.gouv.fr/vosdroits/F38670'],
      ["Service Public : délai de paiement à l'Urssaf", 'https://entreprendre.service-public.gouv.fr/vosdroits/F38674'],
      ['Service Public : redressement judiciaire', 'https://www.service-public.gouv.fr/entreprendre/vosdroits/F22314'],
      ['INPI : créer en tant que micro-entrepreneur', 'https://www.inpi.fr/realiser-demarches/formalites-dentreprises/creer-en-tant-que-micro-entrepreneur'],
    ]) + legal),
  ],
};
