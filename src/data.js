export const BUSINESS = {
  slug: 'fritus-hamburgueria',
  storageKey: 'fritus_hamburgueria_cart_v1',
  name: 'Fritus Hamburgueria',
  shortName: 'Fritus',
  neighborhood: 'Cidade Boa Vista · Suzano - SP',
  tagline: 'Nota 4,9 no Google: burgers artesanais Linha 160g, Premium 170g, Especiais 250g, porções crocantes e hot dogs até de madrugada.',
  heroImage: '/images/hero-fritus.webp',
  heroAlt: 'Hambúrguer artesanal suculento com cheddar e batatas fritas da Fritus Hamburgueria',
  heroOverlay:
    'linear-gradient(100deg,rgba(16,14,13,0.94)_0%,rgba(16,14,13,0.74)_52%,rgba(16,14,13,0.42)_100%)',
  address: 'Av. Katsutoshi Naito, 1989 — Cidade Boa Vista, Suzano - SP (CEP 08693-280)',
  mapsUrl:
    'https://www.google.com/maps/place/Fritus+Hamburgueria/@-23.5006596,-46.344696,13z/data=!4m11!1m2!2m1!1shamburgueria+Suzano+SP!3m7!1s0x94ce7bdb24eb243b:0xe04a6ec1cd2c81d3!8m2!3d-23.5006596!4d-46.3096771',
  hoursText: 'Seg–Qui 11h–23h30 · Sex–Dom 12h–01h30',
  openLabel: 'Aberto agora',
  closedLabel: 'Abre às 11h / 12h',
  rating: '4,9',
  ratingLabel: '4,9 no Google · Cidade Boa Vista',
  // WhatsApp de demonstração (substituir por 5511977308249 na ativação oficial da Fritus Hamburgueria)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Burgers 160g & 170g', categoryId: 'linha160' },
  secondaryCta: { label: 'Porções & Hot Dogs', categoryId: 'porcoes' },
  searchPlaceholder: 'Buscar du chef, 160g, 250g, carne seca, bacon, fritas, hot dog...',
  emptySearchHint: 'Tente buscar por du chef, à moda, carne seca, bacon, fritas ou hot dog.',
  footerSubtext: 'Na Av. Katsutoshi Naito — salão, retirada e delivery até 01h30 nos fins de semana.',
  paymentSummary: 'Pix, Crédito, Débito, NFC e Dinheiro',
  orderTypes: [
    { id: 'delivery', label: 'Entrega' },
    { id: 'retirada', label: 'Retirada' },
    { id: 'mesa', label: 'Na mesa' },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'NFC', 'Dinheiro'],
  highlights: [
    'Nota 4,9 ★ no Google na Cidade Boa Vista com atendimento até 01h30 (sex a dom)',
    'Linhas organizadas por peso: 160g, Premium 170g (Du Chef) e Especiais 250g',
    'Pedido direto no WhatsApp com 0% de comissão de aplicativos',
  ],
  upgradeOffer: {
    fromCategory: 'linha160',
    targetItemId: 'combo-fritus',
    title: 'Quer transformar em combo com fritas?',
    subtitlePrefix: 'Veja o Combo Fritus c/ Fritas',
    ctaLabel: 'Ver combo',
  },
  tutorialTitle: 'Como este cardápio faz a Fritus vender mais',
  tutorialSteps: [
    {
      id: 'maps',
      iconName: 'smartphone',
      badge: '1 · Link oficial no Google Maps (nota 4,9 ★)',
      title: 'Transforma buscas na Boa Vista em pedidos sem comissão',
      desc: 'A Fritus tem nota quase perfeita (4,9 ★), mas hoje quem acha vocês no Maps vê apenas abas sem botão de pedido. Este cardápio organiza Linha 160g, Premium 170g, Especiais 250g, Hot Dogs e Porções para pedir em 2 segundos.',
      tip: 'Funciona no Google Maps, bio do Instagram, WhatsApp e QR Code nas mesas.',
    },
    {
      id: 'ticket',
      iconName: 'trending',
      badge: '2 · Mais combos, porções e bebidas geladas',
      title: 'Upsell automático que aumenta o ticket do delivery',
      desc: 'Ao escolher qualquer burger 160g, o cliente pode virar Combo com Fritas em 1 clique, adicionar bacon/cheddar e ainda vê sugestão de bebida gelada na comanda.',
      tip: 'Mais itens por pedido sem precisar ficar oferecendo no chat.',
    },
    {
      id: 'whatsapp',
      iconName: 'message',
      badge: '3 · Pedido padronizado na chapa',
      title: 'Resumo limpo direto pro WhatsApp da Fritus',
      desc: 'Acaba a troca longa de mensagens pra confirmar sabor, adicionais, ponto ou endereço — tudo chega pronto para produzir.',
      sample: [
        '*NOVO PEDIDO - FRITUS HAMBURGUERIA*',
        '*Cliente:* Matheus · *Modalidade:* Entrega',
        '- 1x Du Chef 2 Premium 170g (R$ 34,00)',
        '   > Carne, catupiry, queijo e bacon',
        '- 1x Fritas c/ Cheddar e Bacon (R$ 28,00)',
        '- 1x Refrigerante Lata (R$ 7,00) > Coca-Cola',
        '*Total:* R$ 69,00 · *Pagamento:* Pix',
      ].join('\n'),
    },
    {
      id: 'lucro',
      iconName: 'zap',
      badge: '4 · Zero comissão + atualização rápida',
      title: '100% do lucro fica com a Fritus Hamburgueria',
      desc: 'Sem pagar até 27% para aplicativos. Na ativação, ajustamos todos os valores exatos do cardápio atual e mantemos tudo atualizado todo mês.',
      tip: 'Teste agora montar um burger da Linha Premium 170g!',
    },
  ],
}

