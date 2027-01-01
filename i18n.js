// i18n.js — dictionnaire multilingue.
// Langue principale : portugais (Angola). Langues optionnelles : français,
// kikongo et lingala (traductions en cours de validation par la communauté).
// Toute chaîne affichée à l'utilisateur passe par `t()` ou par une entrée ci-dessous.
// Si une clé manque dans la langue active, le portugais sert de repli.

const translations = {
  pt: {
    meta: {
      description:
        'Templo Árvore da Vida — comunidade kimbanguista, em Calemba 2, junto à PEP, Kilamba Kiaxi, Luanda, Angola. Fé, partilha e crescimento espiritual.'
    },
    brand: {
      name: 'Templo',
      highlight: 'Árvore',
      suffix: 'da Vida',
      tagline: 'Comunidade kimbanguista · Calemba 2, Luanda',
      sigle: 'T.A.V. — 4ª Geração'
    },
    nav: {
      home: 'Início',
      about: 'Sobre nós',
      activities: 'Actividades',
      announcements: 'Anúncios',
      departments: 'Departamentos',
      gallery: 'Galeria',
      donations: 'Dons',
      contact: 'Contacto',
      dashboard: 'Painel',
      members: 'Membros',
      reports: 'Relatórios',
      settings: 'Configurações',
      logout: 'Sair',
      admin: 'Área reservada',
      memberArea: 'Área do membro',
      events: 'Eventos',
      groups: 'Grupos',
      subscriptions: 'Inscrições',
      requests: 'Pedidos',
      visit: 'Visitar',
      protection: 'Proteção',
      content: 'Conteúdo do site',
    },
    langNames: { pt: 'Português', fr: 'Français', kg: 'Kikongo', ln: 'Lingala' },
    theme: { toDark: 'Tema escuro', toLight: 'Tema claro' },
    picker: {
      title: 'Escolha a sua língua',
      subtitle: 'O site está em português por defeito. Escolha a língua que prefere para continuar.',
      confirm: 'Continuar em português',
      change: 'Mudar de língua'
    },
    hero: {
      badge: 'Comunidade kimbanguista',
      title: 'Um lugar de fé, partilha e crescimento espiritual',
      subtitle:
        'Bem-vindo ao Templo Árvore da Vida, em Calemba 2, junto à PEP — uma comunidade viva que caminha sob a direção do Papa Simão Kimbangu Kiangani.',
      ctaPrimary: 'Descobrir a igreja',
      ctaSecondary: 'Ver actividades',
      locationLabel: 'Onde estamos',
      verse: 'Apocalipse 22:14'
    },
    about: {
      title: 'Sobre nós',
      lead:
        'O Templo Árvore da Vida é uma comunidade kimbanguista, reunida em Calemba 2, junto à PEP, no município do Kilamba Kiaxi, em Luanda.',
      historyTitle: 'A nossa história',
      history:
        'O kimbanguismo nasceu do ministério do profeta Simão Kimbangu, em Nkamba, e está presente em Angola há décadas. O Templo Árvore da Vida é uma comunidade kimbanguista em Luanda: partilha a fé doutrinal do kimbanguismo e vive sob a direção espiritual do Papa Simão Kimbangu Kiangani.',
      valuesTitle: 'Os nossos valores',
      values: [
        { title: 'Bolingo — Amor', text: 'Acolher cada pessoa com o cuidado e a ternura do Evangelho.' },
        { title: 'Mibéko — Mandamentos', text: 'Caminhar juntos na fidelidade aos mandamentos de Deus.' },
        { title: 'Misala — Obras', text: 'Servir a comunidade com obras concretas de fé e solidariedade.' }
      ],
      identityTitle: 'A nossa identidade',
      identity: [
        { label: 'Nome', value: 'Templo Árvore da Vida — 4ª Geração (T.A.V.)' },
        { label: 'Nome do templo', value: 'Templo Papa Simão Kimbangu Kiangani — Deus Espírito Santo de Angola' },
        { label: 'Confissão', value: 'Comunidade kimbanguista' },
        { label: 'Direcção espiritual', value: 'Papa Simão Kimbangu Kiangani' },
        { label: 'Localização', value: 'Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda' },
        { label: 'País', value: 'Angola' },
        { label: 'Lema', value: 'Bolingo · Mibéko · Misala' }
      ]
    },
    activities: {
      title: 'Actividades e horários',
      subtitle: 'Encontros regulares da nossa comunidade.',
      empty: 'Nenhuma actividade publicada de momento.',
      days: {
        MON: 'Segunda', TUE: 'Terça', WED: 'Quarta', THU: 'Quinta', FRI: 'Sexta', SAT: 'Sábado', SUN: 'Domingo',
        MER: 'Quarta', JEU: 'Quinta', VEN: 'Sexta', DIM: 'Domingo'
      }
    },
    announcements: {
      title: 'Anúncios',
      subtitle: 'As últimas novidades da comunidade.',
      empty: 'Nenhum anúncio publicado de momento.',
      showMore: 'Ver mais anúncios',
      showLess: 'Ver menos',
    },
    events: {
      title: 'Agenda da comunidade',
      lead: 'Próximos encontros, celebrações e actividades do Templo Árvore da Vida.',
      empty: 'Nenhum evento publicado de momento.',
      upcoming: 'Próximos eventos',
      past: 'Eventos já realizados',
      date: 'Data',
      time: 'Hora',
      place: 'Local',
      dateTbd: 'Data a confirmar',
      subscribe: 'Inscrever-me',
      seeAll: 'Ver a agenda completa'
    },
    groups: {
      title: 'Grupos da comunidade',
      lead: 'Encontre o seu lugar: coral, jovens, mamãs, acção social e outros ministérios.',
      empty: 'Nenhum grupo publicado de momento.',
      meeting: 'Encontro',
      place: 'Local',
      leader: 'Responsável',
      subscribe: 'Quero fazer parte',
      seeAll: 'Ver os grupos'
    },
    inscription: {
      formTitleEvent: 'Inscrição no evento',
      formTitleGroup: 'Inscrição no grupo',
      formLead: 'Preencha os seus dados. A secretaria entrará em contacto para confirmar.',
      chooseEvent: 'Escolha o evento',
      chooseGroup: 'Escolha o grupo',
      name: 'O seu nome',
      email: 'O seu email',
      phone: 'Telefone',
      message: 'Mensagem (opcional)',
      send: 'Enviar inscrição',
      sending: 'A enviar…',
      success: 'A sua inscrição foi enviada com sucesso. Entraremos em contacto em breve.',
      error: 'Ocorreu um erro ao enviar. Tente novamente.',
      close: 'Fechar',
      honeypot: 'Deixe este campo vazio',
      privacyNote: 'Os seus dados servem apenas para responder à sua inscrição.'
    },
    requests: {
      title: 'Pedidos',
      lead: 'Envie um pedido de oração, uma visita, um pedido de conselho ou outro assunto. A equipa da comunidade lê e entra em contacto.',
      formTitle: 'Enviar um pedido',
      type: 'Assunto',
      chooseType: 'Escolha o assunto',
      types: {
        priere: 'Pedido de oração',
        visite: 'Pedido de visita',
        conseil: 'Conselho espiritual',
        action: 'Acção social / Ajuda',
        autre: 'Outro assunto'
      },
      name: 'O seu nome',
      email: 'O seu email',
      phone: 'Telefone',
      message: 'A sua mensagem',
      send: 'Enviar pedido',
      sending: 'A enviar…',
      success: 'O seu pedido foi enviado. A comunidade vai ler e responder com cuidado.',
      error: 'Ocorreu um erro ao enviar. Tente novamente.',
      honeypot: 'Deixe este campo vazio',
      privacyNote: 'Os seus dados são usados apenas para responder ao seu pedido.',
      seePage: 'Enviar um pedido',
      contactIntro: 'Prefere escrever-nos diretamente? Use o formulário de contacto ou ligue-nos.'
    },
    visit: {
      title: 'Preparar a minha visita',
      lead: 'Tudo o que precisa de saber antes de vir ao culto: onde, quando, como e o que esperar.',
      cta: 'Preparar a minha visita',
      addressTitle: 'Onde estamos',
      address: 'Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola',
      mapTitle: 'Mapa e acesso',
      mapLink: 'Abrir no mapa',
      transport: 'Como chegar: táxi ou autocarro até Calemba 2 (junto à PEP).',
      whenTitle: 'Horários dos cultos',
      whenLead: 'Programa semanal oficial da comunidade.',
      expectTitle: 'O que esperar',
      expect: [
        { title: 'Duração', text: 'Cerca de 1h30 a 2h, com cânticos, oração e a palavra.' },
        { title: 'Línguas', text: 'Os cultos são em português, com interpretação em francês e lingala.' },
        { title: 'Crianças', text: 'As crianças são bem-vindas e acompanhadas pelas mamãs.' },
        { title: 'Tenue', text: 'Venha como está; no domingo, roupa discreta e digna.' }
      ],
      firstTitle: 'Primeira vez?',
      firstText: 'Preencha o formulário abaixo e a equipa de acolhimento preparará a sua chegada.',
      formName: 'O seu nome',
      formEmail: 'O seu email ou telefone',
      formDate: 'Data prevista',
      formMsg: 'Mensagem (opcional)',
      formSend: 'Enviar',
      formSending: 'A enviar…',
      formSuccess: 'Recebemos o seu aviso. A equipa de acolhimento vai estar à sua espera.',
      formError: 'Não foi possível enviar. Tente novamente ou ligue-nos.',
      formPrivacy: 'Os seus dados servem apenas para o acolher.',
      contactsTitle: 'Contactos',
      phone: 'Telefone',
      email: 'Email',
      whatsappSoon: 'WhatsApp: a confirmar pela Direção.',
      backHome: 'Voltar ao início'
    },
    protection: {
      title: 'Proteção das crianças e pessoas vulneráveis',
      lead: 'A comunidade acolhe todas as pessoas com cuidado e responsabilidade.',
      principlesTitle: 'Os nossos princípios',
      principles: [
        'Cada criança e cada pessoa vulnerável é acolhida com dignidade e respeito.',
        'Nenhuma criança é fotografada, filmada ou citada sem autorização escrita de um pai ou tutor.',
        'As informações partilhadas em confidência são guardadas em sigilo.',
        'Qualquer situação de risco é encaminhada com prudência e discrição.'
      ],
      reportTitle: 'Como sinalizar',
      reportText: 'Se viu ou viveu uma situação de risco, fale com um responsável da comunidade ou escreva-nos. A sua mensagem será tratada com confidencialidade.',
      reportBtn: 'Falar com a comunidade',
      reportEmail: 'Email de contacto',
      reviewNote: 'Este texto será revisto pela Direção antes da publicação definitiva.'
    },
    consent: {
      label: 'Autorizo o tratamento dos meus dados para responder ao meu pedido.',
      required: 'É necessário dar o seu consentimento para enviar o formulário.'
    },
    departments: {
      title: 'Departamentos',
      subtitle: 'Os ministérios que animam a vida da igreja.',
      empty: 'Nenhum departamento registado de momento.'
    },
    gallery: {
      title: 'Galeria',
      subtitle: 'Momentos da nossa comunidade.',
      items: [
        { title: 'Culto de louvor e adoração', text: 'Celebração com coral e orquestra.' },
        { title: 'Acção social', text: 'Distribuição de alimentos aos mais necessitados.' },
        { title: 'Retiro espiritual', text: 'Fim de semana de oração e meditação.' },
        { title: 'Conferência bíblica', text: 'Ensino sobre as profecias.' }
      ]
    },
    donations: {
      title: 'Dons e ofertas',
      subtitle: 'A sua contribuição sustenta as obras da comunidade e a acção social.',
      methodsTitle: 'Formas de contribuir',
      note: 'Para ofertas em dinheiro, dirija-se à secretaria nos dias de culto.',
      empty: 'As formas de contribuição serão publicadas em breve.'
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Fale connosco ou visite-nos em Calemba 2.',
      nom: 'O seu nome',
      email: 'O seu email',
      message: 'A sua mensagem',
      send: 'Enviar mensagem',
      sending: 'A enviar…',
      address: 'Endereço',
      phone: 'Telefone',
      emailLabel: 'Email',
      honeypot: 'Deixe este campo vazio',
      success: 'A sua mensagem foi enviada com sucesso. Responderemos em breve.',
      error: 'Ocorreu um erro ao enviar. Tente novamente.'
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      madeWith: 'Comunidade viva, ao serviço de Calemba 2.',
      privacy: 'Política de Privacidade'
    },
    admin: {
      loginTitle: 'Área reservada',
      loginSubtitle: 'Entre com as suas credenciais de administrador.',
      email: 'Email',
      password: 'Palavra-passe',
      showPassword: 'Mostrar palavra-passe',
      hidePassword: 'Ocultar palavra-passe',
      forgotPassword: 'Esqueceu-se da palavra-passe?',
      backToLogin: 'Voltar à ligação',
      resetIntro: 'Indique o endereço de email da sua conta para receber um link de recuperação.',
      resetSend: 'Enviar link de recuperação',
      resetEmailSent: 'Se existir uma conta associada a este email, receberá um link para redefinir a palavra-passe.',
      resetPasswordTitle: 'Definir nova palavra-passe',
      resetPasswordIntro: 'Defina uma nova palavra-passe para a sua conta.',
      resetSave: 'Guardar nova palavra-passe',
      resetSuccess: 'Palavra-passe redefinida. Já pode iniciar sessão.',
      resetError: 'Não foi possível concluir a recuperação. Solicite um novo link e tente novamente.',
      resetInvalidLink: 'Este link de recuperação é inválido ou expirou. Solicite um novo link.',
      resetUnavailable: 'A recuperação só está disponível com a ligação real ao Supabase.',
      login: 'Entrar',
      loggingIn: 'A entrar…',
      invalid: 'Credenciais inválidas. Tente novamente.',
      backToSite: 'Voltar ao site',
      dashboardTitle: 'Painel',
      welcome: 'Bem-vindo',
      stats: {
        members: 'Membros totais',
        activities: 'Actividades este mês',
        reports: 'Relatórios em espera',
        announcements: 'Anúncios activos'
      },
      nextActivities: 'Próximas actividades',
      recentReports: 'Relatórios recentes',
      membersTitle: 'Membros',
      reportsTitle: 'Relatórios',
      announcementsTitle: 'Anúncios',
      newLabel: 'Adicionar',
      editLabel: 'Editar',
      deleteLabel: 'Eliminar',
      saveLabel: 'Guardar',
      cancelLabel: 'Cancelar',
      confirmDelete: 'Eliminar este registo?',
      saved: 'Registo guardado.',
      deleted: 'Registo eliminado.',
      loading: 'A carregar…',
      empty: 'Sem dados.',
      notConfigured: 'Supabase não está configurado.',
      error: 'Erro ao carregar os dados. Tente novamente.',
      logoutConfirm: 'Deseja terminar sessão?',
      demoMode: 'Modo demonstração — dados locais, sem ligação ao Supabase. As alterações não são guardadas.',
      accessDenied: 'É necessário iniciar sessão para aceder a esta área.',
      passwordTitle: 'Palavra-passe',
      passwordIntro: 'Altere a palavra-passe da sua conta de administrador.',
      currentPassword: 'Palavra-passe atual',
      newPassword: 'Nova palavra-passe',
      confirmPassword: 'Confirmar nova palavra-passe',
      passwordSave: 'Alterar palavra-passe',
      passwordMismatch: 'A nova palavra-passe e a confirmação não coincidem.',
      passwordTooShort: 'A nova palavra-passe deve ter pelo menos 8 caracteres.',
      passwordSame: 'A nova palavra-passe deve ser diferente da atual.',
      passwordWrong: 'Palavra-passe atual incorreta.',
      passwordUpdated: 'Palavra-passe alterada com sucesso.',
      passwordNotAvailable: 'Disponível apenas com o Supabase ligado (modo real).',
      subscriptionsTitle: 'Inscrições',
      subscriptionsNote: 'Pedidos enviados pelos formulários do site (eventos e grupos).',
      typeEvent: 'Evento',
      typeGroup: 'Grupo',
      typeRequest: 'Pedido',
      statusNew: 'Nouveau',
      statusProgress: 'En cours',
      statusDone: 'Traité',
      statusArchived: 'Archivé',
      statusLabel: 'Statut',
      exportCsv: 'Exporter en CSV',
      filterAll: 'Tous',
      filterByStatus: 'Filtrer par statut',
      priorityUrgent: 'Urgent',
    }
  },

  fr: {
    meta: {
      description:
        'Templo Árvore da Vida — communauté kimbanguiste, à Calemba 2, près de la PEP, Kilamba Kiaxi, Luanda, Angola. Foi, partage et croissance spirituelle.'
    },
    brand: {
      name: 'Templo',
      highlight: 'Árvore',
      suffix: 'de la Vie',
      tagline: 'Communauté kimbanguiste · Calemba 2, Luanda',
      sigle: 'T.A.V. — 4ª Geração'
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      activities: 'Activités',
      announcements: 'Annonces',
      departments: 'Départements',
      gallery: 'Galerie',
      donations: 'Dons',
      contact: 'Contact',
      dashboard: 'Tableau de bord',
      members: 'Membres',
      reports: 'Rapports',
      settings: 'Paramètres',
      logout: 'Déconnexion',
      admin: 'Espace réservé',
      memberArea: 'Espace membre',
      events: 'Événements',
      groups: 'Groupes',
      subscriptions: 'Inscriptions',
      requests: 'Demandes',
      visit: 'Visiter',
      protection: 'Protection',
      content: 'Contenu du site',
    },
    langNames: { pt: 'Portugais', fr: 'Français', kg: 'Kikongo', ln: 'Lingala' },
    theme: { toDark: 'Thème sombre', toLight: 'Thème clair' },
    picker: {
      title: 'Choisissez votre langue',
      subtitle: 'Le site est en portugais par défaut. Choisissez la langue que vous préférez pour continuer.',
      confirm: 'Continuer en portugais',
      change: 'Changer de langue'
    },
    hero: {
      badge: 'Communauté kimbanguiste',
      title: 'Un lieu de foi, de partage et de croissance spirituelle',
      subtitle:
        'Bienvenue au Templo Árvore da Vida, à Calemba 2, près de la PEP — une communauté vivante qui marche sous la direction du Papa Simão Kimbangu Kiangani.',
      ctaPrimary: 'Découvrir l\'église',
      ctaSecondary: 'Voir les activités',
      locationLabel: 'Où nous trouver',
      verse: 'Apocalypse 22:14'
    },
    about: {
      title: 'À propos',
      lead:
        'Le Templo Árvore da Vida est une communauté kimbanguiste, réunie à Calemba 2, près de la PEP, dans la municipalité de Kilamba Kiaxi, à Luanda.',
      historyTitle: 'Notre histoire',
      history:
        'Le kimbanguisme est né du ministère du prophète Simão Kimbangu, à Nkamba, et est présent en Angola depuis des décennies. Le Templo Árvore da Vida est une communauté kimbanguiste à Luanda : elle partage la foi doctrinale du kimbanguisme et vit sous la direction spirituelle du Papa Simão Kimbangu Kiangani.',
      valuesTitle: 'Nos valeurs',
      values: [
        { title: 'Bolingo — Amour', text: 'Accueillir chaque personne avec la sollicitude et la tendresse de l\'Évangile.' },
        { title: 'Mibéko — Commandements', text: 'Marcher ensemble dans la fidélité aux commandements de Dieu.' },
        { title: 'Misala — Œuvres', text: 'Servir la communauté par des œuvres concrètes de foi et de solidarité.' }
      ],
      identityTitle: 'Notre identité',
      identity: [
        { label: 'Nom', value: 'Templo Árvore da Vida — 4ª Génération (T.A.V.)' },
        { label: 'Nom du temple', value: 'Templo Papa Simão Kimbangu Kiangani — Deus Espírito Santo de Angola' },
        { label: 'Confession', value: 'Communauté kimbanguiste' },
        { label: 'Direction spirituelle', value: 'Papa Simão Kimbangu Kiangani' },
        { label: 'Localisation', value: 'Calemba 2, près de la PEP — Kilamba Kiaxi, Luanda' },
        { label: 'Pays', value: 'Angola' },
        { label: 'Devise', value: 'Bolingo · Mibéko · Misala' }
      ]
    },
    activities: {
      title: 'Activités et horaires',
      subtitle: 'Les rencontres régulières de notre communauté.',
      empty: 'Aucune activité publiée pour le moment.',
      days: {
        MON: 'Lundi', TUE: 'Mardi', WED: 'Mercredi', THU: 'Jeudi', FRI: 'Vendredi', SAT: 'Samedi', SUN: 'Dimanche',
        MER: 'Mercredi', JEU: 'Jeudi', VEN: 'Vendredi', DIM: 'Dimanche'
      }
    },
    announcements: {
      title: 'Annonces',
      subtitle: 'Les dernières nouvelles de la communauté.',
      empty: 'Aucune annonce publiée pour le moment.',
      showMore: "Voir plus d'annonces",
      showLess: 'Voir moins',
    },
    events: {
      title: "Agenda de la communauté",
      lead: "Les prochaines rencontres, célébrations et activités du Templo Árvore da Vida.",
      empty: "Aucun événement publié pour le moment.",
      upcoming: "Événements à venir",
      past: "Événements déjà passés",
      date: "Date",
      time: "Heure",
      place: "Lieu",
      dateTbd: "Date à confirmer",
      subscribe: "M'inscrire",
      seeAll: "Voir tout l'agenda"
    },
    groups: {
      title: "Groupes de la communauté",
      lead: "Trouvez votre place : chorale, jeunesse, mamans, action sociale et autres ministères.",
      empty: "Aucun groupe publié pour le moment.",
      meeting: "Rencontre",
      place: "Lieu",
      leader: "Responsable",
      subscribe: "Je veux en faire partie",
      seeAll: "Voir les groupes"
    },
    inscription: {
      formTitleEvent: "Inscription à l'événement",
      formTitleGroup: "Inscription au groupe",
      formLead: "Remplissez vos informations. Le secrétariat vous contactera pour confirmer.",
      chooseEvent: "Choisissez l'événement",
      chooseGroup: "Choisissez le groupe",
      name: "Votre nom",
      email: "Votre e-mail",
      phone: "Téléphone",
      message: "Message (facultatif)",
      send: "Envoyer l'inscription",
      sending: "Envoi en cours…",
      success: "Votre inscription a bien été envoyée. Nous vous contacterons bientôt.",
      error: "Une erreur s'est produite. Réessayez.",
      close: "Fermer",
      honeypot: "Laissez ce champ vide",
      privacyNote: "Vos données servent uniquement à répondre à votre inscription."
    },
    requests: {
      title: "Demandes",
      lead: "Envoyez une demande de prière, une visite, un conseil ou un autre sujet. L'équipe de la communauté lit votre message et vous contacte.",
      formTitle: "Envoyer une demande",
      type: "Sujet",
      chooseType: "Choisissez le sujet",
      types: {
        priere: "Demande de prière",
        visite: "Demande de visite",
        conseil: "Conseil spirituel",
        action: "Action sociale / Aide",
        autre: "Autre sujet"
      },
      name: "Votre nom",
      email: "Votre e-mail",
      phone: "Téléphone",
      message: "Votre message",
      send: "Envoyer la demande",
      sending: "Envoi en cours…",
      success: "Votre demande a été envoyée. La communauté la lira et vous répondra avec attention.",
      error: "Une erreur s'est produite. Réessayez.",
      honeypot: "Laissez ce champ vide",
      privacyNote: "Vos données servent uniquement à répondre à votre demande.",
      seePage: "Envoyer une demande",
      contactIntro: "Vous préférez nous écrire directement ? Utilisez le formulaire de contact ou appelez-nous."
    },
    visit: {
      title: "Préparer ma visite",
      lead: "Tout ce qu'il faut savoir avant de venir au culte : où, quand, comment et à quoi s'attendre.",
      cta: "Préparer ma visite",
      addressTitle: "Où nous trouver",
      address: "Calemba 2, près de la PEP — Kilamba Kiaxi, Luanda, Angola",
      mapTitle: "Carte et accès",
      mapLink: "Ouvrir sur la carte",
      transport: "Pour venir : taxi ou bus jusqu'à Calemba 2 (près de la PEP).",
      whenTitle: "Horaires des cultes",
      whenLead: "Programme hebdomadaire officiel de la communauté.",
      expectTitle: "À quoi s'attendre",
      expect: [
        { title: "Durée", text: "Environ 1h30 à 2h, avec chants, prière et la parole." },
        { title: "Langues", text: "Les cultes sont en portugais, avec interprétation en français et en lingala." },
        { title: "Enfants", text: "Les enfants sont bienvenus et accompagnés par les mamans." },
        { title: "Tenue", text: "Venez comme vous êtes ; le dimanche, une tenue sobre et digne." }
      ],
      firstTitle: "Première fois ?",
      firstText: "Remplissez le formulaire ci-dessous : l'équipe d'accueil préparera votre arrivée.",
      formName: "Votre nom",
      formEmail: "Votre e-mail ou téléphone",
      formDate: "Date prévue",
      formMsg: "Message (facultatif)",
      formSend: "Envoyer",
      formSending: "Envoi en cours…",
      formSuccess: "Nous avons reçu votre message. L'équipe d'accueil vous attendra.",
      formError: "L'envoi a échoué. Réessayez ou appelez-nous.",
      formPrivacy: "Vos données servent uniquement à vous accueillir.",
      contactsTitle: "Contacts",
      phone: "Téléphone",
      email: "E-mail",
      whatsappSoon: "WhatsApp : à confirmer par la Direction.",
      backHome: "Retour à l'accueil"
    },
    protection: {
      title: "Protection des enfants et des personnes vulnérables",
      lead: "La communauté accueille toute personne avec soin et responsabilité.",
      principlesTitle: "Nos principes",
      principles: [
        "Chaque enfant et chaque personne vulnérable est accueillie avec dignité et respect.",
        "Aucun enfant n'est photographié, filmé ou cité sans l'autorisation écrite d'un parent ou tuteur.",
        "Les informations partagées en confiance sont gardées confidentielles.",
        "Toute situation de risque est signalée avec prudence et discrétion."
      ],
      reportTitle: "Comment signaler",
      reportText: "Si vous avez vu ou vécu une situation de risque, parlez à un responsable de la communauté ou écrivez-nous. Votre message sera traité confidentiellement.",
      reportBtn: "Parler à la communauté",
      reportEmail: "E-mail de contact",
      reviewNote: "Ce texte sera revu par la Direction avant la publication définitive."
    },
    consent: {
      label: "J'autorise le traitement de mes données pour répondre à ma demande.",
      required: "Votre consentement est nécessaire pour envoyer le formulaire."
    },
    departments: {
      title: 'Départements',
      subtitle: 'Les ministères qui animent la vie de l\'église.',
      empty: 'Aucun département enregistré pour le moment.'
    },
    gallery: {
      title: 'Galerie',
      subtitle: 'Des moments de notre communauté.',
      items: [
        { title: 'Culte de louange et d\'adoration', text: 'Célébration avec chorale et orchestre.' },
        { title: 'Action sociale', text: 'Distribution de nourriture aux plus démunis.' },
        { title: 'Retraite spirituelle', text: 'Week-end de prière et de méditation.' },
        { title: 'Conférence biblique', text: 'Enseignement sur les prophéties.' }
      ]
    },
    donations: {
      title: 'Dons et offrandes',
      subtitle: 'Votre contribution soutient les œuvres de la communauté et l\'action sociale.',
      methodsTitle: 'Moyens de contribuer',
      note: 'Pour les offrandes en espèces, adressez-vous au secrétariat les jours de culte.',
      empty: 'Les modalités de contribution seront publiées prochainement.'
    },
    contact: {
      title: 'Contact',
      subtitle: 'Parlez-nous ou venez nous voir à Calemba 2.',
      nom: 'Votre nom',
      email: 'Votre email',
      message: 'Votre message',
      send: 'Envoyer le message',
      sending: 'Envoi en cours…',
      address: 'Adresse',
      phone: 'Téléphone',
      emailLabel: 'Email',
      honeypot: 'Laissez ce champ vide',
      success: 'Votre message a été envoyé avec succès. Nous vous répondrons bientôt.',
      error: 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer.'
    },
    footer: {
      rights: 'Tous droits réservés.',
      madeWith: 'Une communauté vivante, au service de Calemba 2.',
      privacy: 'Politique de confidentialité'
    },
    admin: {
      loginTitle: 'Espace réservé',
      loginSubtitle: 'Connectez-vous avec vos identifiants administrateur.',
      email: 'Email',
      password: 'Mot de passe',
      showPassword: 'Afficher le mot de passe',
      hidePassword: 'Masquer le mot de passe',
      forgotPassword: 'Mot de passe oublié ?',
      backToLogin: 'Retour à la connexion',
      resetIntro: 'Saisissez l’adresse e-mail de votre compte pour recevoir un lien de récupération.',
      resetSend: 'Envoyer le lien de récupération',
      resetEmailSent: 'Si un compte est associé à cette adresse, vous recevrez un lien de réinitialisation.',
      resetPasswordTitle: 'Définir un nouveau mot de passe',
      resetPasswordIntro: 'Définissez un nouveau mot de passe pour votre compte.',
      resetSave: 'Enregistrer le nouveau mot de passe',
      resetSuccess: 'Mot de passe réinitialisé. Vous pouvez vous connecter.',
      resetError: 'La récupération a échoué. Demandez un nouveau lien et réessayez.',
      resetInvalidLink: 'Ce lien de récupération est invalide ou expiré. Demandez un nouveau lien.',
      resetUnavailable: 'La récupération est disponible uniquement avec la connexion réelle à Supabase.',
      login: 'Se connecter',
      loggingIn: 'Connexion…',
      invalid: 'Identifiants invalides. Veuillez réessayer.',
      backToSite: 'Retour au site',
      dashboardTitle: 'Tableau de bord',
      welcome: 'Bienvenue',
      stats: {
        members: 'Membres totaux',
        activities: 'Activités ce mois',
        reports: 'Rapports en attente',
        announcements: 'Annonces actives'
      },
      nextActivities: 'Prochaines activités',
      recentReports: 'Rapports récents',
      membersTitle: 'Membres',
      reportsTitle: 'Rapports',
      announcementsTitle: 'Annonces',
      newLabel: 'Ajouter',
      editLabel: 'Modifier',
      deleteLabel: 'Supprimer',
      saveLabel: 'Enregistrer',
      cancelLabel: 'Annuler',
      confirmDelete: 'Supprimer cet enregistrement ?',
      saved: 'Enregistré.',
      deleted: 'Supprimé.',
      loading: 'Chargement…',
      empty: 'Aucune donnée.',
      notConfigured: 'Supabase n\'est pas configuré.',
      error: 'Erreur lors du chargement des données. Veuillez réessayer.',
      logoutConfirm: 'Voulez-vous vraiment vous déconnecter ?',
      demoMode: 'Mode démonstration — données locales, sans connexion à Supabase. Les modifications ne sont pas enregistrées.',
      accessDenied: 'Vous devez vous connecter pour accéder à cet espace.',
      passwordTitle: 'Mot de passe',
      passwordIntro: 'Changez le mot de passe de votre compte administrateur.',
      currentPassword: 'Mot de passe actuel',
      newPassword: 'Nouveau mot de passe',
      confirmPassword: 'Confirmer le nouveau mot de passe',
      passwordSave: 'Changer le mot de passe',
      passwordMismatch: 'Le nouveau mot de passe et la confirmation ne correspondent pas.',
      passwordTooShort: 'Le nouveau mot de passe doit contenir au moins 8 caractères.',
      passwordSame: "Le nouveau mot de passe doit être différent de l'actuel.",
      passwordWrong: 'Mot de passe actuel incorrect.',
      passwordUpdated: 'Mot de passe modifié avec succès.',
      passwordNotAvailable: 'Disponible uniquement avec Supabase connecté (mode réel).',
      subscriptionsTitle: 'Inscriptions',
      subscriptionsNote: 'Demandes envoyées depuis les formulaires du site (événements et groupes).',
      typeEvent: 'Événement',
      typeGroup: 'Groupe',
      typeRequest: 'Demande',
      statusNew: 'Nouveau',
      statusProgress: 'En cours',
      statusDone: 'Traité',
      statusArchived: 'Archivé',
      statusLabel: 'Statut',
      exportCsv: 'Exporter en CSV',
      filterAll: 'Tous',
      filterByStatus: 'Filtrer par statut',
      priorityUrgent: 'Urgent',
    }
  },

  // ------------------------------------------------------------
  // Kikongo (langue optionnelle — à valider par la communauté)
  // ------------------------------------------------------------
  kg: {
    meta: {
      description:
        'Templo Árvore da Vida — kimvuka kia Kimbanguiste, Calemba 2, pene na PEP, Kilamba Kiaxi, Luanda, Angola.'
    },
    brand: {
      name: 'Templo',
      highlight: 'Árvore',
      suffix: 'da Vida',
      tagline: 'Kimbanguiste · Calemba 2, Luanda',
      sigle: 'T.A.V. — 4ª Geração'
    },
    nav: {
      home: 'Kutanga',
      about: 'Mambu ma beto',
      activities: 'Misala',
      announcements: 'Nsangu',
      departments: 'Bibundu',
      gallery: 'Bifwanisu',
      donations: 'Makabu',
      contact: 'Kusolusana',
      dashboard: 'Kizandu kia kiyangili',
      members: 'Bantu ba nzo ya Nzambi',
      reports: 'Mikanda',
      settings: 'Bibongisilu',
      logout: 'Basika',
      admin: 'Kizandu kia bakani',
      memberArea: 'Kizandu kia bantu',
      events: 'Bisalu bia mvu',
      groups: 'Bibundu',
      subscriptions: 'Kusonama',
      requests: 'Kulomba',
      visit: 'Kukwiza',
      protection: 'Lutaninu',
      content: 'Mambu ya site',
    },
    langNames: { pt: 'Português', fr: 'Français', kg: 'Kikongo', ln: 'Lingala' },
    theme: { toDark: 'Mwtindu ya mpimpa', toLight: 'Mwtindu ya mwini' },
    picker: {
      title: 'Songa ndínga aku',
      subtitle: 'Site kele na português. Songa ndínga oyo nge zolaka.',
      confirm: 'Kumina na português',
      change: 'Soa ndínga'
    },
    hero: {
      badge: 'Kimvuka kia Kimbanguiste',
      title: 'Kisika kia lukwikilu, kia kukabana mpi kia kulunda moyo',
      subtitle:
        'Mbote! Wiza mbote na Templo Árvore da Vida, ku Calemba 2, pene na PEP — nzo ya Nzambi kia bantu ya moyo, ke kwenda na lutwadisu lua Papa Simão Kimbangu Kiangani.',
      ctaPrimary: 'Zaba nzo ya Nzambi',
      ctaSecondary: 'Tala misala',
      locationLabel: 'Kwisina beto',
      verse: 'Apocalipse 22:14'
    },
    about: {
      title: 'Mambu ma beto',
      lead:
        'Templo Árvore da Vida ke kimvuka kia Kimbanguiste, ke vukana ku Calemba 2, pene na PEP, mu Kilamba Kiaxi, Luanda.',
      historyTitle: 'Mambu ma ntama',
      history:
        'Kimbanguisme kubutukidi mu kisalu kia profeta Simão Kimbangu, ku Nkamba, mpi kele na Angola bamvula mingi. Templo Árvore da Vida ke kimvuka kia Kimbanguiste mu Luanda: ke kabana lukwikilu lua kimbanguisme mpi ke zingila na lutwadisu lua Papa Simão Kimbangu Kiangani.',
      valuesTitle: 'Mpila zeto',
      values: [
        { title: 'Bolingo — Zola', text: 'Kubaka bantu yonso na zola mpi na mbotama ya Evanzelo.' },
        { title: 'Mibéko — Bikomandama', text: 'Kutambula kumosi mu kukwikila bikomandama bia Nzambi.' },
        { title: 'Misala — Bisalu', text: 'Kusadisa bantu ya nzo ya Nzambi na bisalu bia kieleka mpi bia lusakumunu.' }
      ],
      identityTitle: 'Kizina kieto',
      identity: [
        { label: 'Nkumbu', value: 'Templo Árvore da Vida — 4ª Geração (T.A.V.)' },
        { label: 'Nkumbu ya tempelo', value: 'Templo Papa Simão Kimbangu Kiangani — Deus Espírito Santo de Angola' },
        { label: 'Lukwikilu', value: 'Kimvuka kia Kimbanguiste' },
        { label: 'Lutwadisu lua moyo', value: 'Papa Simão Kimbangu Kiangani' },
        { label: 'Kisika', value: 'Calemba 2, pene na PEP — Kilamba Kiaxi, Luanda' },
        { label: 'Nsi', value: 'Angola' },
        { label: 'Lema', value: 'Bolingo · Mibéko · Misala' }
      ]
    },
    activities: {
      title: 'Misala mpi bangonga',
      subtitle: 'Makita ma nzo ya Nzambi ya mvu na mvu.',
      empty: 'Ata kisalu kimo kimona ve.',
      days: {
        MON: 'Kia ntete', TUE: 'Kia zole', WED: 'Kia tatu', THU: 'Kia ya', FRI: 'Kia tanu', SAT: 'Kia sambanu', SUN: 'Kia lumingu',
        MER: 'Kia tatu', JEU: 'Kia ya', VEN: 'Kia tanu', DIM: 'Kia lumingu'
      }
    },
    announcements: {
      title: 'Nsangu',
      subtitle: 'Nsangu ya mpa ya nzo ya Nzambi.',
      empty: 'Ata nsangu kimo kimona ve.',
      showMore: 'Tala nsangu ya nkaka',
      showLess: 'Tala muna nkufi',
    },
    events: {
      title: 'Bisalu bia mvu ya nzo ya Nzambi',
      lead: 'Bisalu mpi binkunga ya nzo ya Nzambi ya Templo Árvore da Vida.',
      empty: 'Ata lukutakanu kimo kimona ve.',
      upcoming: 'Bisalu ke kwiza',
      past: 'Bisalu ke suka',
      date: 'Lumbu',
      time: 'Ngonga',
      place: 'Kisika',
      dateTbd: 'Lumbu ke ndandu',
      subscribe: 'Kusonama',
      seeAll: 'Tala bisalu yonso'
    },
    groups: {
      title: 'Bibundu bia nzo ya Nzambi',
      lead: 'Sosa kisika na nge: nkunga, toko, mama, kusadisa bantu mpi bibundu ya nkaka.',
      empty: 'Ata kibundu kimo kimona ve.',
      meeting: 'Lukutakanu',
      place: 'Kisika',
      leader: 'Ntwadisi',
      subscribe: 'Mekwiza mu kibundu',
      seeAll: 'Tala bibundu'
    },
    inscription: {
      formTitleEvent: 'Kusonama mu lukutakanu',
      formTitleGroup: 'Kusonama mu kibundu',
      formLead: 'Koma mambu na nge. Sekretari azosolisana na nge.',
      chooseEvent: 'Pona lukutakanu',
      chooseGroup: 'Pona kibundu',
      name: 'Nkumbu na nge',
      email: 'Email na nge',
      phone: 'Telefone',
      message: 'Nsangu (kisika)',
      send: 'Tinda kusonama',
      sending: 'Ke natinda…',
      success: 'Kusonama na nge kutumwa malamu. Tokosolisana na nge.',
      error: 'Kuvwanda na ntinu. Mekula mpe kusala.',
      close: 'Kanga',
      honeypot: 'Bika kisika muna ve',
      privacyNote: 'Mambu na nge osalelwaka kaka mu kuvutula.'
    },
    requests: {
      title: 'Mambu ya kulomba',
      lead: 'Tinda kulomba na nkunga, lukutakanu, ndongisilu to mambu ya nkaka. Bantu ba nzo ya Nzambi ke tangaka mpe ke solusanaka na nge.',
      formTitle: 'Tinda kulomba',
      type: 'Mambu',
      chooseType: 'Pona mambu',
      types: {
        priere: 'Kulomba na nkunga',
        visite: 'Kulomba lukutakanu',
        conseil: 'Ndongisilu ya mpeve',
        action: 'Kusadisa bantu / Lusadisu',
        autre: 'Mambu ya nkaka'
      },
      name: 'Nkumbu na nge',
      email: 'Email na nge',
      phone: 'Telefone',
      message: 'Nsangu na nge',
      send: 'Tinda kulomba',
      sending: 'Ke natinda…',
      success: 'Kulomba na nge kutumwa. Nzo ya Nzambi ke tanga mpe ke vutula na dikele.',
      error: 'Kuvwanda na ntinu. Mekula mpe kusala.',
      honeypot: 'Bika kisika muna ve',
      privacyNote: 'Mambu na nge osalelwaka kaka mu kuvutula.',
      seePage: 'Tinda kulomba',
      contactIntro: 'Kana olingi kusonika beto, sadila fomu ya kusolusana to bunga telefone.'
    },
    visit: {
      title: 'Kuyidika lukutakanu na mono',
      lead: 'Mambu yonso ya kuzaba ntete ya kukwiza na lukutakanu: kisika, tango, nzila mpi mambu ya kuvinza.',
      cta: 'Kuyidika lukutakanu na mono',
      addressTitle: 'Kisika kieto kele',
      address: 'Calemba 2, pene na PEP — Kilamba Kiaxi, Luanda, Angola',
      mapTitle: 'Karte mpi nzila',
      mapLink: 'Kanga na karte',
      transport: 'Nzila: taksi to biso tii Calemba 2 (pene na PEP).',
      whenTitle: 'Bangonga ya mabundu',
      whenLead: 'Programa ya mabundu ya nzo ya Nzambi.',
      expectTitle: 'Mambu ya kuvinza',
      expect: [
        { title: 'Mboumeli', text: 'Bansungi 1h30 to 2h, na binkunga, nsambu mpi ngou.' },
        { title: 'Ndínga', text: 'Mabundu kele na Kimbanguiste ya Portugal, na bafunzi ya Kifalanse mpi Lingala.' },
        { title: 'Bana', text: 'Bana ke ndimamaka mpi ke lambamaka na bamama.' },
        { title: 'Lutu', text: 'Kwiza mutindu nge kele; na lumbu ya Mfumu, lutu ya mbote.' }
      ],
      firstTitle: 'Mbala ya ntete?',
      firstText: 'Koma fomu yayi mpi bantu ya kukaba bakuyidika kukwiza na nge.',
      formName: 'Nkumbu na nge',
      formEmail: 'Email to telefone na nge',
      formDate: 'Lumbu yina nge ke kwiza',
      formMsg: 'Nsangu (kana nge ke zola)',
      formSend: 'Tinda',
      formSending: 'Ke natinda…',
      formSuccess: 'Beto me bakaka nsangu na nge. Bantu ya kukaba bakuvinza nge.',
      formError: 'Kutinda ku vwandaka. Mekula to benga biso.',
      formPrivacy: 'Mambu na nge ke salelwaka kaka mu kukaba nge.',
      contactsTitle: 'Kusolusana',
      phone: 'Telefone',
      email: 'Email',
      whatsappSoon: 'WhatsApp: ke ndandu na ntete.',
      backHome: 'Vutuka ku ntete'
    },
    protection: {
      title: 'Lutaninu ya bana mpi bantu ya mpasi',
      lead: 'Nzo ya Nzambi ke kabaka bantu yonso na luzolo mpi na kiyeka.',
      principlesTitle: 'Mibeko mieto',
      principles: [
        'Mwana mosi mosi mpi muntu mosi mosi ya mpasi ke kabamaka na buvele mpi lusakumunu.',
        'Mwana mosi ve ke nwaninamaka ve, ke salwaka film ve, ke tubilwaka ve kana bibuti to muntu ya ke lambaka nge ke ndimisa ve na mukanda.',
        'Mambu ya kusolulwa na ntwalansioni ke vwekamaka na bunkete.',
        'Mambu yonso ya mpasi ke pesamaka na mayele mpi na nsi.'
      ],
      reportTitle: 'Mutindu ya kusolula',
      reportText: 'Kana nge me mona to me vweka na mpasi, solula na muntu ya nzo ya Nzambi to sonika beto. Nsangu na nge ke salelwaka na ntwalansioni.',
      reportBtn: 'Solula na nzo ya Nzambi',
      reportEmail: 'Email ya kusolusana',
      reviewNote: 'Mukanda yayi ke talamaka na bakani ntete ya kubasisa.'
    },
    consent: {
      label: 'Mekwiza mambu na mono ke salelwaka mu kuvutula kulomba na mono.',
      required: 'Kuvutula kulomba ke lombaka ndimi ya nge.'
    },
    departments: {
      title: 'Bibundu',
      subtitle: 'Mabundu ke twadisa kisalu kia nzo ya Nzambi.',
      empty: 'Ata kibundu kimo kisonama ve.'
    },
    gallery: {
      title: 'Bifwanisu',
      subtitle: 'Bantu mpi bisalu bia nzo ya Nzambi.',
      items: [
        { title: 'Kisalu kia nkunga', text: 'Kusakumuka na nkunga mpi na beto.' },
        { title: 'Kusadisa bantu', text: 'Kukabula madia kua bantu ya mpasi.' },
        { title: 'Kupema mu moyo', text: 'Mvula mosi ya sambu mpi ya kuyindula.' },
        { title: 'Nsono ya Biblia', text: 'Kulonga mambu ma ntela.' }
      ]
    },
    donations: {
      title: 'Makabu mpi makutu',
      subtitle: 'Makutu aku ke sadisa bisalu bia nzo ya Nzambi.',
      methodsTitle: 'Mpila za kukaba',
      note: 'Mu makabu ma mbongo, kwenda kua sekretere mu maboko ma nkunga.',
      empty: 'Mpila za kukaba zi ta monikana na ntama.'
    },
    contact: {
      title: 'Kusolusana',
      subtitle: 'Solusana na beto to kwiza kutala beto ku Calemba 2.',
      nom: 'Nkumbu aku',
      email: 'Email aku',
      message: 'Nsangu aku',
      send: 'Tinda nsangu',
      sending: 'Ke tinda…',
      address: 'Kisika',
      phone: 'Telefone',
      emailLabel: 'Email',
      honeypot: 'Bikila kima ve mu kima yayi',
      success: 'Nsangu aku yantikisi kutumwa mbote. Tokusolula na nge na ntama.',
      error: 'Kuvanga mbi mu kutuma. Mekula mbala mosi.'
    },
    footer: {
      rights: 'Baluve yonso ya kukinga.',
      madeWith: 'Nzo ya Nzambi ya moyo, mu kisalu kia Calemba 2.',
      privacy: 'Mambu ya Kuvweka'
    },
    admin: {
      loginTitle: 'Kizandu kia bakani',
      loginSubtitle: 'Kota na nkumbu mpi mfindu aku.',
      email: 'Email',
      password: 'Mfindu kia nkutu',
      showPassword: 'Monisa mfindu kia nkutu',
      hidePassword: 'Bumba mfindu kia nkutu',
      forgotPassword: 'Mfindu kia nkutu me vilana?',
      backToLogin: 'Vutuka ku kota',
      resetIntro: 'Sonika email ya compte na nge samu na kubaka link ya kubongisa mfindu.',
      resetSend: 'Tinda link ya kubongisa',
      resetEmailSent: 'Kana compte kele na email yayi, nge tabaka link ya kubongisa mfindu.',
      resetPasswordTitle: 'Tula mfindu ya nkutu ya mpa',
      resetPasswordIntro: 'Tula mfindu ya nkutu ya mpa samu na compte na nge.',
      resetSave: 'Bika mfindu ya nkutu ya mpa',
      resetSuccess: 'Mfindu ya nkutu me bongisama. Nge lenda kota.',
      resetError: 'Kubongisa me salama ve. Lomba link ya mpa mpi meka diaka.',
      resetInvalidLink: 'Link yayi kele ya luvunu to me mana ntangu. Lomba link ya mpa.',
      resetUnavailable: 'Kubongisa kele kaka na Supabase ya kieleka.',
      login: 'Kota',
      loggingIn: 'Ke kota…',
      invalid: 'Mfindu kele mbote ve. Mekula mbala mosi.',
      backToSite: 'Vutuka ku site',
      dashboardTitle: 'Kizandu kia kiyangili',
      welcome: 'Mbote',
      stats: {
        members: 'Bantu yonso',
        activities: 'Misala ya mvula yayi',
        reports: 'Mikanda ke kingila',
        announcements: 'Nsangu ya kusoluka'
      },
      nextActivities: 'Misala ya ke kwiza',
      recentReports: 'Mikanda ya mpa',
      membersTitle: 'Bantu ba nzo ya Nzambi',
      reportsTitle: 'Mikanda',
      announcementsTitle: 'Nsangu',
      newLabel: 'Kubaka',
      editLabel: 'Kubongisa',
      deleteLabel: 'Kufwisa',
      saveLabel: 'Kubika',
      cancelLabel: 'Kuyeka',
      confirmDelete: 'Kufwisa mambu yayi?',
      saved: 'Mambu mabikididi.',
      deleted: 'Mambu mafwisidi.',
      loading: 'Ke vukisa…',
      empty: 'Mambu ve.',
      notConfigured: 'Supabase kizonama ve.',
      error: 'Kuvanga mbi mu kuvukisa mambu.',
      logoutConfirm: 'Kubasika?',
      demoMode: 'Kizandu kia kumonisa — mambu ma lokal, ka me kwenda ku Supabase ve.',
      accessDenied: 'Fwana kota na nkumbu mpi mfindu.',
      passwordTitle: 'Mfindu kia nkutu',
      passwordIntro: 'Soasa mfindu kia nkumbu aku ya bakani.',
      currentPassword: 'Mfindu kia nkutu kia ntama',
      newPassword: 'Mfindu kia nkutu kia mpa',
      confirmPassword: 'Tatika mfindu kia nkutu kia mpa',
      passwordSave: 'Soasa mfindu kia nkutu',
      passwordMismatch: 'Mfindu kia mpa kele na kifani ko.',
      passwordTooShort: 'Mfindu kia mpa fwana kuvanda na bite ni 8 to kuluta.',
      passwordSame: 'Mfindu kia mpa fwana kuvandila ka mfindu kia ntama ko.',
      passwordWrong: 'Mfindu kia nkutu kia ntama kele mbote ve.',
      passwordUpdated: 'Mfindu kia nkutu kiasoamana.',
      passwordNotAvailable: 'Ke kizolwa ve kaka na Supabase (mode ya kieleka).',
      subscriptionsTitle: 'Kusonama',
      subscriptionsNote: 'Mambu ma kutumwa na ba formulaires ya site (makita mpi bibundu).',
      typeEvent: 'Lukutakanu',
      typeGroup: 'Kibundu',
      typeRequest: 'Kulomba',
      statusNew: 'Ya mpa',
      statusProgress: 'Ke salama',
      statusDone: 'Me sala',
      statusArchived: 'Me bumba',
      statusLabel: 'Statut',
      exportCsv: 'Kumisa na CSV',
      filterAll: 'Yonso',
      filterByStatus: 'Sola na statut',
      priorityUrgent: 'Kisika ngolo',
    }
  },

  // ------------------------------------------------------------
  // Lingala (langue optionnelle — à valider par la communauté)
  // ------------------------------------------------------------
  ln: {
    meta: {
      description:
        'Templo Árvore da Vida — lingomba ya Kimbanguiste, Calemba 2, pene na PEP, Kilamba Kiaxi, Luanda, Angola.'
    },
    brand: {
      name: 'Templo',
      highlight: 'Árvore',
      suffix: 'da Vida',
      tagline: 'Kimbanguiste · Calemba 2, Luanda',
      sigle: 'T.A.V. — 4ª Geração'
    },
    nav: {
      home: 'Ebandeli',
      about: 'Na biso',
      activities: 'Makita',
      announcements: 'Nsango',
      departments: 'Misala',
      gallery: 'Bilili',
      donations: 'Makabo',
      contact: 'Kobenga biso',
      dashboard: 'Etanda ya bokambi',
      members: 'Bato ya ndako ya Nzambi',
      reports: 'Mikanda',
      settings: 'Bibongiseli',
      logout: 'Kobima',
      admin: 'Esika ya bakambi',
      memberArea: 'Esika ya bato',
      events: 'Makambo ya tango',
      groups: 'Bingómbá',
      subscriptions: 'Bokomi nkombo',
      requests: 'Mabondeli',
      visit: 'Koya',
      protection: 'Bobateli',
      content: 'Makambo ya site',
    },
    langNames: { pt: 'Português', fr: 'Français', kg: 'Kikongo', ln: 'Lingala' },
    theme: { toDark: 'Lolenge ya molili', toLight: 'Lolenge ya pole' },
    picker: {
      title: 'Pona monoko na yo',
      subtitle: 'Site ezali na portugais. Pona monoko oyo olingi.',
      confirm: 'Kokoba na portugais',
      change: 'Babola monoko'
    },
    hero: {
      badge: 'Lingomba ya Kimbanguiste',
      title: 'Esika ya bondimi, ya kokabola mpe ya kokola na molimo',
      subtitle:
        'Boyei malamu na Templo Árvore da Vida, na Calemba 2, pene na PEP — ndako ya Nzambi ya bato ya bomoyi, oyo ezali kokenda na bokambi ya Papa Simão Kimbangu Kiangani.',
      ctaPrimary: 'Yeba ndako ya Nzambi',
      ctaSecondary: 'Tala makita',
      locationLabel: 'Esika biso tozali',
      verse: 'Apocalipse 22:14'
    },
    about: {
      title: 'Na biso',
      lead:
        'Templo Árvore da Vida ezali lingomba ya Kimbanguiste, esangani na Calemba 2, pene na PEP, na Kilamba Kiaxi, Luanda.',
      historyTitle: 'Lisolo na biso',
      history:
        'Kimbanguisme ebotamaki na mosala ya profeta Simão Kimbangu, na Nkamba, mpe ezali na Angola bambula mingi. Templo Árvore da Vida ezali lingomba ya Kimbanguiste na Luanda: ekabolaka bondimi ya kimbanguisme mpe ezali kozinga na bokambi ya Papa Simão Kimbangu Kiangani.',
      valuesTitle: 'Mikano na biso',
      values: [
        { title: 'Bolingo — Bolingo', text: 'Koyamba bato nyonso na bolingo mpe na boboto ya Evanzelo.' },
        { title: 'Mibeko — Mibeko', text: 'Kotambola elongo na bosepeli na mibeko ya Nzambi.' },
        { title: 'Misala — Misala', text: 'Kosunga bato ya ndako ya Nzambi na misala ya solo ya bondimi mpe lisungi.' }
      ],
      identityTitle: 'Nkombo na biso',
      identity: [
        { label: 'Nkombo', value: 'Templo Árvore da Vida — 4ª Geração (T.A.V.)' },
        { label: 'Nkombo ya tempelo', value: 'Templo Papa Simão Kimbangu Kiangani — Deus Espírito Santo de Angola' },
        { label: 'Bondimi', value: 'Lingomba ya Kimbanguiste' },
        { label: 'Bokambi ya molimo', value: 'Papa Simão Kimbangu Kiangani' },
        { label: 'Esika', value: 'Calemba 2, pene na PEP — Kilamba Kiaxi, Luanda' },
        { label: 'Mboka', value: 'Angola' },
        { label: 'Lema', value: 'Bolingo · Mibéko · Misala' }
      ]
    },
    activities: {
      title: 'Makita mpe bangonga',
      subtitle: 'Makita ya ndako ya Nzambi ya mokolo na mokolo.',
      empty: 'Mosala moko ezali te.',
      days: {
        MON: 'Mokolo ya yambo', TUE: 'Mokolo ya mibale', WED: 'Mokolo ya misato', THU: 'Mokolo ya minei', FRI: 'Mokolo ya mitano', SAT: 'Mokolo ya motoba', SUN: 'Eyenga',
        MER: 'Mokolo ya misato', JEU: 'Mokolo ya minei', VEN: 'Mokolo ya mitano', DIM: 'Eyenga'
      }
    },
    announcements: {
      title: 'Nsango',
      subtitle: 'Nsango ya sika ya ndako ya Nzambi.',
      empty: 'Nsango moko ezali te.',
      showMore: 'Tala nsango mosusu',
      showLess: 'Tala mokuse',
    },
    events: {
      title: 'Makambo ya tango na ndako ya Nzambi',
      lead: 'Makambo mpe bonganga ya ndako ya Nzambi ya Templo Árvore da Vida.',
      empty: 'Likita moko ezali te.',
      upcoming: 'Makambo oyo ekobima',
      past: 'Makambo oyo eleki',
      date: 'Mokolo',
      time: 'Ngonga',
      place: 'Esika',
      dateTbd: 'Mokolo ekomami te',
      subscribe: 'Kokomisa nkombo',
      seeAll: 'Tala makambo nyonso'
    },
    groups: {
      title: 'Bingómbá ya ndako ya Nzambi',
      lead: 'Pona esika na yo: bônganga, bilenge, mamá, kosalisa bato mpe bingómbá mosusu.',
      empty: 'Lingómbá moko ezali te.',
      meeting: 'Likita',
      place: 'Esika',
      leader: 'Mokambi',
      subscribe: 'Nalingi kozala na lingómbá',
      seeAll: 'Tala bingómbá'
    },
    inscription: {
      formTitleEvent: 'Kokomisa nkombo na likita',
      formTitleGroup: 'Kokomisa nkombo na lingómbá',
      formLead: 'Kokoma makambo na yo. Sekretari akobenga yo.',
      chooseEvent: 'Pona likita',
      chooseGroup: 'Pona lingómbá',
      name: 'Nkombo na yo',
      email: 'Email na yo',
      phone: 'Telefone',
      message: 'Nsango (soki olingi)',
      send: 'Tinda nkombo',
      sending: 'Ezali kotinda…',
      success: 'Nkombo na yo etindami malamu. Tokobenga yo.',
      error: 'Ezali na bosolo te. Kutu yo mayele.',
      close: 'Kanga',
      honeypot: 'Tika esika oyo pamba',
      privacyNote: 'Makambo na yo esalelami kaka mpo ya kozongela yo.'
    },
    requests: {
      title: 'Mabondeli',
      lead: 'Tinda libondeli ya losambo, ya bokambi, ya kosalisa to ya likambo mosusu. Bato ya ndako ya Nzambi bakotanga mpe bakobenga yo.',
      formTitle: 'Tinda libondeli',
      type: 'Likambo',
      chooseType: 'Pona likambo',
      types: {
        priere: 'Libondeli ya losambo',
        visite: 'Libondeli ya bokambi',
        conseil: 'Toli ya molimo',
        action: 'Kosalisa bato / Lisalisi',
        autre: 'Lilambo mosusu'
      },
      name: 'Nkombo na yo',
      email: 'Email na yo',
      phone: 'Telefone',
      message: 'Nsango na yo',
      send: 'Tinda libondeli',
      sending: 'Ezali kotinda…',
      success: 'Libondeli na yo etindami. Ndako ya Nzambi ekotanga mpe ekobenga yo.',
      error: 'Ezali na bosolo te. Kutu yo mayele.',
      honeypot: 'Tika esika oyo pamba',
      privacyNote: 'Makambo na yo esalelami kaka mpo ya kozongela yo.',
      seePage: 'Tinda libondeli',
      contactIntro: 'Soki olingi kokoma biso, sadela formulaire ya kobenga biso to benga biso kwa telefone.'
    },
    visit: {
      title: 'Kobongisa mobembo na ngai',
      lead: 'Makambo nyonso ya koyeba liboso ya koya na likita: esika, tango, nzela mpe eloko ya kolikya.',
      cta: 'Kobongisa mobembo na ngai',
      addressTitle: 'Esika biso tózá',
      address: 'Calemba 2, pene na PEP — Kilamba Kiaxi, Luanda, Angola',
      mapTitle: 'Karte mpe nzela',
      mapLink: 'Kofungola na karte',
      transport: 'Nzela: taxi to biso tii Calemba 2 (pene na PEP).',
      whenTitle: 'Bangonga ya mabongisi',
      whenLead: 'Programme ya mabongisi ya ndako ya Nzambi.',
      expectTitle: 'Eloko ya kolikya',
      expect: [
        { title: 'Boumeli', text: 'Bansungi 1h30 to 2h, na banzembo, losambo mpe liloba.' },
        { title: 'Minoko', text: 'Mabongisi ezali na Kimbanguiste ya Portugal, na bafunzi ya Kifalanse mpe Lingala.' },
        { title: 'Bana', text: 'Bana bazali na bosepeli mpe bazali kobatama na bamama.' },
        { title: 'Bilamba', text: 'Yaka ndenge ozali; na eyenga, bilamba ya malamu.' }
      ],
      firstTitle: 'Mbala ya liboso?',
      firstText: 'Kokoma formulaire oyo mpe bato ya koyamba bakobongisa koya na yo.',
      formName: 'Nkombo na yo',
      formEmail: 'Email to telefone na yo',
      formDate: 'Mokolo oyo okoya',
      formMsg: 'Nsango (soki olingi)',
      formSend: 'Tinda',
      formSending: 'Ezali kotinda…',
      formSuccess: 'Biso tazoleka nsango na yo. Bato ya koyamba bakozela yo.',
      formError: 'Kotinda elongaki te. Kutu to benga biso.',
      formPrivacy: 'Makambo na yo esalelami kaka mpo ya koyamba yo.',
      contactsTitle: 'Bokobenga',
      phone: 'Telefone',
      email: 'Email',
      whatsappSoon: 'WhatsApp: ekoyebana na bokambi.',
      backHome: 'Kozonga na ebandeli'
    },
    protection: {
      title: 'Bobateli ya bana mpe bato ya mpasi',
      lead: 'Ndako ya Nzambi eyambaka bato nyonso na bolingo mpe na bokumbami.',
      principlesTitle: 'Mibeko na biso',
      principles: [
        'Mwana moko moko mpe moto moko moko ya mpasi bayambamaka na lokumu mpe na limemya.',
        'Mwana moko te azalaka na foto, video to nkombo te soki baboti to mobateli apesaki ndingisa na mokanda te.',
        'Makambo ya kopimela babatelamaka na nkuku.',
        'Makambo nyonso ya mpasi bapesamaka na bwanya mpe na mayele.'
      ],
      reportTitle: 'Ndenge ya koyebisa',
      reportText: 'Soki omoni to ozui likambo ya mpasi, tubela na mokambi ya ndako ya Nzambi to koma biso. Nsango na yo ekosalema na nkuku.',
      reportBtn: 'Kosala na ndako ya Nzambi',
      reportEmail: 'Email ya bokobenga',
      reviewNote: 'Mokanda oyo ekotalelama na bokambi liboso ya kobotama.'
    },
    consent: {
      label: 'Napesaka ndingisa mpo na kosalela makambo na ngai mpo na kozongela yo.',
      required: 'Ndingisa na yo esengeli mpo na kotinda.'
    },
    departments: {
      title: 'Misala',
      subtitle: 'Misala oyo ezali kotambwisa bomoyi ya ndako ya Nzambi.',
      empty: 'Mosala moko ekomami te.'
    },
    gallery: {
      title: 'Bilili',
      subtitle: 'Bato mpe misala ya ndako ya Nzambi.',
      items: [
        { title: 'Losambo ya banzembo', text: 'Losambo na banzembo mpe na orchestre.' },
        { title: 'Lisungi ya bato', text: 'Kokabola bilei na bato ya mposa.' },
        { title: 'Kopema na molimo', text: 'Week-end ya losambo mpe koyekola.' },
        { title: 'Likita ya Biblia', text: 'Koteyisa makambo ya ntoki.' }
      ]
    },
    donations: {
      title: 'Makabo mpe matabisi',
      subtitle: 'Likabo na yo ezali kosunga misala ya ndako ya Nzambi.',
      methodsTitle: 'Nzela ya kokaba',
      note: 'Mpo na makabo ya mboundu, kende epai ya sekretari na mikolo ya losambo.',
      empty: 'Nzela ya kokaba ekomami na nsima.'
    },
    contact: {
      title: 'Kobenga biso',
      subtitle: 'Solola na biso to yaka kotala biso na Calemba 2.',
      nom: 'Nkombo na yo',
      email: 'Email na yo',
      message: 'Nsango na yo',
      send: 'Tinda nsango',
      sending: 'Ezali kotinda…',
      address: 'Esika',
      phone: 'Telefone',
      emailLabel: 'Email',
      honeypot: 'Tika esika oyo pamba',
      success: 'Nsango na yo etindami malamu. Tokozongisa yo nsima ya moke.',
      error: 'Ezali na likambo na kotinda. Meká lisusu.'
    },
    footer: {
      rights: 'Makoki nyonso ebatelami.',
      madeWith: 'Ndako ya Nzambi ya bomoyi, na mosala ya Calemba 2.',
      privacy: 'Mibeko ya Nkukunu'
    },
    admin: {
      loginTitle: 'Esika ya bakambi',
      loginSubtitle: 'Kota na email mpe motindo ya nkuku na yo.',
      email: 'Email',
      password: 'Motindo ya nkuku',
      showPassword: 'Monisa motindo ya nkuku',
      hidePassword: 'Bomba motindo ya nkuku',
      forgotPassword: 'Obosani motindo ya nkuku?',
      backToLogin: 'Zonga na kokota',
      resetIntro: 'Komisa email ya compte na yo mpo na kozwa lien ya kozongisa motindo.',
      resetSend: 'Tinda lien ya kozongisa',
      resetEmailSent: 'Soki compte ezali na email oyo, okozwa lien ya kozongisa motindo.',
      resetPasswordTitle: 'Tia motindo ya nkuku ya sika',
      resetPasswordIntro: 'Tia motindo ya nkuku ya sika mpo na compte na yo.',
      resetSave: 'Bomba motindo ya sika',
      resetSuccess: 'Motindo ya nkuku ebongwani. Okoki kokota.',
      resetError: 'Kozongisa esalemi te. Senga lien ya sika mpe meka lisusu.',
      resetInvalidLink: 'Lien oyo ezali ya solo te to ntango na yango esili. Senga lien ya sika.',
      resetUnavailable: 'Kozongisa ezali kaka na Supabase ya solo.',
      login: 'Kota',
      loggingIn: 'Ezali kokota…',
      invalid: 'Makambo ya kokota ezali malamu te. Meká lisusu.',
      backToSite: 'Zonga na site',
      dashboardTitle: 'Etanda ya bokambi',
      welcome: 'Boyei malamu',
      stats: {
        members: 'Bato nyonso',
        activities: 'Misala ya mobu oyo',
        reports: 'Mikanda ezali kozela',
        announcements: 'Nsango ya polele'
      },
      nextActivities: 'Misala oyo ekoya',
      recentReports: 'Mikanda ya sika',
      membersTitle: 'Bato ya ndako ya Nzambi',
      reportsTitle: 'Mikanda',
      announcementsTitle: 'Nsango',
      newLabel: 'Kobakisa',
      editLabel: 'Kobongisa',
      deleteLabel: 'Kolimwisa',
      saveLabel: 'Kobomba',
      cancelLabel: 'Kotika',
      confirmDelete: 'Kolimwisa eloko oyo?',
      saved: 'Ekomami.',
      deleted: 'Elimwisami.',
      loading: 'Ezali kozwa…',
      empty: 'Eloko te.',
      notConfigured: 'Supabase ezali te.',
      error: 'Likambo na kozwa mikapo.',
      logoutConfirm: 'Kobima?',
      demoMode: 'Etanda ya demos — mikapo ya lokal, ezali kokende na Supabase te.',
      accessDenied: 'Esengeli kokota liboso.',
      passwordTitle: 'Motindo ya nkuku',
      passwordIntro: 'Bongisa motindo ya nkuku ya compte na yo ya bokambi.',
      currentPassword: 'Motindo ya nkuku ya ntango eza',
      newPassword: 'Motindo ya nkuku ya sika',
      confirmPassword: 'Tatola motindo ya nkuku ya sika',
      passwordSave: 'Bongisa motindo ya nkuku',
      passwordMismatch: 'Motindo ya sika na tatoli ezali ekokani te.',
      passwordTooShort: 'Motindo ya sika esengeli kozala na bilembo 8 to eleki.',
      passwordSame: 'Motindo ya sika esengeli kozala nde ntango eza te.',
      passwordWrong: 'Motindo ya nkuku ya ntango eza ezali malamu te.',
      passwordUpdated: 'Motindo ya nkuku ebongisami.',
      passwordNotAvailable: 'Ekoki kaka na Supabase (mode ya solo).',
      subscriptionsTitle: 'Bokomi nkombo',
      subscriptionsNote: 'Mabondeli oyo etindami na ba formulaires ya site (makita mpi bingómbá).',
      typeEvent: 'Likita',
      typeGroup: 'Lingómbá',
      typeRequest: 'Libondeli',
      statusNew: 'Ya sika',
      statusProgress: 'Ezali kosalema',
      statusDone: 'Esalemi',
      statusArchived: 'Ebombami',
      statusLabel: 'Statut',
      exportCsv: 'Kobimisa na CSV',
      filterAll: 'Nyonso',
      filterByStatus: 'Pona na statut',
      priorityUrgent: 'Libaku',
    }
  }
};

