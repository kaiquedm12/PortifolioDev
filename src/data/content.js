// Todo o texto do site, em PT e EN. Edite aqui para atualizar o conteúdo.

export const profile = {
  name: 'Kaique Demetrio',
  email: 'kaiquedemetrio2017123@gmail.com',
  cv: '/Kaique_Demetrio_CV.pdf',
  photo: '/kaiquehoje.jpeg',
  socials: [
    { name: 'GitHub', url: 'https://github.com/kaiquedm12' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kaique-demetrio-50a239267/' },
    { name: 'Instagram', url: 'https://www.instagram.com/kaique.demetrio/' },
  ],
}

const gh = (repo) => `https://github.com/kaiquedm12/${repo}`

export const sections = [
  { id: 'home' },
  { id: 'about' },
  { id: 'featured' },
  { id: 'projects' },
  { id: 'stack' },
  { id: 'languages' },
  { id: 'contact' },
]

export const marqueeTech = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'Java', 'Spring Boot',
  'C#', 'ASP.NET', 'Python', 'FastAPI', 'PostgreSQL', 'Prisma', 'Docker',
  'React Native', 'Expo', 'Kotlin', 'Redis', 'Socket.IO', 'ESP32',
]

const projectsBase = [
  {
    repo: 'DeepShield-AI',
    title: 'DeepShield AI',
    tech: ['Next.js 15', 'FastAPI', 'Celery', 'PyTorch', 'OpenCV', 'Whisper'],
  },
  {
    repo: 'ecommerce-microservices',
    title: 'E-commerce Microservices',
    tech: ['Java 17', 'Spring Boot 3', 'Spring Cloud Gateway', 'Docker'],
  },
  {
    repo: 'Laser-Harp-Web-System',
    title: 'Laser Harp Web System',
    tech: ['NestJS', 'Next.js', 'Socket.IO', 'Prisma', 'PostgreSQL', 'ESP32'],
  },
  {
    repo: 'OmniSync',
    title: 'OmniSync',
    tech: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'JWT', 'GitHub Actions'],
  },
  {
    repo: 'suport-metrics',
    title: 'Support Metrics',
    tech: ['Node.js', 'Next.js', 'React', 'TypeScript'],
  },
  {
    repo: 'BugReporterExtension',
    title: 'Bug Reporter Pro',
    tech: ['JavaScript', 'Chrome DevTools API', 'Manifest V3'],
  },
  {
    repo: 'NeoBankAPI',
    title: 'NeoBank Core API',
    tech: ['Java', 'Spring Boot', 'JPA', 'Testes automatizados'],
  },
  {
    repo: 'Habito_mobile',
    title: 'Habito Mobile',
    tech: ['React Native', 'Expo', 'TypeScript'],
  },
]

const projectsText = {
  pt: [
    { tag: 'SaaS · IA', desc: 'Plataforma SaaS para detecção de deepfakes e análise forense de vídeo, áudio e imagem, com processamento em workers assíncronos.' },
    { tag: 'Microsserviços', desc: 'E-commerce em arquitetura de microsserviços com API Gateway, roteamento com balanceamento e serviços independentes.' },
    { tag: 'IoT', desc: 'Sistema fullstack que conversa com um ESP32 via WebSocket: eventos em tempo real, troca remota de instrumentos e histórico.' },
    { tag: 'Automação', desc: 'Central de automações empresariais: solicitações, tickets, agendamentos e notificações, com CI de lint e testes.' },
    { tag: 'B2B', desc: 'Gestão de suporte para empresas SaaS: clientes, tickets com prioridade e fluxo de status, e dashboard de métricas.' },
    { tag: 'DevTools', desc: 'Extensão do Chrome DevTools para monitorar APIs, detectar erros e analisar performance em tempo real.' },
    { tag: 'Fintech', desc: 'Núcleo de um banco digital: contas, depósitos, saques e transferências com controle transacional e arquitetura em camadas.' },
    { tag: 'Mobile', desc: 'App de hábitos com gamificação: níveis, conquistas e acompanhamento de produtividade.' },
  ],
  en: [
    { tag: 'SaaS · AI', desc: 'SaaS platform for deepfake detection and forensic analysis of video, audio and images, processed by async workers.' },
    { tag: 'Microservices', desc: 'E-commerce built on microservices with an API Gateway, load-balanced routing and independent services.' },
    { tag: 'IoT', desc: 'Fullstack system talking to an ESP32 over WebSocket: real-time events, remote instrument switching and history.' },
    { tag: 'Automation', desc: 'Business automation hub: requests, tickets, scheduling and notifications, with lint and test CI.' },
    { tag: 'B2B', desc: 'Support management for SaaS companies: customers, prioritized tickets with status flow, and a metrics dashboard.' },
    { tag: 'DevTools', desc: 'Chrome DevTools extension to monitor APIs, catch errors and analyze performance in real time.' },
    { tag: 'Fintech', desc: 'Core of a digital bank: accounts, deposits, withdrawals and transfers with transactional control and layered architecture.' },
    { tag: 'Mobile', desc: 'Gamified habit app: levels, achievements and productivity tracking.' },
  ],
}