export const CATEGORIES = [
  { id: 'linha160', name: 'Linha 160g & Tradicionais', subtitle: 'Os sabores reais da Fritus com 160g suculentos na chapa' },
  { id: 'premium', name: 'Premium 170g & Especiais 250g', subtitle: 'Receitas Du Chef e gigantes de 250g para quem tem muita fome' },
  { id: 'porcoes', name: 'Porções, Hot Dog & Sorvetes', subtitle: 'Fritas, onion rings, hot dog na chapa e sobremesas' },
  { id: 'bebidas', name: 'Bebidas', subtitle: 'Refrigerantes, limonada, cerveja e água bem gelada' },
]

export const FEATURED_IDS = ['du-chef-2', 'a-moda-casa', 'especial-250g', 'combo-fritus']
export const CROSS_SELL_DRINK_IDS = ['refri-lata', 'limonada-casa', 'cerveja-long', 'agua-mineral']

const BURGER_PREFS = {
  id: 'prefs',
  label: 'Preferências',
  hint: 'Grátis',
  type: 'multi',
  defaults: [],
  choices: ['Sem cebola', 'Maionese à parte', 'Ponto ao ponto', 'Bem passado'],
}

const BURGER_EXTRAS = {
  id: 'extras',
  label: 'Adicionais',
  hint: 'Opcional · Pago',
  type: 'multi',
  defaults: [],
  choices: [
    { label: 'Catupiry ou Cheddar extra', delta: 4 },
    { label: 'Bacon crocante', delta: 5 },
    { label: 'Ovo na chapa', delta: 3 },
    { label: 'Hambúrguer extra', delta: 9 },
  ],
}

