import { page, p, h, list, steps, checks, note, table, fill, tool, letter, contacts, sources, legal } from './template.js';

export default {
  slug: 'coup-dur', file: 'guide-coup-dur-financier.pdf', short: 'Guide coup dur financier', docTitle: "Coup dur financier : reprendre la main, étape par étape | Les Ateliers Financiers",
  title: 'Coup dur financier : reprendre la main',
  subtitle: 'Perte de revenus, factures en retard, dettes : quoi faire, dans quel ordre, et qui appeler à La Réunion.',
  theme: { accent: '#C9431D', on: '#FFFFFF', tint: '#F8DDD2', cover: '#FBF6EC', coverInk: '#0A3540', art: '#E4572E', dot: '#F2B134', size: 45 },
  introTitle: "Commencez par ici",
  intro: p("Cela peut arriver à tout le monde. <b>Vous n'avez pas à tout régler aujourd'hui.</b>") + list([
    "<b>D'abord</b> le logement, l'électricité, l'eau et la nourriture.", '<b>Ensuite</b> les droits que vous ne touchez peut-être pas.', '<b>Puis</b> les dettes, une par une, avec quelqu\'un à vos côtés.', "<b>Un point conseil budget</b> vous aide gratuitement : numéros page 14.",
  ]) + p('<b>Si vous pensez au pire, appelez le 3114.</b>'),
  pages: [
    page('Les premières 48 heures', steps([
      ['Ouvrez tout le courrier', 'Faites trois piles : à payer, à répondre, à classer. Une date limite connue fait moins peur.'],
      ['Regardez votre compte', 'Notez le solde et les prélèvements des 15 prochains jours.'],
      ['Protégez l\'essentiel', 'Loyer, électricité, eau, nourriture, transport pour travailler.'],
      ['Arrêtez l\'hémorragie', 'Plus de nouvel achat en plusieurs fois, plus de nouveau crédit, abonnements suspendus.'],
      ['Prévenez avant l\'échéance', 'Propriétaire, banque, fournisseurs : un appel avant un impayé ouvre plus de portes qu\'une lettre après.'],
      ['Prenez un rendez-vous', 'Point conseil budget, CCAS ou assistante sociale. Venez avec vos papiers, même en désordre.'],
    ]) + note("Ce qu'il vaut mieux éviter", "Emprunter pour rembourser un crédit, vider l'épargne d'un proche, payer d'abord celui qui crie le plus fort, ou ne plus répondre.")),
    page('Quoi payer en premier', p("Quand il n'y a pas assez pour tout, l'ordre compte. Ce tableau est un repère. Un travailleur social peut l'adapter à votre situation.") + table(['Priorité', 'Dépenses', 'Pourquoi'], [
      ['<b>1. Vital</b>', 'Loyer ou prêt de la maison, électricité, eau, nourriture, santé', 'Vous garder un toit et de quoi vivre'],
      ['<b>2. Revenus</b>', 'Transport, téléphone, garde des enfants, assurance auto', 'Continuer à travailler ou à chercher'],
      ['<b>3. Obligations</b>', 'Pension alimentaire, impôts, amendes, cotisations', 'Des délais se demandent, mais ces dettes suivent des règles plus strictes'],
      ['<b>4. Crédits</b>', 'Prêts à la consommation, cartes, paiements en plusieurs fois', "À négocier : ils ne passent pas avant le loyer"],
      ['<b>5. Le reste</b>', 'Abonnements, options, loisirs payants', 'À suspendre pour le moment'],
    ]) + h('Trouver un peu d\'air ce mois-ci') + checks(['Je résilie ou suspends les abonnements inutiles.', 'Je demande à décaler la date de mes prélèvements.', "Je demande la mensualisation de l'eau et de l'électricité.", "Je vérifie mes droits sur mesdroitssociaux.gouv.fr.", "Je me renseigne au CCAS sur l'aide alimentaire et les épiceries solidaires."])),
    page('Outil : mon budget de crise', fill(['Ce qui rentre ce mois-ci', 'Montant', 'Date'], ['Salaire, allocation chômage', 'Caf, pension, autres', ['Total A', true]]) + fill(['L\'essentiel', 'Montant', 'Date'], ['Loyer ou prêt immobilier', 'Électricité, eau', 'Courses', 'Transport, téléphone', 'Santé, assurances, enfants', ['Total B', true], ['Reste pour les dettes : A moins B', true]]) +
      p('Si le reste est négatif, ce n\'est pas une question de volonté. <b>Il faut de nouvelles aides ou une solution pour les dettes :</b> la suite du guide est faite pour cela.') + tool('/outils.html#budget', 'Mon budget du mois', 'Les calculs se font tout seuls, sur votre téléphone.')),
    page('Outil : la liste de mes dettes', p('Écrire la liste fait peur, puis cela soulage. Elle servira pour tous vos rendez-vous.') + fill(['À qui', 'Reste dû', 'Par mois', 'Retard'], ['1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.', ['Total', true]]) + h('Les papiers à réunir') + checks(["Pièce d'identité et justificatif de domicile", 'Trois derniers bulletins de salaire ou relevés d\'allocations', "Dernier avis d'impôt", 'Relevés de tous les comptes, trois derniers mois', 'Contrats de crédit et courriers de relance', 'Bail et dernière quittance'])),
    page('Emploi ou revenus perdus', steps([
      ['Inscrivez-vous à France Travail sans attendre', "Vous avez 12 mois au plus après la fin du contrat, mais chaque semaine de retard décale les versements. N'attendez pas un document manquant ni un jugement."],
      ['Prévenez la Caf', "Déclarez le changement de situation : vos aides peuvent être recalculées. Faites aussi les simulations du RSA et de la prime d'activité."],
      ['Relisez vos contrats de crédit', "L'assurance emprunteur couvre parfois la perte d'emploi ou l'arrêt de travail. Regardez aussi votre contrat de prévoyance."],
      ["Actualisez votre impôt", "Sur impots.gouv.fr, baissez votre prélèvement à la source dès que vos revenus chutent."],
    ]) + note('Repère', "Au 1er avril 2026, le RSA atteint au maximum 651,69 € par mois pour une personne seule, avant déduction éventuelle du forfait logement et des autres ressources.") + h('Vous avez moins de 25 ans ?') + p("Le RSA est rarement possible, mais la Mission locale peut proposer un accompagnement avec une allocation.") + p("<b>Rien n'aboutit ?</b> Une maison France services vous aide à remplir les dossiers, gratuitement et sans jugement.")),
    page('Votre banque : vos droits', h('Les frais sont plafonnés') + p("Si votre banque vous reconnaît en situation de <b>fragilité financière</b>, les frais d'incidents sont limités à 25 € par mois. C'est le cas, par exemple, avec un dossier de surendettement recevable ou au moins cinq incidents dans le même mois, avec de faibles ressources.") +
      h("L'offre spécifique, à 3 € par mois maximum") + p("La banque doit vous la proposer. Elle comprend un compte, une carte qui évite les dépassements et des alertes. Les frais d'incidents tombent à <b>20 € par mois et 200 € par an</b> au plus.") +
      letter(p("<b>À dire ou à écrire à votre banque</b>") + p("« Je rencontre des difficultés financières. Je souhaite savoir si je suis identifié comme client en situation de fragilité et bénéficier de l'offre spécifique. Je demande aussi le remboursement des frais d'incidents du mois de …… Merci de me répondre par écrit. »")) +
      h('Plus de compte ?') + p("Après un refus d'ouverture, ou 15 jours sans réponse, le <b>droit au compte</b> oblige une banque à vous en ouvrir un, gratuitement. À La Réunion, la demande passe par l'IEDOM. Cela marche aussi si vous êtes fiché.")),
    page('Loyer, électricité, eau', steps([
      ['Écrivez au propriétaire ou au bailleur', 'Proposez un petit montant régulier en plus du loyer, que vous pouvez vraiment tenir.'],
      ['Demandez le Fonds de solidarité pour le logement (FSL)', "Il peut aider pour les loyers, l'eau, l'électricité ou le téléphone impayés. Un travailleur social doit faire la demande avec vous. Département : 0262 23 56 00."],
      ['Demandez le chèque énergie', "De 48 à 277 € selon les revenus. Vous ne l'avez pas reçu en 2026 ? <b>La demande est possible jusqu'au 31 décembre 2026</b> sur chequeenergie.gouv.fr. Après cette date, c'est le chèque suivant qu'il faut viser."],
      ['Ne coupez pas l\'aide au logement', 'Signalez vite un impayé à la Caf et présentez un plan de remboursement.'],
    ]) + note('Vous recevez un commandement de payer', "N'attendez pas. Contactez un travailleur social ou l'Adil de La Réunion (0262 41 14 24), qui informe gratuitement sur le logement. Présentez-vous toujours à l'audience : le juge peut accorder des délais.") + p("La trêve hivernale, du 1er novembre au 31 mars, suspend la plupart des expulsions. Une trêve cyclonique peut s'y ajouter à La Réunion : la préfecture donne les dates. <b>La dette, elle, continue de courir.</b>")),
    page('Négocier ses crédits', steps([
      ['Appelez avant le premier impayé', "Demandez un report d'échéance ou une mensualité plus basse, et le coût exact de cette solution."],
      ['Confirmez par écrit', 'Gardez une copie de tout. Un modèle est à la page suivante.'],
      ['Demandez un délai au juge', "Le juge des contentieux de la protection peut suspendre ou étaler les remboursements, <b>jusqu'à deux ans</b>. L'avocat n'est pas obligatoire."],
    ]) + h('Le rachat de crédits, avec prudence') + p("La mensualité baisse, mais la durée s'allonge et le coût total augmente le plus souvent. Il ne règle rien si le budget reste dans le rouge.") + tool('/simulation-rachat-credit/', 'Rachat de crédits', 'Comparez le coût total avant et après.') +
      note('Le faux prêteur', "Il accepte tout le monde, puis demande des « frais de dossier » avant de verser l'argent. <b>On ne paie jamais pour recevoir un crédit.</b> Vérifiez les listes noires sur abe-infoservice.fr et n'envoyez pas vos papiers.")),
    page('Modèle : demander un délai', letter(p('Prénom, nom, adresse<br>N° de contrat ou de client : ……') + p('À ……, le ……') + p('<b>Objet : demande de délai de paiement</b>') + p('Madame, Monsieur,') + p("À la suite de …… (perte d'emploi, maladie, séparation), mes revenus sont passés de …… € à …… € par mois. Je ne peux plus régler la somme de …… € due au titre de ……") + p("Je souhaite respecter mes engagements. Je vous propose de verser …… € par mois à partir du ……, et je vous demande de suspendre les frais et pénalités pendant cette période.") + p("Vous trouverez ci-joint les justificatifs de ma situation. Je vous remercie de me confirmer votre accord par écrit.") + p('Cordialement,') + p('Signature')) +
      h('Trois conseils') + list(['Proposez un montant que vous tiendrez même un mauvais mois.', 'Envoyez en recommandé si la somme est importante ou si un litige existe.', "Ne joignez jamais de code bancaire ni de mot de passe."])),
    page('Saisie sur compte', p("Un créancier peut faire bloquer l'argent d'un compte, en général après un jugement. Vous gardez des droits.") + list([
      "<b>La banque doit vous laisser 651,69 €</b> (montant depuis le 1er avril 2026), dans la limite du solde. C'est automatique, une fois par mois.",
      "Le RSA et certaines allocations ne sont pas saisissables. Signalez-le vite à la banque avec un justificatif.",
      "Vous avez <b>un mois</b> pour contester devant le juge de l'exécution, à partir du jour où l'on vous informe officiellement.",
    ]) + h('Vérifiez à qui vous parlez') + table(['Société de recouvrement', 'Commissaire de justice (ex-huissier)'], [
      ['Elle réclame une dette par courrier, SMS ou téléphone. Elle ne peut ni saisir, ni entrer chez vous de force.', "Il peut agir avec un titre exécutoire, par exemple un jugement. Demandez à voir ce document."],
    ]) + p("Demandez toujours l'origine de la dette, son montant détaillé et sa date. Certaines dettes sont trop anciennes pour être réclamées : faites vérifier avant de payer quoi que ce soit.") + note('Où se faire aider', "La Maison de justice et du droit et les permanences d'avocats donnent des conseils gratuits. Votre mairie connaît les horaires.")),
    page('Le surendettement, sans tabou', p("Vous n'arrivez plus à payer vos dettes personnelles malgré vos efforts ? La procédure est <b>gratuite</b>. À La Réunion, elle passe par l'<b>IEDOM</b>. En 2025, l'île a compté 282 dossiers pour 100 000 habitants de 15 ans et plus : vous n'êtes pas seul.") + steps([
      ['Vous déposez le dossier', 'Sur iedom.fr/surendettement, par courrier ou sur place. Un point conseil budget peut le remplir avec vous.'],
      ['La commission répond sous trois mois', 'Si le dossier est recevable, la plupart des saisies sont suspendues et les intérêts cessent de courir.'],
      ['Une solution est fixée', 'Un plan de remboursement adapté, ou un effacement des dettes si la situation ne peut pas s\'améliorer.'],
    ]) + table(['On entend souvent', 'En réalité'], [
      ['« Je vais perdre ma maison. »', "Elle est protégée quand c'est possible. Une vente reste envisagée si rien d'autre ne suffit."],
      ['« Je serai fiché à vie. »', "L'inscription au FICP dure 7 ans au plus, 5 ans en cas d'effacement."],
      ['« Je ne paie plus rien. »', "Le loyer et les factures du mois restent à payer. Les amendes et les pensions alimentaires ne s'effacent pas."],
    ])),
    page('À qui parler à La Réunion', contacts([
      ['Point conseil budget, Nord', '0262 48 87 33', 'Caf, 2 rue Jacob de Cordemoy, Sainte-Clotilde'], ['Point conseil budget, Est', '0692 07 39 79', 'Arep, 95 chemin Pente Sassy, Saint-André'],
      ['Point conseil budget, Ouest', '0692 79 95 72', 'Croix-Rouge, 6 ter route de Savannah, Saint-Paul'], ['Point conseil budget, Sud', '0262 44 45 00', 'CCAS de Saint-Louis, 5 rue Victor Hugo'], ['Point conseil budget, Sud', '0693 21 43 74', 'Association ESF Réunion'],
      ['IEDOM, surendettement et droit au compte', '0262 90 71 00', 'Saint-Denis. Permanence à la Maison de justice et du droit de Saint-Pierre : vérifiez les jours avant de venir'],
      ['Aide au logement (FSL)', '0262 23 56 00', 'Département de La Réunion'], ['CCAS', 'Votre mairie', "Aide d'urgence, aide alimentaire"], ['France Travail · Caf', '3949 · 3230'], ['Moral au plus bas', '3114', 'Gratuit, 24 h sur 24'],
    ]) + note('Mon prochain rendez-vous', 'Date : ……………………  Lieu : …………………………………')),
    page('Sources', sources([
      ['Banque de France : plafonnement des frais et offre spécifique', 'https://www.banque-france.fr/fr/a-votre-service/particuliers/connaitre-pratiques-bancaires-assurance/compte-frais/offre-clientele-fragile'],
      ["Banque de France : agence IEDOM de La Réunion", 'https://www.banque-france.fr/fr/nous-trouver/iedom-agence-de-la-reunion'],
      ['IEDOM : guide du surendettement', 'https://www.iedom.fr/IMG/pdf/guide-surendettement_vdef.pdf'],
      ['IEDOM : le surendettement des ménages outre-mer en 2025', 'https://www.iedom.fr/IMG/pdf/le_surendettement_des_menages_dans_les_dcom_typologie_2025.pdf'],
      ['Banque de France : questions fréquentes sur le surendettement', 'https://www.banque-france.fr/fr/foire-aux-questions-dossier-de-surendettement'],
      ['Service Public : recevabilité du dossier', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34642?lang=fr'],
      ['Service Public : droit au compte', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2417?lang=fr'],
      ['Service Public : saisie sur compte bancaire', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1750'],
      ["Cour d'appel de Nancy : suspension des obligations d'un crédit", 'https://www.cours-appel.justice.fr/nancy/la-suspension-des-obligations-dun-credit'],
      ['Caf : barème du RSA au 1er avril 2026', 'https://www.caf.fr/professionnels/offres-et-services/accompagnement-des-allocataires/bareme-revenu-de-solidarite-active'],
      ['Caf de La Réunion : points conseil budget (dépliant 2025)', 'https://caf.fr/sites/default/files/medias/974/2025/Depliant-PCB-2025.pdf'],
      ["France Travail : délai d'inscription", 'https://www.francetravail.fr/candidat/mes-droits-aux-aides-et-allocati/allocations-et-aides--les-repons/allocations--attention-aux-idees/quel-est-le-delai-faut-il-sinscr.html'],
      ['France Travail : FSL de La Réunion', 'https://mes-aides.francetravail.fr/logement/louer-un-logement/conseil-departemental-de-l-ile-de-la-reunion/fonds-de-solidarite-pour-le-logementfslla-reunion'],
      ['MoneyVox : chèque énergie 2026 en outre-mer', 'https://www.moneyvox.fr/energie/actualites/108173/cheque-energie-2026-outre-mer-envois-des-le-1er-avril'],
      ['Adil de La Réunion : horaires et permanences', 'https://www.anil.org/adil-974/horaires-et-permanences/'],
      ['Service Public : trêve hivernale', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34736?lang=fr'],
    ]) + legal),
  ],
};