const buildProjects = (lang) =>
  projectsBase.map((p, i) => ({ ...p, url: gh(p.repo), ...projectsText[lang][i] }))

const stackBase = [
  ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'shadcn/ui', 'Zustand'],
  ['Node.js', 'NestJS', 'Express', 'Spring Boot', 'ASP.NET Core', 'FastAPI', 'REST · JWT'],
  ['React Native', 'Expo', 'Kotlin', 'Jetpack Compose'],
  ['PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'Prisma', 'SQLAlchemy'],
  ['PyTorch', 'OpenCV', 'Whisper', 'Jupyter', 'Data Science'],
  ['Docker', 'GitHub Actions', 'Celery', 'RabbitMQ / Kafka', 'Socket.IO', 'ESP32 · ESP8266'],
]

const stackText = {
  pt: [
    ['Front-end', 'Interfaces rápidas, tipadas e com cuidado no detalhe.'],
    ['Back-end', 'APIs, autenticação, filas e regras de negócio.'],
    ['Mobile', 'Apps nativos e multiplataforma.'],
    ['Banco de dados', 'Modelagem relacional, ORMs e cache.'],
    ['IA & Dados', 'Visão computacional, áudio e análise.'],
    ['Infra & IoT', 'Containers, CI, mensageria e hardware.'],
  ],
  en: [
    ['Front-end', 'Fast, typed interfaces with attention to detail.'],
    ['Back-end', 'APIs, authentication, queues and business rules.'],
    ['Mobile', 'Native and cross-platform apps.'],
    ['Databases', 'Relational modeling, ORMs and caching.'],
    ['AI & Data', 'Computer vision, audio and analysis.'],
    ['Infra & IoT', 'Containers, CI, messaging and hardware.'],
  ],
}

const buildStack = (lang) =>
  stackBase.map((items, i) => ({ title: stackText[lang][i][0], tagline: stackText[lang][i][1], items }))

const languagesBase = [
  {
    name: 'TypeScript',
    file: 'device.gateway.ts',
    code: `@WebSocketGateway()
export class DeviceGateway {
  @SubscribeMessage('note')
  handleNote(@MessageBody() note: NoteDto) {
    this.logs.save(note)
    this.server.emit('note:played', note)
  }
}`,
  },
  {
    name: 'Java',
    file: 'TransferWorker.java',
    code: `@RabbitListener(queues = "transfers")
@Transactional
public void process(TransferEvent e) {
  var accounts = repo.lockInOrder(e.from(), e.to());
  if (accounts.from().hasBalance(e.amount())) {
    accounts.debitAndCredit(e.amount());
  }
}`,
  },
  {
    name: 'Python',
    file: 'analyze.py',
    code: `@router.post("/analyses", status_code=202)
async def create_analysis(file: UploadFile):
    media = await storage.save(file)
    task = analyze_media.delay(media.id)
    return {"id": media.id, "task": task.id}`,
  },
  {
    name: 'C#',
    file: 'WorkoutsController.cs',
    code: `[HttpPost]
public async Task<IActionResult> Create(WorkoutDto dto)
{
    var workout = await _service.CreateAsync(dto);
    return CreatedAtAction(nameof(Get),
        new { id = workout.Id }, workout);
}`,
  },
  {
    name: 'C++',
    file: 'sensors.ino',
    code: `void loop() {
  float temp = dht.readTemperature();
  int light  = analogRead(LDR_PIN);
  ThingSpeak.setField(1, temp);
  ThingSpeak.setField(2, light);
  ThingSpeak.writeFields(CHANNEL, API_KEY);
  delay(20000);
}`,
  },
  {
    name: 'Kotlin',
    file: 'TodoScreen.kt',
    code: `@Composable
fun TodoList(items: List<Todo>, onToggle: (Todo) -> Unit) {
    LazyColumn {
        items(items) { todo ->
            TodoRow(todo, onClick = { onToggle(todo) })
        }
    }
}`,
  },
]