export const ITEMS = [
  {
    id: 'a-moda-casa',
    category: 'linha160',
    name: 'À Moda da Casa 160g',
    price: 29.0,
    tag: 'Destaque',
    image: '/images/bacon-bomb.webp',
    desc: 'Frango desfiado, muçarela derretida, cheddar cremoso e bacon crocante.',
    options: [BURGER_PREFS, BURGER_EXTRAS],
  },
  {
    id: 'carne-seca-queijo',
    category: 'linha160',
    name: 'Carne Seca c/ Queijo 160g',
    price: 31.0,
    tag: 'Diferenciado',
    image: '/images/bravo-smash.webp',
    desc: 'Carne seca desfiada bem temperada com camada generosa de queijo derretido.',
    options: [BURGER_PREFS, BURGER_EXTRAS],
  },
  {
    id: 'bacon-queijo-160',
    category: 'linha160',
    name: 'Bacon c/ Queijo 160g',
    price: 27.0,
    image: '/images/x-bacon.webp',
    desc: 'Hambúrguer 160g suculento com queijo derretido e fatias de bacon crocante.',
    options: [BURGER_PREFS, BURGER_EXTRAS],
  },
  {
    id: 'tres-queijos-160',
    category: 'linha160',
    name: '2 ou 3 Queijos 160g',
    price: 26.0,
    image: '/images/cheese-duplo.webp',
    desc: 'Combinação cremosa de muçarela e catupiry (ou 3 queijos) derretidos na hora.',
    options: [BURGER_PREFS, BURGER_EXTRAS],
  },
  {
    id: 'frango-catupiry-160',
    category: 'linha160',
    name: 'Frango c/ Catupiry ou Cheddar',
    price: 26.0,
    image: '/images/crispy.webp',
    desc: 'Frango temperado com catupiry ou cheddar cremoso (ou versão Caipira c/ milho).',
    options: [
      {
        id: 'tipo-frango',
        label: 'Escolha',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Frango c/ Catupiry', 'Frango c/ Cheddar', 'Caipira (Frango, milho e catupiry)'],
      },
      BURGER_PREFS,
    ],
  },
  {
    id: 'baiana-calabresa-160',
    category: 'linha160',
    name: 'Baiana / Calabresa c/ Queijo',
    price: 25.0,
    image: '/images/x-salada.webp',
    desc: 'Escolha entre Baiana (calabresa, ovos e cebola), Calabresa c/ Queijo, Pizza ou Bauru.',
    options: [
      {
        id: 'tipo-trad',
        label: 'Sabor',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Baiana (Calabresa, ovos e cebola)', 'Calabresa c/ Queijo', 'Pizza', 'Bauru'],
      },
      BURGER_PREFS,
    ],
  },
  {
    id: 'combo-fritus',
    category: 'linha160',
    name: 'Combo Fritus c/ Fritas',
    price: 36.0,
    tag: 'Combo',
    image: '/images/combo.webp',
    desc: 'Burger 160g à escolha acompanhado de porção de batata frita crocante.',
    options: [BURGER_PREFS, BURGER_EXTRAS],
  },

  // PREMIUM 170G & ESPECIAIS 250G
  {
    id: 'du-chef-2',
    category: 'premium',
    name: 'Du Chef 2 (Premium 170g)',
    price: 34.0,
    tag: 'Premium 170g',
    image: '/images/trufado.webp',
    desc: 'Carne bovina 170g, catupiry original, queijo derretido e bacon crocante.',
    options: [BURGER_PREFS, BURGER_EXTRAS],
  },
  {
    id: 'du-chef-1',
    category: 'premium',
    name: 'Du Chef 1 & 3 (Premium 170g)',
    price: 33.0,
    image: '/images/jalapeno.webp',
    desc: 'Du Chef 1 (frango, catupiry, queijo e bacon) ou Du Chef 3 (frango, calabresa, queijo e catupiry).',
    options: [
      {
        id: 'opc-duchef',
        label: 'Escolha',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: ['Du Chef 1 (Frango, catupiry, queijo e bacon)', 'Du Chef 3 (Frango, calabresa, queijo e catupiry)'],
      },
      BURGER_PREFS,
    ],
  },
  {
    id: 'especial-250g',
    category: 'premium',
    name: 'Especial da Casa 250g',
    price: 41.0,
    tag: '250g Gigante',
    image: '/images/x-burger.webp',
    desc: 'Hambúrguer gigante de 250g na chapa com queijos nobres e bacon crocante.',
    options: [BURGER_PREFS, BURGER_EXTRAS],
  },

  // PORÇÕES, HOT DOG & SORVETES
  {
    id: 'fritas-cheddar',
    category: 'porcoes',
    name: 'Fritas c/ Cheddar e Bacon',
    price: 28.0,
    tag: 'Para dividir',
    image: '/images/fritas-cheddar.webp',
    desc: 'Batata frita sequinha coberta com cheddar cremoso e bacon crocante.',
  },
  {
    id: 'fritas-trad',
    category: 'porcoes',
    name: 'Batata Frita Crocante',
    price: 18.0,
    image: '/images/fritas.webp',
    desc: 'Porção dourada e sequinha frita na hora.',
  },
  {
    id: 'onion-rings',
    category: 'porcoes',
    name: 'Onion Rings Empanadas',
    price: 22.0,
    image: '/images/onion.webp',
    desc: 'Anéis de cebola crocantes empanados servidos quentinhos.',
  },
  {
    id: 'hot-dog-fritus',
    category: 'porcoes',
    name: 'Hot Dog na Chapa',
    price: 18.0,
    image: '/images/hotdog.webp',
    desc: 'Cachorro-quente bem recheado com molho especial, batata palha e queijo.',
  },
  {
    id: 'sorvete-brownie',
    category: 'porcoes',
    name: 'Sobremesa / Sorvete da Casa',
    price: 16.0,
    image: '/images/brownie.webp',
    desc: 'Sorvete cremoso ou brownie quentinho para fechar o pedido.',
  },

  // BEBIDAS
  {
    id: 'refri-lata',
    category: 'bebidas',
    name: 'Refrigerante Lata 350ml',
    price: 7.0,
    image: '/images/refri-lata.webp',
    desc: 'Refrigerante bem gelado.',
    options: [
      { id: 'sabor', label: 'Sabor', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Coca-Cola', 'Coca-Cola Zero', 'Guaraná Antarctica', 'Sprite'] },
    ],
  },
  {
    id: 'limonada-casa',
    category: 'bebidas',
    name: 'Suco / Limonada Gelada',
    price: 9.0,
    image: '/images/limonada.webp',
    desc: 'Refrescante e feito na hora.',
  },
  {
    id: 'cerveja-long',
    category: 'bebidas',
    name: 'Cerveja Long Neck',
    price: 11.0,
    image: '/images/cerveja.webp',
    desc: 'Long neck estupidamente gelada.',
  },
  {
    id: 'agua-mineral',
    category: 'bebidas',
    name: 'Água Mineral 500ml',
    price: 4.5,
    image: '/images/agua.webp',
    desc: 'Com ou sem gás.',
  },
]

export function formatBRL(value) {
  return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function isOpenNow() {
  const now = new Date()
  const day = now.getDay()
  const h = now.getHours()
  if (day >= 1 && day <= 4) return h >= 11 && (h < 23 || (h === 23 && now.getMinutes() <= 30))
  return h >= 12 || h < 2
}