const SUPPORTED_LANGS = Object.keys(translations);
let currentLang = 'pt';

function getSavedLang() {
  try {
    var saved = localStorage.getItem('preferredLanguage');
    return saved && translations[saved] ? saved : null;
  } catch (e) {
    return null;
  }
}

/**
 * Détermine la langue de départ :
 *   1. paramètre d'URL `?lang=fr` (lien partageable) ;
 *   2. préférence enregistrée par le visiteur (localStorage) ;
 *   3. portugais par défaut — le visiteur doit CHOISIR activement une autre langue.
 * Les langues autorisées sont configurées dans config.js (church.languages).
 */
function resolveInitialLang(search, saved, allowed, defaultLang) {
  var supported = Array.isArray(allowed) && allowed.length
    ? allowed.filter(function (l) { return !!translations[l]; })
    : SUPPORTED_LANGS.slice();
  var fallback = supported.indexOf(defaultLang) !== -1 ? defaultLang : (supported[0] || 'pt');

  var fromUrl = null;
  if (search) {
    try {
      var query = String(search).replace(/^\?/, '').split('&');
      for (var i = 0; i < query.length; i++) {
        var pair = query[i].split('=');
        if (decodeURIComponent(pair[0] || '') === 'lang' && pair[1]) {
          fromUrl = decodeURIComponent(pair[1]).toLowerCase();
          break;
        }
      }
    } catch (e) { fromUrl = null; }
  }
  if (fromUrl && supported.indexOf(fromUrl) !== -1) return fromUrl;
  if (saved && supported.indexOf(saved) !== -1) return saved;
  return fallback;
}