const languagesText = {
  pt: [
    'Front-end com React/Next.js e back-end com NestJS e Node.',
    'APIs com Spring Boot, microsserviços e sistemas de pagamento.',
    'APIs com FastAPI, workers e projetos de IA e dados.',
    'APIs com ASP.NET Core e aplicações .NET.',
    'Firmware para ESP32/ESP8266 e projetos de IoT.',
    'Apps Android nativos com Jetpack Compose.',
  ],
  en: [
    'Front-end with React/Next.js and back-end with NestJS and Node.',
    'Spring Boot APIs, microservices and payment systems.',
    'FastAPI services, workers and AI/data projects.',
    'ASP.NET Core APIs and .NET applications.',
    'Firmware for ESP32/ESP8266 and IoT projects.',
    'Native Android apps with Jetpack Compose.',
  ],
}

const buildLanguages = (lang) =>
  languagesBase.map((l, i) => ({ ...l, where: languagesText[lang][i] }))

export const content = {
  pt: {
    nav: {
      about: 'Sobre',
      projects: 'Projetos',
      stack: 'Stack',
      languages: 'Linguagens',
      contact: 'Contato',
      sectionNames: ['Início', 'Sobre', 'Destaque', 'Projetos', 'Stack', 'Linguagens', 'Contato'],
      themeLight: 'Mudar para tema claro',
      themeDark: 'Mudar para tema escuro',
      lang: 'Switch to English',
      menu: 'Abrir menu',
    },
    hero: {
      available: 'Disponível para novos desafios',
      role: 'Desenvolvedor Full Stack',
      roleTail: 'web, mobile, IoT & IA',
      pitch: 'Construo produtos de ponta a ponta: de APIs, filas e bancos de dados a interfaces que as pessoas gostam de usar.',
      today: 'Hoje',
      company: 'Desenvolvedor na Controlle',
      study: 'Engenharia de Computação · Unisatc',
      location: 'Criciúma, SC',
      cv: 'Baixar CV',
      scroll: 'Role para explorar',
    },
    about: {
      label: 'Sobre mim',
      title: ['Transformo ideias em ', 'software que funciona', '.'],
      body: [
        'Sou o Kaique, desenvolvedor full stack em Criciúma (SC) e estudante de Engenharia de Computação na Unisatc. Hoje trabalho na Controlle, construindo software de gestão financeira.',
        'Gosto de entender o problema inteiro: modelar o banco, desenhar a API, cuidar da fila que processa em segundo plano e entregar uma interface clara no final. Fora do trabalho, exploro IA, IoT com ESP32 e arquitetura distribuída.',
      ],
      services: [
        ['Aplicações web', 'SPAs e sites com React e Next.js, rápidos e acessíveis.'],
        ['APIs & sistemas', 'Back-ends com Node, Java, C# ou Python, autenticação e filas.'],
        ['Apps mobile', 'React Native com Expo e Android nativo em Kotlin.'],
        ['IoT & IA', 'Integração de hardware em tempo real e pipelines de IA.'],
      ],
      stats: [
        [50, '+', 'repositórios públicos no GitHub'],
        [20, '+', 'tecnologias no dia a dia'],
        [6, '', 'linguagens de programação'],
      ],
    },
    featured: {
      label: 'Projeto em destaque',
      title: ['Pagamentos ', 'assíncronos', ' sem perder um centavo.'],
      desc: 'O PixFlow simula transferências instantâneas inspiradas no PIX. A API responde na hora com 202 Accepted e um worker processa a transferência em segundo plano, com lock nas contas, validação de saldo e débito/crédito atômicos.',
      points: [
        'Processamento assíncrono via fila (RabbitMQ / Kafka)',
        'Idempotência: reenvios nunca duplicam uma transferência',
        'Lock pessimista em ordem fixa para evitar deadlock',
        'Dead Letter Queue para falhas transitórias',
      ],
      tech: ['Spring Boot', 'PostgreSQL', 'RabbitMQ / Kafka', 'JWT'],
      cta: 'Ver código no GitHub',
      mock: {
        path: 'pixflow / transferências',
        cols: ['Pendente', 'Processando', 'Concluída'],
        note: 'Interface ilustrativa',
      },
    },
    projects: {
      label: 'Projetos',
      title: ['Coisas que eu ', 'construí', '.'],
      sub: 'Uma seleção do meu GitHub, do back-end distribuído ao hardware.',
      all: 'Ver todos no GitHub',
    },
    stack: {
      label: 'Conhecimentos',
      title: ['O que eu ', 'uso', ' para construir.'],
    },
    languages: {
      label: 'Linguagens',
      title: ['Falo a língua ', 'do problema', '.'],
      where: 'Onde eu uso',
      note: 'Exemplo ilustrativo',
    },
    contact: {
      label: 'Fale comigo',
      title: ['Tem um projeto em mente? ', 'Vamos conversar', '.'],
      sub: 'Aberto a vagas, freelas e colaborações. Respondo rápido.',
      copy: 'Copiar e-mail',
      copied: 'Copiado!',
      send: 'Enviar e-mail',
    },
    footer: {
      tagline: 'Feito com café, código e Next.js.',
      top: 'Voltar ao topo',
    },
    projectsList: buildProjects('pt'),
    stackList: buildStack('pt'),
    languagesList: buildLanguages('pt'),
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      stack: 'Stack',
      languages: 'Languages',
      contact: 'Contact',
      sectionNames: ['Home', 'About', 'Featured', 'Projects', 'Stack', 'Languages', 'Contact'],
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
      lang: 'Mudar para Português',
      menu: 'Open menu',
    },
    hero: {
      available: 'Open to new challenges',
      role: 'Full Stack Developer',
      roleTail: 'web, mobile, IoT & AI',
      pitch: 'I build products end to end: from APIs, queues and databases to interfaces people enjoy using.',
      today: 'Now',
      company: 'Developer at Controlle',
      study: 'Computer Engineering · Unisatc',
      location: 'Criciúma, Brazil',
      cv: 'Download CV',
      scroll: 'Scroll to explore',
    },
    about: {
      label: 'About me',
      title: ['I turn ideas into ', 'software that works', '.'],
      body: [
        "I'm Kaique, a full stack developer from Criciúma, Brazil, and a Computer Engineering student at Unisatc. I currently work at Controlle, building financial management software.",
        'I like to understand the whole problem: model the database, design the API, take care of the background queue and ship a clear interface at the end. Outside work I explore AI, IoT with ESP32 and distributed architecture.',
      ],
      services: [
        ['Web apps', 'SPAs and sites with React and Next.js, fast and accessible.'],
        ['APIs & systems', 'Back-ends in Node, Java, C# or Python, auth and queues.'],
        ['Mobile apps', 'React Native with Expo and native Android in Kotlin.'],
        ['IoT & AI', 'Real-time hardware integration and AI pipelines.'],
      ],
      stats: [
        [50, '+', 'public repositories on GitHub'],
        [20, '+', 'technologies in daily use'],
        [6, '', 'programming languages'],
      ],
    },
    featured: {
      label: 'Featured project',
      title: ['Async payments ', 'without losing', ' a cent.'],
      desc: 'PixFlow simulates instant transfers inspired by Brazil’s PIX. The API answers right away with 202 Accepted and a worker processes the transfer in the background, locking accounts, validating balance and debiting/crediting atomically.',
      points: [
        'Asynchronous processing through a queue (RabbitMQ / Kafka)',
        'Idempotency: retries never duplicate a transfer',
        'Pessimistic locking in a fixed order to avoid deadlocks',
        'Dead Letter Queue for transient failures',
      ],
      tech: ['Spring Boot', 'PostgreSQL', 'RabbitMQ / Kafka', 'JWT'],
      cta: 'View code on GitHub',
      mock: {
        path: 'pixflow / transfers',
        cols: ['Pending', 'Processing', 'Completed'],
        note: 'Illustrative interface',
      },
    },
    projects: {
      label: 'Projects',
      title: ['Things I ', 'built', '.'],
      sub: 'A selection from my GitHub, from distributed back-ends to hardware.',
      all: 'See all on GitHub',
    },
    stack: {
      label: 'Skills',
      title: ['What I ', 'use', ' to build.'],
    },
    languages: {
      label: 'Languages',
      title: ['I speak the ', "problem's", ' language.'],
      where: 'Where I use it',
      note: 'Illustrative example',
    },
    contact: {
      label: 'Get in touch',
      title: ['Got a project in mind? ', "Let's talk", '.'],
      sub: 'Open to jobs, freelance work and collaborations. I reply fast.',
      copy: 'Copy email',
      copied: 'Copied!',
      send: 'Send email',
    },
    footer: {
      tagline: 'Made with coffee, code and Next.js.',
      top: 'Back to top',
    },
    projectsList: buildProjects('en'),
    stackList: buildStack('en'),
    languagesList: buildLanguages('en'),
  },
}
