export const contato = {
  email: 'gabriel.o.bonifacio@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gabriel-bonif%C3%A1cio-oliveira-403298138/',
  github: 'https://github.com/kamibiel',
  instagram: 'https://www.instagram.com/kamibieloficial/',
  x: 'https://x.com/gabs_boliveira',
  discord: '.kamibiel',
}

export const classes = [
  { nome: 'Sistemas web', texto: 'Gestão de estoque e vendas, cadastros, painéis administrativos e áreas do cliente.' },
  { nome: 'APIs e back-end', texto: 'APIs REST em C# .NET ou PHP/Laravel, autenticação JWT e integrações entre sistemas.' },
  { nome: 'Apps mobile e desktop', texto: 'Apps em Flutter e Expo para iOS, Android e Windows, e PWAs ligados à sua API.' },
  { nome: 'IA e automação', texto: 'Assistentes de IA dentro do seu sistema, agentes e automação de processos repetitivos.' },
  { nome: 'Sites e portfólios', texto: 'Sites institucionais, portfólios e landing pages rápidas e responsivas.' },
  { nome: 'Migração de legado', texto: 'Bancos Firebird antigos para MySQL/MariaDB e modernização de sistemas desktop.' },
  { nome: 'Infra e hospedagem', texto: 'VPS, deploy automático, domínios e DNS, backups diários fora do servidor.' },
]

export const fases = [
  { nome: 'Lobby', texto: 'Entendo o problema antes de escrever qualquer linha de código.' },
  { nome: 'Build', texto: 'Entrego em etapas, e você acompanha cada uma.' },
  { nome: 'Boss fight', texto: 'Testes antes de ir pro ar. Bug não passa de fase.' },
  { nome: 'Deploy', texto: 'No ar com deploy automatizado, e o suporte continua depois.' },
]

export const quests = [
  {
    grupo: 'Na Total Control Technology',
    itens: [
      {
        nome: 'Total On',
        destaque: '~1000 clientes',
        largo: true,
        texto:
          'Plataforma SaaS multi-empresa de gestão (ERP + PDV) para controlar estoque e vendas. Desenvolvo e mantenho a plataforma e vários dos seus módulos:',
        modulos: [
          'PDV e NFC-e na web, com parâmetros de caixa e impressão',
          'NFC-e Desktop e Food Desktop em Flutter: clientes offline que substituem o sistema antigo em Delphi',
          'Food: mapa de mesas, controle de entregas, loja de delivery, cardápio digital e modo touch',
          'Catálogo online com pedidos e promoções',
          'Pagamentos com cartão e Pix pela Rede Itaú',
          'Blog e site institucional da Total Control',
        ],
        stack: ['Laravel', 'Vue', 'Flutter', 'MySQL', 'Docker'],
      },
    ],
  },
  {
    grupo: 'Para clientes',
    itens: [
      {
        nome: 'VetArena',
        texto:
          'Sistema web sob medida, em produção. Ambientes separados de desenvolvimento e produção, e cada atualização vai pro ar com deploy automático na VPS.',
        stack: ['JavaScript', 'VPS', 'CI/CD'],
        link: 'https://vetarena.com.br',
      },
      {
        nome: 'Photo e Luz',
        texto: 'Site portfólio desenvolvido para um cliente.',
        stack: ['JavaScript'],
        link: 'https://photoeluz.com.br',
      },
    ],
  },
  {
    grupo: 'Projetos próprios',
    itens: [
      {
        nome: 'Solutions Track',
        texto:
          'Plataforma para registrar erros de sistemas e as soluções de cada um: busca avançada, níveis de acesso, feedback das soluções e relatórios dos problemas mais recorrentes.',
        stack: ['ASP.NET Core', 'EF Core', 'MySQL'],
        link: 'https://github.com/kamibiel/SolutionTrack',
      },
    ],
  },
]