function setLanguage(lang, options) {
  if (typeof window !== 'undefined' && window.SITE_TEXT_OVERRIDES && window.SITE_TEXT_OVERRIDES[lang]) {
    translations[lang] = Object.assign({}, translations[lang], window.SITE_TEXT_OVERRIDES[lang]);
  }
  if (!translations[lang]) return;
  currentLang = lang;
  try {
    localStorage.setItem('preferredLanguage', lang);
  } catch (e) { /* stockage indisponible */ }
  if (typeof window !== 'undefined') {
    if (typeof window.onLanguageChange === 'function') {
      window.onLanguageChange(lang);
    } else if ((!options || options.silent !== true) && typeof window.refreshContent === 'function') {
      window.refreshContent();
    }
  }
}

function parseOverride(value) {
  if (typeof value === 'string' && (value.charAt(0) === '[' || value.charAt(0) === '{')) {
    try { return JSON.parse(value); } catch (e) { return value; }
  }
  return value;
}

function t(key) {
  var ov = (typeof window !== 'undefined' && window.SITE_TEXT_OVERRIDES) || null;
  if (ov && ov[currentLang] && ov[currentLang][key] !== undefined && ov[currentLang][key] !== '') {
    return parseOverride(ov[currentLang][key]);
  }
  var parts = String(key).split('.');
  var chain = [translations[currentLang], translations.pt];
  for (var c = 0; c < chain.length; c++) {
    var node = chain[c];
    for (var i = 0; i < parts.length; i++) {
      if (node && node[parts[i]] !== undefined) node = node[parts[i]];
      else { node = undefined; break; }
    }
    if (node !== undefined) return node;
  }
  return key;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { translations, SUPPORTED_LANGS, t, setLanguage, getSavedLang, resolveInitialLang };
}

