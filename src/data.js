export const BUSINESS = {
  slug: 'trem-food-almada',
  name: 'Trem Food',
  shortName: 'Trem Food',
  tagline: 'Hambúrgueres artesanais brasileiros, tábuas generosas, porções, picanha, espetinhos, caldos, açaí e sobremesas em Almada — peça pelo WhatsApp sem comissões.',
  city: 'Almada',
  neighborhood: 'Almada · Sabor Brasileiro em Portugal',
  address: 'Av. António José Gomes 6 · 2805-085 Almada',
  hoursText: 'Seg 06h30–18h · Ter–Sex 06h30–01h · Sáb 10h–01h · Dom 18h–01h',
  openHours: { start: 10, end: 24 },
  openLabel: 'Aberto agora',
  closedLabel: 'Consulte horário',
  rating: '4,7',
  ratingLabel: '4,7 no Google · Almada',
  whatsapp: '351964994787',
  whatsappDisplay: '+351 964 994 787',
  mapsUrl:
    'https://www.google.com/maps/place/Trem+Food/data=!4m7!3m6!1s0xd1935004fe0e25b:0x65b118e29cb28f86!8m2!3d38.6731048!4d-9.1551394!16s%2Fg%2F11ld5h98d1!19sChIJW-LgTwA1GQ0Rho-ynOIYsWU?authuser=0&hl=pt-PT',
  heroImage: '/images/hero-tremfood.webp',
  logoImage: '/images/logo.webp',
  searchPlaceholder: 'Pesquisar hambúrguer, tábua, picanha, açaí, salgados...',
  emptySearchHint: 'Experimente procurar por Trem Picanha, Costela, Tábua, Torre de Batata, Açaí ou Pudim.',
  primaryCta: { label: 'Hambúrgueres', categoryId: 'burgers', i18n: { en: 'Burgers', es: 'Hamburguesas' } },
  secondaryCta: { label: 'Porções & Tábuas', categoryId: 'porcoes', i18n: { en: 'Platters & Sides', es: 'Raciones y Tablas' } },
  orderTypes: [
    { id: 'retirada', label: 'Take-away (Recolha)', i18n: { en: 'Take-away (Pickup)', es: 'Recogida en tienda' } },
    { id: 'delivery', label: 'Entrega ao domicílio', i18n: { en: 'Home Delivery', es: 'Entrega a domicilio' } },
    { id: 'mesa', label: 'Mesa na loja', i18n: { en: 'Dine-in Table', es: 'Mesa en local' } },
  ],
  payments: ['MB Way', 'Multibanco', 'Dinheiro'],
  paymentSummary: 'MB Way · Multibanco · Dinheiro',
  deliveryFeeNote: 'Confirme a taxa e tempo estimado de entrega no WhatsApp consoante a sua zona em Almada.',
  highlights: [
    'Qualquer hambúrguer pode virar Menu (+2,00 € com batata + bebida)',
    'Tábuas, porções generosas, pratos executivos, espetinhos e caldos',
    'Encomenda direta no WhatsApp — zero comissões de apps',
  ],
  tutorialTitle: 'Como funciona a ementa da Trem Food',
  tutorialSteps: [
    {
      iconName: 'Utensils',
      title: '1. Escolha hambúrgueres, porções ou sobremesas',
      text: 'Navegue pelas categorias com fotos reais da casa, transforme o hambúrguer em Menu (+2,00 €) e adicione extras.',
    },
    {
      iconName: 'ShoppingBag',
      title: '2. Selecione Take-away, Entrega ou Mesa',
      text: 'Escolha como prefere receber e o método de pagamento (MB Way, Multibanco ou Dinheiro).',
    },
    {
      iconName: 'MessageCircle',
      title: '3. Pedido pronto no WhatsApp da Trem Food',
      text: 'O pedido chega estruturado diretamente no WhatsApp oficial, agilizando o atendimento e sem comissões.',
    },
  ],
}

const BURGER_MENU_OPTION = {
  id: 'combo-menu',
  label: 'Transformar em Menu?',
  type: 'single',
  required: true,
  default: 0,
  choices: [
    { label: 'Só o Hambúrguer', price: 0 },
    { label: 'Menu (+ Batata Frita + Bebida)', price: 2.0 },
  ],
}