export const emAndamento = [
  {
    nome: 'Drakkar',
    tag: 'IA',
    texto:
      'Orquestrador multi-agente de IA: um painel (web, iPhone e desktop) que coloca vários agentes trabalhando em paralelo. Cada tarefa roda isolada na própria branch, com logs ao vivo, e no fim você revisa o diff e aprova ou descarta.',
    stack: ['.NET 8', 'SignalR', 'Expo'],
  },
  {
    nome: 'Trocado',
    texto: 'App de controle de gastos, com API própria e ambiente todo em Docker.',
    stack: ['React', 'Tailwind', '.NET 8', 'MySQL'],
  },
  {
    nome: 'DexDeck',
    texto:
      'Une as cartas de Pokémon TCG a uma Pokédex: você registra suas cartas no Pokémon correspondente e monta suas coleções.',
    stack: ['React', '.NET', 'MySQL', 'Docker'],
    link: 'https://www.instagram.com/dexdeck.app/',
    linkTexto: '@dexdeck.app',
  },
]

export const itens = [
  {
    nome: 'BlackSync',
    texto: 'Migra dados de bancos Firebird (1.5/2.1) para MySQL, com diagnóstico de estrutura, geração de scripts e logs.',
    stack: ['C#', '.NET 8', 'Avalonia'],
    link: 'https://github.com/kamibiel/blacksync-v2',
  },
  {
    nome: 'MariaDB Backup',
    texto: 'Backup automático de MariaDB com rotação de cópias e envio para a nuvem via rclone.',
    stack: ['Bash', 'cron'],
    link: 'https://github.com/kamibiel/mariadb-backup-automacao',
  },
]

const nexus = (id) => `https://www.nexusmods.com/grounded2/mods/${id}`
const gh = (repo) => `https://github.com/kamibiel/${repo}`

export const mods = [
  { nome: 'KamiHub', texto: 'Um menu no jogo (F6) que junta as opções de todos os mods Kami, com efeito na hora.', github: gh('kami-hub'), nexus: nexus(297) },
  { nome: 'KamiBuild', texto: 'Constrói com material de baús distantes; F9 completa os projetos inacabados ao redor.', github: gh('kami-build'), nexus: nexus(294) },
  { nome: 'KamiGather', texto: 'O que você coleta vai direto pra mochila, com multiplicador opcional; F7 recolhe o que está no chão.', github: gh('kami-gather'), nexus: nexus(295) },
  { nome: 'KamiStorage', texto: 'Pilhas de até 9999 itens, baús e paletes maiores, troncos e tábuas na mochila.', github: gh('kami-storage'), nexus: nexus(298) },
  { nome: 'KamiPlayerTweaks', texto: 'Ajusta stamina, velocidade, tempo caído, espaços de mutação e chance de carta dourada.', github: gh('kami-player-tweaks'), nexus: nexus(296) },
  { nome: 'Handy Gnat Anywhere', texto: 'Libera o modo construção em todas as dificuldades.', github: gh('handy-gnat-anywhere') },
  { nome: 'Perfect Block Assist', texto: 'Barra de timing para acertar o Perfect Block.', github: gh('perfect-block-assist') },
  { nome: 'AutoStation', tag: 'beta', texto: 'Mantém as estações de produção rodando com itens dos baús próximos.', github: gh('autostation') },
]

export const inventario = [
  { grupo: 'Back-end', itens: ['C#', '.NET', 'PHP', 'Laravel', 'Node.js'] },
  { grupo: 'Front-end e mobile', itens: ['React', 'Vue', 'TypeScript', 'Tailwind', 'Flutter', 'Expo'] },
  { grupo: 'Bancos de dados', itens: ['MySQL', 'MariaDB', 'Firebird', 'SQLite'] },
  { grupo: 'Infra e DevOps', itens: ['Linux', 'Docker', 'GitHub Actions', 'Nginx', 'Cloudflare', 'Git'] },
]