/* ---------- Page légale bilingue (pt / fr) ---------- */
(function () {
  'use strict';

  var CONTENT = {
    pt: {
      title: 'Política de Privacidade',
      subtitle: 'O que fazemos com os seus dados quando visita este site.',
      updated: 'Última atualização: 30 de dezembro de 2026',
      sections: [
        {
          h: '1. Quem somos',
          p: [
            'Este site é oficial da comunidade <strong>Templo Árvore da Vida — 4ª Geração (T.A.V.)</strong>, comunidade kimbanguista, com sede em Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola.',
            'Responsável: a comunidade Templo Árvore da Vida (T.A.V.) — comunidade kimbanguista, Calemba 2, junto à PEP, Kilamba Kiaxi, Luanda. Contacto: <a href="mailto:temploarvoredavida@gmail.com">temploarvoredavida@gmail.com</a> · 931 089 204 · 921 227 093 · 948 226 809 · 945 125 149.'
          ]
        },
        {
          h: '2. Que dados recolhemos e porquê',
          ul: [
            '<strong>Formulário de contacto</strong> — nome, endereço de email, mensagem e a língua escolhida no site. Finalidade: responder ao seu pedido. Base: o seu consentimento, ao enviar o formulário.',
            '<strong>Inscrições em eventos e grupos</strong> — nome, email, telefone e mensagem facultativa enviados pelos formulários das páginas « Eventos » e « Grupos ». Finalidade: organizar a actividade e entrar em contacto. Base: o seu consentimento, ao enviar o formulário. Visível apenas para a administração da comunidade.',
            '<strong>Pedidos (oração, visita, conselho, acção social)</strong> — nome, email, telefone e mensagem enviados pela página « Pedidos ». Finalidade: responder com cuidado. Base: o seu consentimento, ao enviar o formulário. Visível apenas para a administração da comunidade e eliminado depois de tratado.',
            '<strong>Área reservada (administração)</strong> — nome, departamento, email e telefone de membros da comunidade, bem como relatórios internos. Estes dados <strong>não são públicos</strong>: só os administradores autenticados lhes podem aceder. Finalidade: gestão da vida da igreja.',
            '<strong>Registos técnicos</strong> — o endereço IP, a data e hora e o tipo de navegador são registados automaticamente pelo alojador (Vercel) para segurança e funcionamento do site.',
            '<strong>Nenhum cookie</strong> de publicidade ou de estatística é usado. A escolha de língua fica guardada apenas no seu aparelho (memória local do navegador) e não é enviada para nós.'
          ]
        },
        {
          h: '3. Com quem são partilhados',
          p: ['Os dados nunca são vendidos nem cedidos para publicidade. São tratados apenas pelos serviços necessários ao funcionamento do site:'],
          ul: [
            '<strong>Formspree</strong> (Estados Unidos) — receção e encaminhamento das mensagens do formulário de contacto.',
            '<strong>Google</strong> (Gmail e Google Fonts, Estados Unidos) — receção das mensagens na caixa temploarvoredavida@gmail.com e carregamento das letras usadas no site.',
            '<strong>Supabase</strong> (União Europeia, Irlanda) — base de dados onde ficam guardados os dados da área reservada, com acesso protegido.',
            '<strong>Vercel</strong> (Estados Unidos) — alojamento do site e registos técnicos.'
          ],
          note: 'Estes serviços podem estar fora de Angola: os seus dados podem ser transferidos e tratados noutros países, incluindo os Estados Unidos.'
        },
        {
          h: '4. Durante quanto tempo guardamos',
          ul: [
            'Inscrições em eventos e grupos: conservadas apenas enquanto a actividade estiver a ser preparada e durante os <strong>30 dias</strong> seguintes; depois são eliminadas ou guardadas apenas com o seu acordo.',
            'Mensagens do formulário de contacto: cada mensagem é avaliada nos <strong>7 dias</strong> seguintes à receção. As que não têm valor duradouro para a comunidade são eliminadas; as restantes conservam-se apenas enquanto forem úteis e podem ser eliminadas a qualquer momento a pedido do seu autor.',
            'Dados de membros: enquanto a pessoa fizer parte da comunidade; são eliminados quando deixa de pertencer.',
            'Registos técnicos do alojador: segundo os prazos normais da Vercel (curto período).'
          ]
        },
        {
          h: '5. Os seus direitos',
          p: [
            'Pode pedir, a qualquer momento, o acesso aos seus dados, a sua correção ou a sua eliminação, e retirar o consentimento dado para o formulário de contacto. Basta escrever para <a href="mailto:temploarvoredavida@gmail.com">temploarvoredavida@gmail.com</a> ou telefonar a um dos números indicados. Responderemos num prazo razoável.'
          ]
        },
        {
          h: '6. Segurança',
          p: [
            'O site usa ligação encriptada (HTTPS). O acesso à área reservada é protegido por palavra-passe individual e os dados dos membros não são visíveis ao público. Ainda assim, nenhum sistema é infalível: nunca envie dados sensíveis pelo formulário de contacto.'
          ]
        },
        {
          h: '7. Cookies',
          p: [
            'Este site <strong>não usa cookies</strong> nem ferramentas de medição de audiência. Não há, por isso, nenhum banner de consentimento.'
          ]
        },
        {
          h: '8. Alterações',
          p: [
            'Esta política pode ser atualizada. A data da última alteração aparece sempre no topo desta página.'
          ]
        },
        {
          h: '9. Nota',
          p: [
            'Este texto é uma informação técnica e não substitui aconselhamento jurídico. Se tiver dúvidas sobre os seus direitos, consulte um profissional.'
          ]
        }
      ],
      back: 'Voltar ao site'
    },
    fr: {
      title: 'Politique de confidentialité',
      subtitle: 'Ce que nous faisons de vos données lorsque vous visitez ce site.',
      updated: 'Dernière mise à jour : 30 décembre 2026',
      sections: [
        {
          h: '1. Qui nous sommes',
          p: [
            'Ce site est le site officiel de la communauté <strong>Templo Árvore da Vida — 4ª Geração (T.A.V.)</strong>, communauté kimbanguiste, située à Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola.',
            'Responsable : la communauté Templo Árvore da Vida (T.A.V.) — communauté kimbanguiste, Calemba 2, junto à PEP, Kilamba Kiaxi, Luanda. Contact : <a href="mailto:temploarvoredavida@gmail.com">temploarvoredavida@gmail.com</a> · 931 089 204 · 921 227 093 · 948 226 809 · 945 125 149.'
          ]
        },
        {
          h: '2. Quelles données et pourquoi',
          ul: [
            '<strong>Formulaire de contact</strong> — nom, adresse email, message et langue choisie sur le site. Finalité : répondre à votre demande. Base : votre consentement, au moment de l\u2019envoi.',
            '<strong>Inscriptions aux événements et aux groupes</strong> — nom, email, téléphone et message facultatif envoyés par les formulaires des pages « Événements » et « Groupes ». Finalité : organiser l\u2019activité et vous contacter. Base : votre consentement, au moment de l\u2019envoi. Visibles uniquement par l\u2019administration de la communauté.',
            '<strong>Demandes (prière, visite, conseil, action sociale)</strong> — nom, email, téléphone et message envoyés par la page « Demandes ». Finalité : répondre avec attention. Base : votre consentement, au moment de l\u2019envoi. Visibles uniquement par l\u2019administration de la communauté et supprimées après traitement.',
            '<strong>Espace réservé (administration)</strong> — nom, département, email et téléphone des membres de la communauté, ainsi que des rapports internes. Ces données <strong>ne sont pas publiques</strong> : seuls les administrateurs connectés y ont accès. Finalité : gestion de la vie de l\u2019église.',
            '<strong>Journaux techniques</strong> — l\u2019adresse IP, la date et l\u2019heure, le type de navigateur sont enregistrés automatiquement par l\u2019hébergeur (Vercel) pour la sécurité et le bon fonctionnement du site.',
            '<strong>Aucun cookie</strong> publicitaire ou statistique n\u2019est utilisé. Le choix de langue reste sur votre appareil (mémoire locale du navigateur) et ne nous est pas transmis.'
          ]
        },
        {
          h: '3. Avec qui elles sont partagées',
          p: ['Les données ne sont jamais vendues ni cédées à des fins publicitaires. Elles sont traitées uniquement par les services nécessaires au fonctionnement du site :'],
          ul: [
            '<strong>Formspree</strong> (États-Unis) — réception et transmission des messages du formulaire de contact.',
            '<strong>Google</strong> (Gmail et Google Fonts, États-Unis) — réception des messages dans la boîte temploarvoredavida@gmail.com et chargement des polices utilisées par le site.',
            '<strong>Supabase</strong> (Union européenne, Irlande) — base de données contenant les informations de l\u2019espace réservé, à accès protégé.',
            '<strong>Vercel</strong> (États-Unis) — hébergement du site et journaux techniques.'
          ],
          note: 'Ces services peuvent se trouver hors d\u2019Angola : vos données peuvent être transférées et traitées dans d\u2019autres pays, notamment aux États-Unis.'
        },
        {
          h: '4. Combien de temps sont-elles conservées',
          ul: [
            'Inscriptions aux événements et aux groupes : conservées le temps de préparer l\u2019activité et pendant les <strong>30 jours</strong> suivants, puis supprimées ou conservées uniquement avec votre accord.',
            'Messages du formulaire de contact : chaque message est évalué dans les <strong>7 jours</strong> suivant sa réception. Ceux qui n\u2019ont pas de valeur durable pour la communauté sont supprimés ; les autres sont conservés seulement tant qu\u2019ils restent utiles et peuvent être supprimés à tout moment à la demande de leur auteur.',
            'Données des membres : tant que la personne fait partie de la communauté ; supprimées lorsqu\u2019elle la quitte.',
            'Journaux techniques de l\u2019hébergeur : selon les durées habituelles de Vercel (courte durée).'
          ]
        },
        {
          h: '5. Vos droits',
          p: [
            'Vous pouvez demander, à tout moment, l\u2019accès à vos données, leur correction ou leur suppression, et retirer le consentement donné pour le formulaire de contact. Il suffit d\u2019écrire à <a href="mailto:temploarvoredavida@gmail.com">temploarvoredavida@gmail.com</a> ou d\u2019appeler l\u2019un des numéros indiqués. Nous répondrons dans un délai raisonnable.'
          ]
        },
        {
          h: '6. Sécurité',
          p: [
            'Le site utilise une connexion chiffrée (HTTPS). L\u2019accès à l\u2019espace réservé est protégé par mot de passe individuel et les données des membres ne sont pas visibles du public. Aucun système n\u2019est pourtant infaillible : n\u2019envoyez jamais de données sensibles par le formulaire de contact.'
          ]
        },
        {
          h: '7. Cookies',
          p: [
            'Ce site <strong>n\u2019utilise aucun cookie</strong> ni outil de mesure d\u2019audience. Il n\u2019y a donc aucun bandeau de consentement.'
          ]
        },
        {
          h: '8. Modifications',
          p: [
            'Cette politique peut être mise à jour. La date de la dernière modification figure toujours en haut de cette page.'
          ]
        },
        {
          h: '9. Remarque',
          p: [
            'Ce texte est une information technique et ne remplace pas un avis juridique. Pour toute question sur vos droits, consultez un professionnel.'
          ]
        }
      ],
      back: 'Retour au site'
    },
    kg: {
      title: 'Mambu ya kuvweka',
      subtitle: 'Mambu ya kele na beto na nzila ya mambu na nge kana ke talaka site yayi.',
      updated: 'Lukutikilu ya nsuka: 30 ya ngonda ya zole na zole ya mvula 2026',
      sections: [
        {
          h: '1. Bantu beto',
          p: [
            'Site yayi kele site ya kimfumu ya kimvuka <strong>Templo Árvore da Vida — 4ª Geração (T.A.V.)</strong>, kimvuka kia Kimbanguiste, na Calemba 2, pene na PEP — Kilamba Kiaxi, Luanda, Angola.',
            'Muntu ya ntete na kusunga mambu: kimvuka Templo Árvore da Vida (T.A.V.) — kimvuka kia Kimbanguiste, Calemba 2, pene na PEP, Kilamba Kiaxi, Luanda. Kusolusana: <a href="mailto:temploarvoredavida@gmail.com">temploarvoredavida@gmail.com</a> · 931 089 204 · 921 227 093 · 948 226 809 · 945 125 149.'
          ]
        },
        {
          h: '2. Mambu beto ke bakaka mpi na nki',
          ul: [
            '<strong>Fomu ya kusolusana</strong> — nkumbu, adrese ya email, nsangu mpi ndínga ya site. Nzila: kuvutula nsangu na nge. Ntinu: lumveka na nge, na ntangu ya kutinda fomu.',
            '<strong>Kusonama mu makita mpi bibundu</strong> — nkumbu, email, telefone mpi nsangu oyo kutumwa na ba fomu ya bakasa « Bisalu bia mvu » mpi « Bibundu ». Nzila: kubongisa kisalu mpi kosolusana na nge. Ntinu: lumveka na nge. Bakani kaka lenda mona.',
            '<strong>Kulomba (nkunga, lukutakanu, ndongisilu, kusadisa bantu)</strong> — nkumbu, email, telefone mpi nsangu oyo kutumwa na bakasa « Kulomba ». Nzila: kuvutula na dikele. Ntinu: lumveka na nge. Bakani kaka lenda mona mpi ke fwisamaka na nima ya kusala.',
            '<strong>Kizandu kia bakani (lutwadisu)</strong> — nkumbu, kibundu, email mpi telefone ya bantu ba kimvuka, mpi mikanda ya kati. Mambu yayi <strong>ke monanaka ve na bantu yonso</strong>: kaka bakani ya ke kota na nkumbu mpi mfindu lenda mona. Nzila: kutwadisa luzingu lua nzo ya Nzambi.',
            '<strong>Mikanda ya tekiniki</strong> — adrese IP, datu mpi ngonga, mutindu ya navigateur ke sonamaka na nzila ya muntu ke vweka site (Vercel) sambu na lutaninu mpi kisalu ya mbote ya site.',
            '<strong>Cookies ve</strong> ya kusolisa bantu to ya kutanga bantu. Lukutikilu ya ndínga ke bikamaka kaka na kima na nge (memoire ya lokal ya navigateur) mpi ke tindamaka ve na beto.'
          ]
        },
        {
          h: '3. Bantu ya mambu ke kabwanaka na bo',
          p: ['Mambu ke tekamaka ve mpi ke pesamaka ve sambu na kusolisa bantu. Ke salwaka kaka na bisalu ya kele na ntina sambu site ke sala mbote:'],
          ul: [
            '<strong>Formspree</strong> (Estados Unidos) — kubaka mpi kutinda nsangu ya fomu ya kusolusana.',
            '<strong>Google</strong> (Gmail mpi Google Fonts, Estados Unidos) — kubaka nsangu na kisika temploarvoredavida@gmail.com mpi kutwisa bilembo ya ke sonamaka na site.',
            '<strong>Supabase</strong> (Union Européenne, Irlande) — baza ya mambu ke vweka mambu ya kizandu kia bakani, na lutaninu ya nkumbu mpi mfindu.',
            '<strong>Vercel</strong> (Estados Unidos) — kuvweka site mpi mikanda ya tekiniki.'
          ],
          note: 'Bisalu yayi lenda vanda na nganda ya Angola: mambu na nge lenda nata mpi kusalwa na mikili ya nkaka, mingi na Estados Unidos.'
        },
        {
          h: '4. Ngonga ikwa beto ke vweka',
          ul: [
            'Nsangu ya fomu ya kusolusana: nsangu yonso ke talamaka na kati ya <strong>bazu 7</strong> na nima ya kukaba. Oyo kele ve na ntina ya mvula na mvula sambu na kimvuka ke fwisamaka; oyo ke bikala ke vwekamaka kaka na ntangu yo ke sadisaka mpi lenda fwisama na ntangu yonso kana muntu yina tindaka yo me lomba.',
            'Kusonama mu makita mpi bibundu: ke vwekamaka kaka na ntangu yina kisalu ke yidikilu, mpi <strong>bazu 30</strong> na nima; na nima ke fwisamaka to ke vwekamaka kaka na ndingisa na nge.',
            'Mambu ya bantu: na ntangu yina muntu kele na kimvuka; ke fwisamaka kana me basika.',
            'Mikanda ya tekiniki ya muntu ke vweka site: na kutadila ngonga ya Vercel (ntangu ya nkufi).'
          ]
        },
        {
          h: '5. Binatoni na nge',
          p: [
            'Lenda lomba na ntangu yonso kutala mambu na nge, kubongisa to kufwisa yo, mpi kubasisa lumveka ya fomu ya kusolusana. Sonika kaka na <a href="mailto:temploarvoredavida@gmail.com">temploarvoredavida@gmail.com</a> to benga na nimero mosi ya ke na zulu. Beto ta vutula na ntangu ya mbote.'
          ]
        },
        {
          h: '6. Lutaninu',
          p: [
            'Site ke salaka na nzila ya kufwa (HTTPS). Kuzwa kizandu kia bakani ke lutanamaka na mfindu ya mosi mosi mpi mambu ya bantu ke monanaka ve na bantu yonso. Kansi, ata sistemes mosi ke lungisaka ve ntete: kubika tindila mambu ya nsweka na fomu ya kusolusana.'
          ]
        },
        {
          h: '7. Cookies',
          p: [
            'Site yayi <strong>ke salaka ve na cookies</strong> mpi ke tangaka ve bantu. Yo yina kele ve na mboka ya kudinda.'
          ]
        },
        {
          h: '8. Mabongisilu',
          p: [
            'Mambu yayi lenda soamana. Datu ya kubongisa ya nsuka ke monanaka ntangu yonso na ntete ya ditata yayi.'
          ]
        },
        {
          h: '9. Ntendula',
          p: [
            'Mukanda yayi kele mambu ya tekiniki mpi ke nungaka ve lukumbu ya nkanda ya bantu ya mayele. Kana nge ke na badilu na mambu na nge, tala muntu ya mayele.'
          ]
        }
      ],
      back: 'Vutuka ku site'
    },
    ln: {
      title: 'Mibeko ya Nkukunu',
      subtitle: 'Oyo tosalaka na mikapo na yo tango ozali kotala site oyo.',
      updated: 'Mbongisami ya suka: 30 ya sanza ya libwa na mibale ya mobu 2026',
      sections: [
        {
          h: '1. Biso nde banani',
          p: [
            'Site oyo ezali site ya leta ya lingomba <strong>Templo Árvore da Vida — 4ª Geração (T.A.V.)</strong>, lingomba ya Kimbanguiste, na Calemba 2, pene na PEP — Kilamba Kiaxi, Luanda, Angola.',
            'Moto ya bokambi na mikapo: lingomba Templo Árvore da Vida (T.A.V.) — lingomba ya Kimbanguiste, Calemba 2, pene na PEP, Kilamba Kiaxi, Luanda. Kobenga biso: <a href="mailto:temploarvoredavida@gmail.com">temploarvoredavida@gmail.com</a> · 931 089 204 · 921 227 093 · 948 226 809 · 945 125 149.'
          ]
        },
        {
          h: '2. Mikapo tokoko mpe mpo na nini',
          ul: [
            '<strong>Formulaire ya kobenga biso</strong> — nkombo, adrese ya email, nsango mpe monoko oyo oponi na site. Ntina: kozongela yo eyano. Ndandanda: bolingi na yo, tango otindi formulaire.',
            '<strong>Kokomisa nkombo na makambo mpe bingómbá</strong> — nkombo, email, telefone mpe nsango oyo etindami na ba formulaire ya bakasa « Makambo ya tango » mpe « Bingómbá ». Ntina: kobongisa mosala mpe kobenga yo. Ndandaka: bolingi na yo. Bakambi kaka bakoki komona.',
            '<strong>Mabondeli (losambo, bokambi, lisalisi, kosalisa bato)</strong> — nkombo, email, telefone mpe nsango oyo etindami na lokasa « Mabondeli ». Ntina: kozongela na bokasi. Ndandaka: bolingi na yo. Bakambi kaka bakoki komona mpe elimwamaka na nsima ya kosalela.',
            '<strong>Esika ya bakambi (bokambi)</strong> — nkombo, mosala, email mpe telefone ya bato ya lingomba, elongo na mikanda ya kati. Mikapo oyo <strong>ezali polele te</strong>: kaka bakambi oyo bakoti na nkombo mpe motindo nde bakoki kotala. Ntina: bokambi ya bomoi ya ndako ya Nzambi.',
            '<strong>Mikanda ya teknik</strong> — adrese IP, datu elongo na ngonga, lolenge ya navigateur, ekomamaka na nzela ya moto oyo azali kozwa site (Vercel) mpo na bokengi mpe mosala malamu ya site.',
            '<strong>Cookies te</strong> ya kobakisa bato to ya kotanga bato. Boponi ya monoko ebombamaka kaka na esaleli na yo (memoire ya lokal ya navigateur) mpe etindamaka te epai na biso.'
          ]
        },
        {
          h: '3. Bato oyo mikapo ekabolami na bango',
          p: ['Mikapo etɛkɛmɛkɛ te mpe epesamaka te mpo na piblisite. Esalemaka kaka na bisaleli oyo esengeli mpo site esalaka malamu:'],
          ul: [
            '<strong>Formspree</strong> (Estados Unidos) — kozwa mpe kotinda nsango ya formulaire ya kobenga biso.',
            '<strong>Google</strong> (Gmail mpe Google Fonts, Estados Unidos) — kozwa nsango na boite temploarvoredavida@gmail.com mpe kozwa bilembo ya kokoma oyo esalelami na site.',
            '<strong>Supabase</strong> (Union Européenne, Irlande) — baz ya mikapo oyo ebombaka makambo ya esika ya bakambi, na bokengi ya nkombo mpe motindo.',
            '<strong>Vercel</strong> (Estados Unidos) — kobomba site mpe mikanda ya teknik.'
          ],
          note: 'Bisaleli oyo ekoki kozala libanda ya Angola: mikapo na yo ekoki komemamaka mpe kosalemaka na mikili mosusu, mingi na Estados Unidos.'
        },
        {
          h: '4. Boumeli boni tobombaka yango',
          ul: [
            'Nsango ya formulaire ya kobenga biso: nsango nyonso etalelamaka na boumeli ya <strong>mikolo 7</strong> nsima ya kozwama. Oyo ezali na ntina te ya libela mpo na lingomba ekolimwisama; oyo ekokomaka ebombamaka kaka tango ezali na ntina mpe ekoki kolimwisama tango nyonso soki moto oyo etindaki yo asengi.',
            'Kokomisa nkombo na makambo mpe bingómbá: ebatelami tango mosala ezali kobongisama mpe mikolo <strong>30</strong> na nsima; na nsima elimwamaka to ebatelami kaka na ndingisa na yo.',
            'Mikapo ya bato: tango moto azali na lingomba; ekolimwisama tango akobima.',
            'Mikanda ya teknik ya mobombi: na boumeli ya momesano ya Vercel (tanga mokuse).'
          ]
        },
        {
          h: '5. Makoki na yo',
          p: [
            'Okoki kosenga tango nyonso kotala mikapo na yo, kobongisa to kolimwisa yango, mpe kolongola bolingi oyo opesaki mpo na formulaire ya kobenga biso. Koma kaka na <a href="mailto:temploarvoredavida@gmail.com">temploarvoredavida@gmail.com</a> to benga nimero moko ya oyo ezali na likolo. Tokozongela yo na boumeli malamu.'
          ]
        },
        {
          h: '6. Bokengi',
          p: [
            'Site esalelaka nzela ya kufungama te (HTTPS). Kokota na esika ya bakambi ekengamaka na motindo ya moto moko moko mpe mikapo ya bato ezali polele te. Kasi, ata bisaleli nyonso ezali te malamu libela: kotinda mikapo ya nkuku na formulaire ya kobenga biso te.'
          ]
        },
        {
          h: '7. Cookies',
          p: [
            'Site oyo <strong>esalelaka cookies te</strong> mpe etangaka bato te. Yango wana ezali na bandeau ya bolingi te.'
          ]
        },
        {
          h: '8. Mbongisami',
          p: [
            'Mibeko oyo ekoki kobongisama. Datumu ya mbongisami ya suka ezalaka ntango nyonso na likolo ya lokasa oyo.'
          ]
        },
        {
          h: '9. Eleke',
          p: [
            'Mokanda oyo ezali nyongso ya teknik mpe ezali te esika ya toli ya mobeko. Soki ozali na mituna na makoki na yo, tala moto ya mayele.'
          ]
        }
      ],
      back: 'Zonga na site'
    }
  };

  function pickLang() {
    try {
      var params = new URLSearchParams((typeof window !== 'undefined' && window.location && window.location.search) || '');
      var q = params.get('lang');
      if (q && CONTENT[q]) return q;
      var saved = localStorage.getItem('preferredLanguage');
      if (saved && CONTENT[saved]) return saved;
    } catch (e) { /* ignore */ }
    return 'pt';
  }

  function legalOverride(lang, key, fallback) {
    var ov = (typeof window !== 'undefined' && window.SITE_TEXT_OVERRIDES) || {};
    var map = ov[lang] || {};
    if (map['legal.' + key] === undefined) {
      map = ov.pt || {};
      if (map['legal.' + key] === undefined) return fallback;
    }
    try { return JSON.parse(map['legal.' + key]); } catch (e) { return map['legal.' + key]; }
  }

  function render(lang) {
    var data = CONTENT[lang] || CONTENT.pt;
    data = Object.assign({}, data, {
      title: legalOverride(lang, 'title', data.title),
      subtitle: legalOverride(lang, 'subtitle', data.subtitle),
      updated: legalOverride(lang, 'updated', data.updated),
      back: legalOverride(lang, 'back', data.back)
    });
    if (Array.isArray(data.sections)) {
      data = Object.assign({}, data, {
        sections: data.sections.map(function (sec, i) {
          var secOv = legalOverride(lang, 'sections.' + i + '.h', sec.h);
          var pOv = legalOverride(lang, 'sections.' + i + '.p', sec.p);
          var ulOv = legalOverride(lang, 'sections.' + i + '.ul', sec.ul);
          var noteOv = legalOverride(lang, 'sections.' + i + '.note', sec.note);
          return { h: secOv, p: Array.isArray(pOv) ? pOv : sec.p, ul: Array.isArray(ulOv) ? ulOv : sec.ul, note: noteOv };
        })
      });
    }
    var provisional = (lang === 'kg' || lang === 'ln');
    document.documentElement.lang = lang;
    document.title = data.title + ' — Templo Árvore da Vida';
    var h1 = document.getElementById('legal-title');
    if (h1) h1.textContent = data.title;
    var sub = document.getElementById('legal-subtitle');
    if (sub) sub.textContent = data.subtitle;
    var upd = document.getElementById('legal-updated');
    if (upd) {
      upd.textContent = data.updated + (provisional
        ? (lang === 'kg' ? ' — Traduction provisoire, à valider par la communauté.' : ' — Traduction provisoire, à valider par la communauté.')
        : '');
    }
    var back = document.getElementById('legal-back');
    if (back) back.textContent = data.back;
    var mount = document.getElementById('legal-content');
    if (mount) {
      mount.innerHTML = data.sections.map(function (sec) {
        var body = '';
        if (sec.p) body += sec.p.map(function (p) { return '<p>' + p + '</p>'; }).join('');
        if (sec.ul) body += '<ul>' + sec.ul.map(function (li) { return '<li>' + li + '</li>'; }).join('') + '</ul>';
        if (sec.note) body += '<p class="legal-note">' + sec.note + '</p>';
        return '<section class="legal-section"><h2>' + sec.h + '</h2>' + body + '</section>';
      }).join('');
    }
    document.querySelectorAll('[data-legal-lang]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-legal-lang') === lang);
      btn.setAttribute('aria-pressed', btn.getAttribute('data-legal-lang') === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('preferredLanguage', lang); } catch (e) { /* ignore */ }
  }

  if (typeof window !== 'undefined') {
    window.LEGAL_REFRESH = function () {
      if (typeof document === 'undefined') return;
      var lang = pickLang();
      if (document.getElementById('legal-content')) render(lang);
    };
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('DOMContentLoaded', function () {
      var lang = pickLang();
      render(lang);
      document.querySelectorAll('[data-legal-lang]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          render(btn.getAttribute('data-legal-lang'));
        });
      });
    });
  }
})();