const BURGER_EXTRAS_OPTION = {
  id: 'acrescimos',
  label: 'Acréscimos',
  type: 'multi',
  max: 5,
  choices: [
    { label: 'Maionese Temperada', price: 1.0 },
    { label: 'Cebola', price: 1.5 },
    { label: 'Fiambre', price: 1.5 },
    { label: 'Mussarela', price: 1.5 },
    { label: 'Bacon', price: 2.0 },
    { label: 'Cheddar', price: 2.0 },
    { label: 'Ovo', price: 2.0 },
    { label: 'Hambúrguer de Vaca', price: 2.0 },
    { label: 'Frango Desfiado', price: 2.0 },
    { label: 'Abacaxi', price: 2.0 },
    { label: 'Picanha', price: 3.9 },
  ],
}

export const CATEGORIES = [
  { id: 'burgers', name: 'Hambúrgueres & Hot Dogs', i18n: { en: 'Burgers & Hot Dogs', es: 'Hamburguesas y Hot Dogs' } },
  { id: 'porcoes', name: 'Porções & Tábuas', i18n: { en: 'Platters & Sharing', es: 'Raciones y Tablas' } },
  { id: 'pratos', name: 'Pratos, Massas & Espetinhos', i18n: { en: 'Mains, Pasta & Skewers', es: 'Platos, Pastas y Brochetas' } },
  { id: 'sobremesas', name: 'Açaí & Sobremesas', i18n: { en: 'Açaí & Desserts', es: 'Açaí y Postres' } },
  { id: 'bebidas', name: 'Bebidas', i18n: { en: 'Drinks', es: 'Bebidas' } },
]

export const CROSS_SELL_DRINK_IDS = ['refri-lata', 'cerveja-media', 'compal', 'agua']
export const FEATURED_IDS = ['menu-trem-tudo', 'trem-picanha', 'tabua-trem-food', 'torre-batata']

const eurFormatter = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })

export function formatBRL(value) {
  return eurFormatter.format(Number(value) || 0).replace(/\u00a0/g, ' ')
}

export function isOpenNow() {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Lisbon',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date())
    const h = Number(parts.find((p) => p.type === 'hour')?.value || 0)
    return h >= 10 || h < 1
  } catch {
    return true
  }
}

