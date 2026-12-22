import { page, p, h, list, steps, checks, note, big, chart, table, fill, tool, contacts, sources, legal } from './template.js';

export default {
  slug: 'etudiants', file: 'guide-etudiants.pdf', short: 'Guide étudiant', docTitle: 'Étudiant : gérer son argent à La Réunion | Les Ateliers Financiers',
  title: 'Gérer son argent quand on est étudiant',
  subtitle: "Aides, découvert, fiche de paie, prêt : ce que l'argent coûte vraiment, calculs à l'appui, à La Réunion ou en mobilité.",
  theme: { accent: '#F2B134', on: '#1B2430', tint: '#FBE8BE', cover: '#F2B134', coverInk: '#0A3540', art: '#0F4C5C', dot: '#FBF6EC', size: 45 },
  introTitle: 'Ce que tu vas découvrir',
  intro: list([
    "Pourquoi <b>100 € de découvert pendant dix jours</b> peuvent coûter plus de 8 €.",
    "Pourquoi repousser le remboursement d'un prêt peut <b>doubler son coût</b>.",
    "Comment un job d'été peut déjà compter <b>pour ta retraite</b>.",
    "<b>Urgent :</b> les aides de la Région se demandent avant le <b>31 décembre 2026</b>.",
  ]),
  pages: [
    page('Un budget qui tient douze mois', p("La bourse arrive sur 10 mois, mais tu manges pendant 12. C'est là que beaucoup de budgets étudiants cassent.") +
      big('121 €', "par mois : ce que vaut une bourse de 1 454 € étalée sur toute l'année. Sur le compte, tu vois 145 €. <b>Les 24 € d'écart sont l'argent de ton été.</b>") +
      table(['Exemple fictif, par mois', 'Montant'], [
        ['Ce qui rentre : bourse 350 €, famille 150 €, job 280 €', '780 €'],
        ['Dépenses fixes : loyer après aide 290 €, transport 40 €, téléphone 35 €, assurance 15 €', '380 €'],
        ['Dépenses variables : courses 180 €, études et santé 50 €, sorties 80 €', '310 €'],
        { total: true, cells: ['Ce qui reste', '90 €'] },
      ]) +
      h('Où vont ces 90 € ?') +
      p("Ici, la bourse de 350 € s'arrête deux mois par an. Il faut donc mettre de côté 700 € en 10 mois, soit <b>70 € par mois</b>. La vraie marge pour les imprévus n'est pas de 90 €, mais de 20 €.") +
      note('Le bon réflexe', "Programme le virement le jour où la bourse arrive. Ce que tu comptes épargner « à la fin du mois » est souvent déjà dépensé.")),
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
      h("La prime d'activité") + p("Tu travailles à côté de tes études ? Elle s'ouvre si tu gagnes plus de <b>1 162,80 € nets</b> chacun des trois mois étudiés. À 1 100 €, tu n'as rien : vérifie avant de choisir tes heures.")),
    page('Les aides de La Réunion', note('À faire avant le 31 décembre 2026', "C'est la date limite affichée par la Région pour les quatre aides de ce tableau. La demande se fait en ligne, sur demarches.cr-reunion.fr.") +
      p('La <b>Région</b> aide les étudiants de moins de 30 ans, de bac + 1 à bac + 5. Montants 2026-2027 :') +
      table(['Aide', 'Montant'], [
        ["<b>ARES</b>, études supérieures", "1 000 € à La Réunion, 1 500 € dans l'Hexagone, 4 000 € à l'étranger"],
        ['<b>API</b>, première installation', "1 500 € à La Réunion, 1 700 € dans l'Hexagone, 1 000 € à l'étranger"],
        ['<b>ARRPE</b>, prêt étudiant', "Intérêts et assurance, jusqu'à 3 675 €"],
        ['<b>ASPM</b>, stage en mobilité', '150 € par semaine, 8 semaines maximum'],
      ]) +
      h('As-tu droit à ces aides ?') + p("La Région regarde deux chiffres sur l'avis d'impôt : un revenu imposable de <b>95 610 €</b> au plus, et ce revenu divisé par le nombre de parts, <b>30 000 €</b> au plus. Avec 60 000 € et 3 parts, cela donne 20 000 €. D'autres conditions existent, surtout si tu es déjà boursier. Questions : 0262 31 64 64.") +
      h('Et aussi') + p("<b>Le Département</b> a sa propre aide, sur net-bourses.re.")),
    page('Partir étudier : le piège du calendrier', p("Les aides peuvent couvrir une bonne partie du départ. Le problème, c'est qu'elles arrivent souvent <b>après</b> les dépenses.") +
      table(["Exemple fictif : départ dans l'Hexagone", 'À payer'], [
        ["Billet d'avion, aller simple", '750 €'], ['Dépôt de garantie', '500 €'], ['Premier loyer', '500 €'], ['Équipement', '400 €'], ['Courses et transport du premier mois', '450 €'],
        { total: true, cells: ['Avant la première aide', '2 600 €'] },
      ]) + h('Ce qui peut revenir ensuite') + list([
        "<b>Le billet :</b> si tu as droit à l'API, la Région rembourse l'aller simple, jusqu'à 800 €. Rembourser veut dire que tu l'avances.",
        "<b>L'installation et les études :</b> API 1 700 € et ARES 1 500 €, si tu remplis les conditions des deux.",
        "<b>LADOM :</b> le passeport mobilité études peut financer le billet si ta formation n'existe pas sur place. Vérifie ce qui se cumule.",
      ]) + h('Trois mois avant le départ') + checks(["J'ai chiffré mon départ avec de vrais prix.", "Je sais qui avance l'argent, et jusqu'à quand.", 'J\'ai demandé Visale, qui remplace le garant.', 'Mes dossiers Région et LADOM sont prêts.'])),
    page('Se loger sans se faire piéger', steps([
      ['Calcule le coût d\'entrée', "Premier loyer, dépôt de garantie (un mois hors charges en location vide, deux mois au plus en meublé), assurance, ouverture de l'électricité."],
      ['Demande la garantie Visale', "Une caution gratuite, à demander sur visale.fr <b>avant de signer le bail</b>. Pour un étudiant de moins de 30 ans en outre-mer, elle couvre un loyer jusqu'à 840 € charges comprises sans condition de ressources."],
      ["Demande l'aide au logement tout de suite", 'Simulation et demande sur caf.fr dès ton entrée dans les lieux.'],
    ]) +
      note('Étudiant étranger hors Union européenne', "Depuis le 1er juillet 2026, l'aide au logement est en général réservée à ceux qui perçoivent une bourse sur critères sociaux. Il existe des exceptions, par exemple si tu travailles ou si tu es apprenti. Vérifie sur caf.fr.") +
      h('Avant de signer') + checks(["J'ai visité le logement, ou une personne de confiance l'a fait.", "Je n'ai rien versé avant la signature du bail.", "J'ai fait un état des lieux avec des photos."]) +
      tool('/outils.html#logement', 'Mon entrée dans un logement', 'Calcule la somme à réunir avant de déménager.')),
    page('Pourquoi 100 € coûtent 8,41 €', p("Le 21 du mois, un prélèvement passe alors que ton compte est vide. Tu es à découvert de 100 € pendant dix jours. Exemple fictif, au taux de 15 % par an :") +
      chart([["Intérêts : 100 € × 15 % × 10 jours ÷ 365", 0.41, '0,41 €'], ["Commission d'intervention de la banque", 8, '8,00 €', true]]) +
      p("<b>Ce n'est pas le taux qui fait mal, c'est la commission.</b> Elle est la même pour 20 € ou pour 500 €. Ici, elle dépasse 8 % de la somme.") +
      big('8 €', "par opération : le tarif moyen à La Réunion en avril 2026, au maximum légal. Dans l'Hexagone, la moyenne est de 6,45 €. Le plafond est de 80 € par mois.") +
      h('Trois façons de couper les frais') + steps([
        ['Déplace tes prélèvements', "Téléphone, salle de sport, abonnements : demande une date juste après l'arrivée de ta bourse ou de ton salaire."],
        ['Appelle avant, pas après', "Une banque peut accorder ou rembourser un frais. Demande-le clairement, par message, pour garder une trace."],
        ['Demande une carte à autorisation systématique', "Elle vérifie le solde avant chaque paiement. Elle ne bloque pas les prélèvements."],
      ]) + tool('/outils.html#jour', 'Combien par jour', "Pour tenir jusqu'à la fin du mois.")),
    page('Payer en 4 fois : l\'effet pile', p("Un achat de 100 € en quatre fois, cela fait 25 € par mois. Le problème commence au deuxième. Trois achats fictifs, un par mois :") +
      chart([['Mois 1', 25, '25 €'], ['Mois 2', 50, '50 €'], ['Mois 3', 75, '75 €', true], ['Mois 4', 75, '75 €', true], ['Mois 5', 50, '50 €']]) +
      p("Le mois 6, il reste 25 €. Au plus fort, tu dois 75 € <b>pour des choses déjà achetées</b>.") +
      h('Ce qui a changé le 20 novembre 2026') + p("Le paiement fractionné suit désormais les règles du crédit à la consommation. Sauf exceptions, le prêteur doit t'informer et vérifier que tu peux rembourser.") +
      note('La subtilité à connaître', "Tu peux avoir 14 jours pour renoncer <b>au crédit</b>. Cela n'annule pas forcément <b>l'achat</b> : tu peux devoir payer le prix d'un seul coup.") +
      h('Avant de cliquer') + checks(["J'ai additionné toutes mes échéances en cours.", "Je sais quel jour chaque somme part de mon compte."])),
    page('Ta fiche de paie, décodée', big('389 €', "L'écart entre le Smic brut, 1 867 €, et le Smic net, 1 478 €, pour un temps plein depuis juin 2026.") +
      p("Où part cette somme ? Surtout vers la retraite et la protection sociale. Une partie de ces cotisations t'ouvre des droits, à ton nom.") +
      h("Un job d'été compte pour ta retraite") + p("Ce ne sont pas les mois travaillés qui comptent, mais le salaire brut cotisé. En 2026, <b>1 803 €</b> bruts valident un trimestre. Avec le Smic de juin 2026, cela représente environ 147 heures, soit un mois à temps plein. Il y a au plus quatre trimestres par an.") +
      h('À vérifier à la fin du contrat') + table(['Ligne', 'Ce qu\'il faut savoir'], [
        ['<b>Congés payés</b>', "Les congés que tu n'as pas pris te sont payés. En contrat court, c'est en général 10 % du brut."],
        ['<b>Prime de précarité</b>', "Au moins 10 % du brut à la fin d'un CDD. Mais elle n'est en principe <b>pas due</b> pour un job pendant tes vacances scolaires."],
        ['<b>Heures supplémentaires</b>', 'Compare la fiche avec tes horaires notés au jour le jour.'],
      ]) + note('Pas de fiche de paie, pas de droits', "Un travail non déclaré ne compte ni pour le chômage, ni pour la retraite, et te laisse sans protection en cas d'accident. Garde toutes tes fiches de paie, sans limite de temps.")),
    page('Impôt : seul ou avec tes parents ?', p("Si tu as 25 ans au plus au 1er janvier, tes salaires d'étudiant sont exonérés jusqu'à trois Smic mensuels. Pour les revenus de 2025 : <b>5 405 €</b>.") +
      table(['Exemple fictif', 'Montant'], [['Salaires de l\'année', '7 000 €'], ['Partie exonérée', '− 5 405 €'], { total: true, cells: ['À déclarer', '1 595 €'] }]) +
      h('Qui y gagne ?') + p("Avant 25 ans, si tu étudies, tu peux rester rattaché à tes parents.") +
      table(['Tu restes rattaché', 'Tu déclares seul'], [
        ["Tes parents gagnent une demi-part en général. Économie : 1 807 € au plus.", "Ils perdent cette part, mais peuvent déduire une aide versée, dans une limite."],
        ["Tes revenus imposables s'ajoutent aux leurs.", 'Tu as ton propre avis d\'impôt, souvent à zéro.'],
        ["Tu ne peux pas ouvrir de Livret d'épargne populaire.", 'Tu peux ouvrir ce livret si ton revenu est assez bas.'],
      ]) + p("Le simulateur d'impots.gouv.fr compare les deux.") +
      note('Le coup de pouce réunionnais', "Pour un foyer domicilié à La Réunion, l'impôt calculé par le barème est réduit de 30 %, dans la limite de 2 450 €.")),
    page('Prêt étudiant : le prix de l\'attente', p("« Rien à rembourser pendant tes études. » Vrai, mais les intérêts, eux, commencent tout de suite. Exemple fictif : 10 000 € à 3 %, trois ans d'études, puis cinq ans de remboursement, hors assurance.") +
      chart([['Remboursement immédiat, sur cinq ans', 781, '781 € d\'intérêts'], ['Différé partiel : 25 € par mois pendant les études', 1681, '1 681 €', true], ['Différé total : rien pendant les études', 1795, '1 795 €', true]]) +
      p("Attendre trois ans fait <b>plus que doubler</b> le coût. Entre les deux différés, l'écart est de 114 €. Avec le total, la dette grimpe à 10 941 € avant la première mensualité.") +
      h("Le prêt garanti par l'État") + list([
        "Jusqu'à <b>20 000 €</b>, sans caution ni condition de ressources, avant 28 ans.",
        "La garantie de 70 % protège <b>la banque</b>, pas toi. Tu dois tout rembourser, diplôme ou pas.",
      ]) + note('Le lien que peu d\'étudiants font', "L'aide ARRPE de la Région peut prendre en charge les intérêts et l'assurance, jusqu'à 3 675 €. Voir page 6.") +
      tool('/outils.html#credit', "Le vrai coût d'un crédit", 'Compare la mensualité et le total remboursé.')),
    page('Où mettre tes premiers 30 € ?', p("Trois livrets sans risque et sans impôt. L'argent reste disponible.") +
      table(['Livret', 'Taux fin 2026', 'Pour qui'], [
        ["<b>Livret jeune</b>", 'Au moins 1,7 %, fixé par la banque', 'De 12 à 25 ans. Compare : certaines banques paient plus'],
        ["<b>Livret d'épargne populaire</b>", '2,5 %', "Revenu fiscal de 27 251 € au plus à La Réunion pour une part. Impossible si tu es rattaché à tes parents"],
        ['<b>Livret A</b>', '1,7 %', 'Tout le monde'],
      ]) + h('Le taux compte moins que tu ne crois') + p('30 € par mois pendant cinq ans, avec un taux qui ne changerait pas :') +
      chart([['Ce que tu as versé', 1800, '1 800 €'], ['Avec 1,7 %', 1880, '1 880 €'], ['Avec 2,5 %', 1919, '1 919 €', true]]) +
      p("Presque tout vient de ta régularité. Passer de 30 à 35 € par mois ajoute <b>300 €</b>, bien plus que le choix du livret.") +
      note('Combien garder ?', "Commence par viser un mois de dépenses fixes : 380 € dans l'exemple page 3. Les taux sont en général révisés le 1er février et le 1er août.")),
    page('Quatre arnaques qui visent les étudiants', steps([
      ['La « mule » bancaire', "On te propose de recevoir de l'argent et de le renvoyer contre une commission. C'est du blanchiment : jusqu'à 5 ans de prison et 375 000 € d'amende."],
      ['Le faux conseiller', "Il connaît ton nom et parle d'une fraude en cours. Raccroche et rappelle ta banque avec le numéro inscrit sur ta carte. Une banque ne demande jamais un code ni une validation par téléphone."],
      ['Le faux logement', 'Loyer très bas, propriétaire absent, virement demandé pour réserver. Pas de visite, pas de paiement.'],
      ['Le placement miracle', "Gain garanti et rapide, influenceur, crypto : si c'était vrai, personne ne te le vendrait en message privé. Vérifie les listes noires sur abe-infoservice.fr."],
    ]) + note("Trop tard, j'ai payé", "Appelle ta banque tout de suite pour faire opposition, garde les captures d'écran, puis dépose plainte. Le site 17cyber.gouv.fr t'oriente à toute heure. Transfère les SMS suspects au 33700.") + p("Se faire avoir n'a rien de honteux. Plus tu réagis vite, plus tu as de chances de limiter les pertes.")),
    page('Ma liste à cocher', h('Cette semaine') + checks(['Je remplis mon budget page 4.', "J'active mon compte Izly.", '<b>Avant le 31 décembre :</b> je dépose ma demande à la Région.', 'Je regarde les frais sur mon dernier relevé de compte.', "Je programme un virement d'épargne, même petit."]) +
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
      ['Région Réunion : aides aux étudiants 2026-2027, montants et dates limites', 'https://www.regionreunion.com/ma-region/competences/formation-orientation-education/etudiants/les-aides-pour-les-etudiants-2026-2027/'],
      ['Académie de La Réunion : aides post-bac 2026', 'https://etab.ac-reunion.fr/lyc-sarda-garriga/wp-content/uploads/sites/98/2026/04/Aides-Post-bac.pdf'],
      ['Outremers360 : passeport mobilité études 2026', 'https://outremers360.com/bassin-atlantique-appli/ladom-lance-la-campagne-2026-du-passeport-mobilite-etudes-pour-les-etudiants-ultramarins'],
      ['Service Public : garantie Visale', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F18493'],
      ['Caf : aide au logement des étudiants étrangers', 'https://caf.fr/allocataires/actualites/actualites-nationales/apl-ce-qui-change-pour-certains-etudiants-partir-du-1er-juillet-2026'],
      ['IEDOM : observatoire des tarifs bancaires, avril 2026', 'https://www.iedom.fr/IMG/pdf/ra_iedom_observatoire_tarifs_bancaires_2025-2026.pdf'],
      ['Service Public : réforme du crédit à la consommation', 'https://www.service-public.gouv.fr/particuliers/vosdroits/N96?id=8127'],
      ["Service Public : prime d'activité des étudiants", 'https://www.service-public.gouv.fr/particuliers/vosdroits/F33375?lang=en'],
      ['Service Public : Smic au 1er juin 2026', 'https://www.service-public.gouv.fr/particuliers/actualites/A18916'],
      ['Assurance retraite : salaire validant un trimestre en 2026', 'https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2025_33_23122025.pdf'],
      ['Code du travail numérique : prime de précarité', 'https://code.travail.gouv.fr/fiche-service-public/le-salarie-touche-t-il-la-prime-de-precarite-a-la-fin-dun-contrat-de-travail'],
      ["impots.gouv.fr : quotient familial et réduction outre-mer", 'https://www.impots.gouv.fr/www2/fichiers/documentation/brochure/ir_2026/pdf_som/21-calcul_impot_369a382.pdf'],
      ['Service Public : taux des livrets au 1er août 2026', 'https://www.service-public.gouv.fr/particuliers/actualites/A15818'],
      ["Service Public : Livret d'épargne populaire", 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2367?lang=fr'],
      ['Service Public : impôt et jobs étudiants', 'https://www.service-public.gouv.fr/particuliers/actualites/A17332?lang=fr'],
      ["Service Public : rattachement d'un enfant majeur", 'https://www.service-public.gouv.fr/particuliers/vosdroits/F3085?lang=fr'],
      ["Service Public : prêt étudiant garanti par l'État", 'https://www.service-public.gouv.fr/particuliers/vosdroits/F986'],
      ['La finance pour tous : la fraude à la mule', 'https://www.lafinancepourtous.com/outils/questions-reponses/quest-ce-que-la-fraude-a-la-mule/'],
    ]) + legal),
  ],
};