export const ITEMS = [
  // HAMBÚRGUERES & HOT DOGS
  {
    id: 'menu-trem-tudo',
    category: 'burgers',
    featured: true,
    tag: 'Mais Pedido',
    name: 'Combo Menu Trem Tudo Especial',
    desc: 'Hambúrguer 120g, 2 fatias de queijo, 2 fatias de fiambre, bacon em cubos, ovo, salada, milho, batata palha e molho especial + batata frita e bebida.',
    price: 10.9,
    image: '/images/menu-trem-tudo.webp',
    options: [BURGER_EXTRAS_OPTION],
  },
  {
    id: 'trem-picanha',
    category: 'burgers',
    featured: true,
    tag: 'Especial',
    name: 'Trem Picanha',
    desc: 'Hambúrguer 120g, carne de picanha suculenta, 2 queijos, 2 fiambres, ovo, salada, milho, batata palha e molho especial.',
    price: 12.9,
    image: '/images/trem-picanha.webp',
    options: [BURGER_MENU_OPTION, BURGER_EXTRAS_OPTION],
  },
  {
    id: 'trem-costela',
    category: 'burgers',
    tag: 'Novidade',
    name: 'Trem Costela',
    desc: 'Pão brioche, hambúrguer de costela, bacon fatiado, queijo coalho grelhado, alface, tomate e cebola caramelizada.',
    price: 13.9,
    image: '/images/trem-costela.webp',
    options: [BURGER_MENU_OPTION, BURGER_EXTRAS_OPTION],
  },
  {
    id: 'trem-bagunca',
    category: 'burgers',
    tag: 'Duplo',
    name: 'Trem Bagunça',
    desc: '2 carnes de hambúrguer 120g, frango desfiado, queijo, bacon, fiambre, ovo, salada, milho, batata palha e molho especial.',
    price: 13.5,
    image: '/images/trem-bagunca.webp',
    options: [BURGER_MENU_OPTION, BURGER_EXTRAS_OPTION],
  },
  {
    id: 'trem-bacon',
    category: 'burgers',
    name: 'Trem Bacon',
    desc: 'Hambúrguer 120g, queijo, bacon em cubos, fiambre, salada, milho, batata palha e molho especial.',
    price: 9.0,
    image: '/images/trem-bacon.webp',
    options: [BURGER_MENU_OPTION, BURGER_EXTRAS_OPTION],
  },
  {
    id: 'trem-tropical',
    category: 'burgers',
    name: 'Trem Tropical',
    desc: 'Hambúrguer 120g, queijo, bacon em cubos, fiambre, abacaxi (ananás), salada, milho, batata palha e molho especial.',
    price: 9.5,
    image: '/images/trem-tropical.webp',
    options: [BURGER_MENU_OPTION, BURGER_EXTRAS_OPTION],
  },
  {
    id: 'trem-banana',
    category: 'burgers',
    name: 'Trem Banana Burguer',
    desc: 'Hambúrguer 120g, queijo, bacon em cubos, fiambre, banana, salada, milho, batata palha e molho especial.',
    price: 9.5,
    image: '/images/trem-banana.webp',
    options: [BURGER_MENU_OPTION, BURGER_EXTRAS_OPTION],
  },
  {
    id: 'trem-lacador',
    category: 'burgers',
    name: 'Trem Laçador Burguer',
    desc: 'Hambúrguer 120g, queijo, ovo, salada, milho, batata palha e molho especial.',
    price: 8.0,
    image: '/images/trem-lacador.webp',
    options: [BURGER_MENU_OPTION, BURGER_EXTRAS_OPTION],
  },
  {
    id: 'hot-dogs',
    category: 'burgers',
    tag: '3 Versões',
    name: 'Trem Dog (Hot Dogs)',
    desc: 'Pão macio, queijo, molho, salsicha, milho e batata palha — escolha Simples (6,00 €), Especial com 2 salsichas + bacon (7,50 €) ou Frangão (8,50 €).',
    price: 6.0,
    image: '/images/hot-dogs.webp',
    options: [
      {
        id: 'versao-dog',
        label: 'Escolha o seu Trem Dog',
        type: 'single',
        required: true,
        default: 1,
        choices: [
          { label: 'Trem Dog Simples', price: 0 },
          { label: 'Trem Dog Especial (2 salsichas + bacon)', price: 1.5 },
          { label: 'Trem Dog Frangão (frango desfiado)', price: 2.5 },
        ],
      },
    ],
  },

  // PORÇÕES & TÁBUAS
  {
    id: 'tabua-trem-food',
    category: 'porcoes',
    featured: true,
    tag: 'Para Partilhar',
    name: 'Tábua Trem Food',
    desc: 'Maminha acebolada, torresmo crocante, frango à passarinho, linguiça, mandioca frita, batata frita, farofa e molho especial.',
    price: 44.5,
    image: '/images/tabua-trem-food.webp',
  },
  {
    id: 'trio-trem-food',
    category: 'porcoes',
    tag: 'Sucesso',
    name: 'Trio Trem Food',
    desc: 'Torresmo crocante (500g), mandioca frita (400g) e filé de tilápia empanado com molho especial.',
    price: 24.9,
    image: '/images/trio-trem-food.webp',
  },
  {
    id: 'torre-batata',
    category: 'porcoes',
    featured: true,
    tag: 'Campeã',
    name: 'Torre de Batata',
    desc: 'Torre gigante de batata frita com linguiça, cubos de bacon crocantes e muito cheddar cremoso.',
    price: 17.9,
    image: '/images/torre-batata.webp',
  },
  {
    id: 'picanha-mandioca',
    category: 'porcoes',
    name: 'Picanha com Mandioca e Queijo',
    desc: 'Tiras de picanha acebolada na chapa com mandioca frita polvilhada com queijo e molho especial.',
    price: 13.9,
    image: '/images/picanha-mandioca.webp',
  },
  {
    id: 'file-tilapia',
    category: 'porcoes',
    name: 'Filé de Tilápia c/ Fritas',
    desc: 'Iscas crocantes de filé de tilápia empanadas, batata frita com queijo ralado, limão e molho especial.',
    price: 12.9,
    image: '/images/file-tilapia.webp',
  },
  {
    id: 'coracao-fritas',
    category: 'porcoes',
    name: 'Coração com Fritas (ou Mandioca)',
    desc: 'Coração de frango temperado na chapa servido com acompanhamento crocante e molho da casa.',
    price: 9.9,
    image: '/images/coracao-fritas.webp',
  },
  {
    id: 'fritas-cheddar-bacon',
    category: 'porcoes',
    name: 'Fritas com Bacon e Cheddar',
    desc: 'Porção caprichada de batata frita crocante coberta com cheddar cremoso e bacon em cubos.',
    price: 8.9,
    image: '/images/fritas-cheddar-bacon.webp',
  },
  {
    id: 'salgados',
    category: 'porcoes',
    name: 'Salgados Brasileiros (Unidade)',
    desc: 'Fritos e assados na hora — Coxinha, Enrolado de Fiambre, Enrolado de Salsicha, Empada de Frango ou Kibe.',
    price: 2.5,
    image: '/images/salgados.webp',
    options: [
      {
        id: 'tipo-salgado',
        label: 'Escolha o salgado',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: 'Coxinha de Frango' },
          { label: 'Enrolado de Fiambre' },
          { label: 'Enrolado de Salsicha' },
          { label: 'Empada de Frango' },
          { label: 'Kibe' },
        ],
      },
    ],
  },

  // PRATOS, MASSAS, ESPETINHOS, PÃES DE ALHO & CALDOS
  {
    id: 'prato-picanha',
    category: 'pratos',
    tag: 'Executivo',
    name: 'Prato de Picanha com Ovo',
    desc: 'Picanha grelhada, ovo estalado, arroz soltinho, feijão brasileiro, batata frita e salada vinagrete.',
    price: 11.9,
    image: '/images/prato-picanha.webp',
  },
  {
    id: 'prato-frango',
    category: 'pratos',
    name: 'Prato de Frango com Ovo',
    desc: 'Peito de frango grelhado, ovo estalado, arroz, feijão brasileiro, batata frita e salada fresca.',
    price: 9.9,
    image: '/images/prato-frango.webp',
  },
  {
    id: 'esparguete',
    category: 'pratos',
    name: 'Esparguete da Casa',
    desc: 'Bolonhesa (9,50 €), Molho Branco com frango (9,50 €) ou Misto completo (11,00 €) com bacon, milho e queijo.',
    price: 9.5,
    image: '/images/esparguete.webp',
    options: [
      {
        id: 'molho-esparguete',
        label: 'Escolha o molho',
        type: 'single',
        required: true,
        default: 2,
        choices: [
          { label: 'Bolonhesa (carne, bacon, milho e queijo)', price: 0 },
          { label: 'Molho Branco (frango desfiado, milho e queijo)', price: 0 },
          { label: 'Misto (bolonhesa + branco, frango, bacon, milho e queijo)', price: 1.5 },
        ],
      },
    ],
  },
  {
    id: 'espetinhos',
    category: 'pratos',
    name: 'Espetinhos na Brasa',
    desc: 'Frango (4,90 €), Medalhão de Frango c/ Bacon (6,00 €) ou Picanha (6,00 €).',
    price: 4.9,
    image: '/images/espetinhos.webp',
    options: [
      {
        id: 'sabor-espetinho',
        label: 'Sabor do Espetinho',
        type: 'single',
        required: true,
        default: 1,
        choices: [
          { label: 'Frango', price: 0 },
          { label: 'Medalhão (Frango c/ Bacon)', price: 1.1 },
          { label: 'Picanha', price: 1.1 },
        ],
      },
    ],
  },
  {
    id: 'pao-alho',
    category: 'pratos',
    name: 'Pães de Alho (Simples ou Recheados)',
    desc: 'Pão de alho assado na hora — Simples (4,90 €), Frango (7,90 €), Coração (7,90 €) ou Picanha c/ Queijo (9,50 €).',
    price: 4.9,
    image: '/images/pao-alho.webp',
    options: [
      {
        id: 'recheio-pao-alho',
        label: 'Escolha o recheio',
        type: 'single',
        required: true,
        default: 3,
        choices: [
          { label: 'Simples', price: 0 },
          { label: 'Recheado de Frango', price: 3.0 },
          { label: 'Recheado de Coração', price: 3.0 },
          { label: 'Recheado de Picanha', price: 4.6 },
        ],
      },
    ],
  },
  {
    id: 'caldos',
    category: 'pratos',
    name: 'Caldos Brasileiros',
    desc: 'Servidos bem quentes com pão fatiado e torresmo — Mandioca, Feijão ou Mocotó.',
    price: 7.9,
    image: '/images/caldos.webp',
    options: [
      {
        id: 'sabor-caldo',
        label: 'Sabor do Caldo',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: 'Caldo de Mandioca' },
          { label: 'Caldo de Feijão' },
          { label: 'Caldo de Mocotó' },
        ],
      },
    ],
  },

  // AÇAÍ & SOBREMESAS
  {
    id: 'acai',
    category: 'sobremesas',
    tag: '400ml',
    name: 'Açaí Brasileiro 400ml',
    desc: 'Açaí cremoso de 400ml com banana, morango, leite em pó, leite condensado e granola crocante.',
    price: 8.9,
    image: '/images/acai.webp',
  },
  {
    id: 'bolo-pote',
    category: 'sobremesas',
    name: 'Bolo no Pote',
    desc: 'Bolo artesanal recheado e cremoso no pote (verificar sabores disponíveis do dia no WhatsApp).',
    price: 5.0,
    image: '/images/bolo-pote.webp',
  },
  {
    id: 'pudim',
    category: 'sobremesas',
    tag: 'Clássico',
    name: 'Pudim Brasileiro',
    desc: 'Pudim de leite condensado tradicional com calda de caramelo.',
    price: 3.0,
    image: '/images/pudim.webp',
  },
  {
    id: 'geladinho',
    category: 'sobremesas',
    name: 'Geladinho Gourmet Brasileiro',
    desc: 'Geladinho cremoso gourmet — sabores variados do dia.',
    price: 3.0,
    image: '/images/geladinho.webp',
  },
  {
    id: 'docinhos',
    category: 'sobremesas',
    name: 'Docinhos Brasileiros',
    desc: 'Brigadeiro, beijinho e docinhos artesanais brasileiros (unidade).',
    price: 2.0,
    image: '/images/docinhos.webp',
  },

  // BEBIDAS
  {
    id: 'refri-lata',
    category: 'bebidas',
    name: 'Refrigerante Lata 33cl',
    desc: 'Coca-Cola, Coca-Zero, Guaraná Antarctica, Fanta Laranja ou Ice Tea bem gelado.',
    price: 1.7,
    image: '/images/refri-lata.webp',
    options: [
      {
        id: 'sabor-refri',
        label: 'Sabor',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: 'Guaraná Antarctica' },
          { label: 'Coca-Cola' },
          { label: 'Coca-Zero' },
          { label: 'Fanta Laranja' },
          { label: 'Ice Tea' },
        ],
      },
    ],
  },
  {
    id: 'cerveja-media',
    category: 'bebidas',
    name: 'Cerveja (Sagres / Super Bock / Heineken)',
    desc: 'Cerveja bem gelada — Sagres/Super Bock Média (1,50 €), Heineken Média (2,20 €) ou Corona (3,50 €).',
    price: 1.5,
    image: '/images/cerveja.webp',
    options: [
      {
        id: 'marca-cerveja',
        label: 'Escolha a cerveja',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: 'Sagres / Super Bock Média', price: 0 },
          { label: 'Heineken Média', price: 0.7 },
          { label: 'Somersby Maçã/Frutos', price: 1.0 },
          { label: 'Corona', price: 2.0 },
        ],
      },
    ],
  },
  {
    id: 'compal',
    category: 'bebidas',
    name: 'Compal / Sumo Natural',
    desc: 'Compal sabores (1,60 €), Laranja Natural (2,90 €) ou Polpa de Fruta Brasileira (3,90 €).',
    price: 1.6,
    image: '/images/compal.webp',
    options: [
      {
        id: 'tipo-sumo',
        label: 'Opção',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: 'Compal Sabores', price: 0 },
          { label: 'Sumo de Laranja Natural', price: 1.3 },
          { label: 'Polpa Sabores Brasileiros', price: 2.3 },
        ],
      },
    ],
  },
  {
    id: 'agua',
    category: 'bebidas',
    name: 'Água Mineral / Com Gás',
    desc: 'Água natural (1,00 €) ou Água com Gás / Tónica (1,50 €).',
    price: 1.0,
    image: '/images/agua.webp',
    options: [
      {
        id: 'tipo-agua',
        label: 'Tipo',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: 'Água Natural', price: 0 },
          { label: 'Água com Gás', price: 0.5 },
          { label: 'Água Tónica', price: 0.5 },
        ],
      },
    ],
  },
]
