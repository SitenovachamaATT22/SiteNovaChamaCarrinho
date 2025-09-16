import { Product, ProductCategory } from '../types/Product';

export const categories: ProductCategory[] = [
  { name: 'Velas', slug: 'velas', description: 'Velas para celebrações e devoções' },
  { name: 'Vinhos', slug: 'vinhos', description: 'Vinhos para celebração da Eucaristia' },
  { name: 'Incensos/Carvão', slug: 'incensos', description: 'Incensos e carvão para rituais' },
  { name: 'Metais', slug: 'metais', description: 'Utensílios e ornamentos em metal' },
  { name: 'Hóstias', slug: 'hostias', description: 'Hóstias para comunhão' }
];

export const products: Product[] = [
  // Velas de Altar - Com variações de tamanho
  {
    id: '1',
    name: 'Vela Altar Verde',
    slug: 'vela-altar-verde',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela litúrgica de altar em cor verde, confeccionada com cera de alta qualidade. Ideal para celebrações do tempo comum e festividades específicas da liturgia católica. Proporciona uma chama estável e duradoura, perfeita para uso em altares e capelas.',
    shortDescription: 'Vela litúrgica verde para altar',
    images: [
      'https://i.ibb.co/zhGvvmDZ/Vela-Altar-Verde.png'
    ],
    variations: [
      {
        type: 'size',
        name: 'Tamanho',
        options: ['10x7cm', '15x7cm', '20x7cm', '25x7cm', '30x7cm', '40x7cm']
      }
    ],
    pricing: {
      '10x7cm': 18.80,
      '15x7cm': 24.00,
      '20x7cm': 36.00,
      '25x7cm': 42.00,
      '30x7cm': 54.90,
      '40x7cm': 69.80
    },
    specifications: {
      'Material': 'Cera pura',
      'Cor': 'Verde',
      'Tempo de queima': 'Varia conforme tamanho',
      'Uso': 'Litúrgico'
    },
    features: [
      'Cera de alta qualidade',
      'Cor litúrgica verde',
      'Chama estável e duradoura',
      'Ideal para tempo comum'
    ],
    isNew: true,
    isBestSeller: true
  },
  {
    id: '2',
    name: 'Vela Altar Vinho',
    slug: 'vela-altar-vinho',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela litúrgica de altar em elegante cor vinho, confeccionada com cera premium. Perfeita para celebrações especiais e momentos solenes da liturgia. Sua tonalidade profunda adiciona solenidade às cerimônias religiosas.',
    shortDescription: 'Vela litúrgica vinho para altar',
    images: [
      'https://i.ibb.co/JFjQMLGG/Vela-Altar-Vinho.png'
    ],
    variations: [
      {
        type: 'size',
        name: 'Tamanho',
        options: ['10x7cm', '15x7cm', '20x7cm', '25x7cm', '30x7cm', '40x7cm']
      }
    ],
    pricing: {
      '10x7cm': 18.80,
      '15x7cm': 24.00,
      '20x7cm': 36.00,
      '25x7cm': 42.00,
      '30x7cm': 54.90,
      '40x7cm': 69.80
    },
    specifications: {
      'Material': 'Cera pura',
      'Cor': 'Vinho',
      'Tempo de queima': 'Varia conforme tamanho',
      'Uso': 'Litúrgico'
    },
    features: [
      'Cera de alta qualidade',
      'Cor vinho elegante',
      'Chama estável',
      'Para celebrações especiais'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '3',
    name: 'Vela Altar Vermelha',
    slug: 'vela-altar-vermelha',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela litúrgica vermelha para altar, simbolizando o Espírito Santo, o sangue de Cristo e o martírio. Essencial para celebrações da Paixão, Pentecostes e festividades dos mártires. Confeccionada com cera pura de primeira qualidade.',
    shortDescription: 'Vela litúrgica vermelha para altar',
    images: [
      'https://i.ibb.co/5WddqCKq/Vela-Altar-Vermelho.png'
    ],
    variations: [
      {
        type: 'size',
        name: 'Tamanho',
        options: ['10x7cm', '15x7cm', '20x7cm', '25x7cm', '30x7cm', '40x7cm']
      }
    ],
    pricing: {
      '10x7cm': 18.80,
      '15x7cm': 24.00,
      '20x7cm': 36.00,
      '25x7cm': 42.00,
      '30x7cm': 54.90,
      '40x7cm': 69.80
    },
    specifications: {
      'Material': 'Cera pura',
      'Cor': 'Vermelha',
      'Tempo de queima': 'Varia conforme tamanho',
      'Uso': 'Litúrgico - Paixão, Pentecostes'
    },
    features: [
      'Cor litúrgica vermelha',
      'Simboliza o Espírito Santo',
      'Para Paixão e Pentecostes',
      'Cera de primeira qualidade'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '4',
    name: 'Vela Altar Branca',
    slug: 'vela-altar-branca',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela litúrgica branca para altar, símbolo da pureza, alegria e ressurreição. Ideal para celebrações do Natal, Páscoa, festividades de Nossa Senhora e santos não mártires. A cor mais versátil da liturgia católica.',
    shortDescription: 'Vela litúrgica branca para altar',
    images: [
      'https://i.ibb.co/YFcdbVpJ/Vela-Altar-Branca.png'
    ],
    variations: [
      {
        type: 'size',
        name: 'Tamanho',
        options: ['10x7cm', '15x7cm', '20x7cm', '25x7cm', '30x7cm', '40x7cm']
      }
    ],
    pricing: {
      '10x7cm': 18.80,
      '15x7cm': 24.00,
      '20x7cm': 36.00,
      '25x7cm': 42.00,
      '30x7cm': 54.90,
      '40x7cm': 69.80
    },
    specifications: {
      'Material': 'Cera pura',
      'Cor': 'Branca',
      'Tempo de queima': 'Varia conforme tamanho',
      'Uso': 'Litúrgico - Natal, Páscoa'
    },
    features: [
      'Cor litúrgica branca',
      'Símbolo da pureza',
      'Para Natal e Páscoa',
      'Versátil para diversas celebrações'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '5',
    name: 'Vela Altar Amarela',
    slug: 'vela-altar-amarela',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela litúrgica amarela para altar, representando a luz divina e a sabedoria. Utilizada em celebrações especiais e pode substituir a cor dourada quando necessário. Confeccionada com cera de excelente qualidade.',
    shortDescription: 'Vela litúrgica amarela para altar',
    images: [
      'https://i.ibb.co/Mkn9LMZK/Vela-Altar-Amarela.png'
    ],
    variations: [
      {
        type: 'size',
        name: 'Tamanho',
        options: ['10x7cm', '15x7cm', '20x7cm', '25x7cm', '30x7cm', '40x7cm']
      }
    ],
    pricing: {
      '10x7cm': 18.80,
      '15x7cm': 24.00,
      '20x7cm': 36.00,
      '25x7cm': 42.00,
      '30x7cm': 54.90,
      '40x7cm': 69.80
    },
    specifications: {
      'Material': 'Cera pura',
      'Cor': 'Amarela',
      'Tempo de queima': 'Varia conforme tamanho',
      'Uso': 'Litúrgico'
    },
    features: [
      'Representa a luz divina',
      'Substitui cor dourada',
      'Para celebrações especiais',
      'Cera de excelente qualidade'
    ],
    isNew: false,
    isBestSeller: false
  },
  {
    id: '6',
    name: 'Vela Altar Rosa',
    slug: 'vela-altar-rosa',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela litúrgica rosa para altar, usada nos domingos Gaudete (3º do Advento) e Laetare (4º da Quaresma). Simboliza a alegria em meio à preparação e penitência. Peça especial para momentos únicos do ano litúrgico.',
    shortDescription: 'Vela litúrgica rosa para altar',
    images: [
      'https://i.ibb.co/SwpDbPjQ/Vela-Altar-Rosa.png'
    ],
    variations: [
      {
        type: 'size',
        name: 'Tamanho',
        options: ['10x7cm', '15x7cm', '20x7cm', '25x7cm', '30x7cm', '40x7cm']
      }
    ],
    pricing: {
      '10x7cm': 18.80,
      '15x7cm': 24.00,
      '20x7cm': 36.00,
      '25x7cm': 42.00,
      '30x7cm': 54.90,
      '40x7cm': 69.80
    },
    specifications: {
      'Material': 'Cera pura',
      'Cor': 'Rosa',
      'Tempo de queima': 'Varia conforme tamanho',
      'Uso': 'Litúrgico - Gaudete e Laetare'
    },
    features: [
      'Para domingos Gaudete e Laetare',
      'Simboliza alegria',
      'Uso específico no ano litúrgico',
      'Peça especial e diferenciada'
    ],
    isNew: true,
    isBestSeller: false
  },

  // Velas Especiais - Com preços e variações
  {
    id: '7',
    name: 'Vela Primeira Eucaristia',
    slug: 'vela-primeira-eucaristia',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela especial para celebração da Primeira Eucaristia, decorada com símbolos eucarísticos tradicionais. Peça única e significativa para marcar este momento especial na vida dos jovens católicos. Confeccionada com materiais de alta qualidade.',
    shortDescription: 'Vela decorada para Primeira Eucaristia',
    images: [
      'https://i.ibb.co/0y88fkhD/Whats-App-Image-2025-08-04-at-11-49-56.jpg'
    ],
    variations: [
      {
        type: 'quantity',
        name: 'Quantidade',
        options: ['Unidade', 'Caixa com 30 velas']
      }
    ],
    pricing: {
      'Unidade': 3.10,
      'Caixa com 30 velas': 93.00
    },
    specifications: {
      'Material': 'Cera pura com decoração',
      'Altura': 'Aproximadamente 20cm',
      'Decoração': 'Símbolos eucarísticos',
      'Uso': 'Primeira Eucaristia',
      'Acabamento': 'Premium'
    },
    features: [
      'Decoração com símbolos eucarísticos',
      'Para Primeira Eucaristia',
      'Lembrança especial',
      'Qualidade premium'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '8',
    name: 'Vela Batismo',
    slug: 'vela-batismo',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela especial para cerimônia de Batismo, simbolizando a luz de Cristo que ilumina o novo cristão. Decorada com motivos batismais tradicionais. Peça fundamental para a celebração deste primeiro sacramento.',
    shortDescription: 'Vela decorada para cerimônia de Batismo',
    images: [
      'https://i.ibb.co/99DrjVmy/Whats-App-Image-2025-08-04-at-11-50-28.jpg'
    ],
    variations: [
      {
        type: 'quantity',
        name: 'Quantidade',
        options: ['Unidade', 'Caixa com 30 velas']
      }
    ],
    pricing: {
      'Unidade': 3.10,
      'Caixa com 30 velas': 93.00
    },
    specifications: {
      'Material': 'Cera pura com decoração',
      'Altura': 'Aproximadamente 25cm',
      'Decoração': 'Motivos batismais',
      'Uso': 'Cerimônia de Batismo',
      'Simbolismo': 'Luz de Cristo'
    },
    features: [
      'Simboliza a luz de Cristo',
      'Decoração batismal tradicional',
      'Para cerimônias de Batismo',
      'Lembrança permanente'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '9',
    name: 'Vela Crisma',
    slug: 'vela-crisma',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela especial para o sacramento da Confirmação (Crisma), decorada com símbolos do Espírito Santo. Representa o fortalecimento da fé e o compromisso cristão do jovem confirmando.',
    shortDescription: 'Vela decorada para sacramento da Confirmação',
    images: [
      'https://i.ibb.co/GfxzHRt6/Whats-App-Image-2025-08-04-at-11-49-34.jpg'
    ],
    variations: [
      {
        type: 'quantity',
        name: 'Quantidade',
        options: ['Unidade', 'Caixa com 30 velas']
      }
    ],
    pricing: {
      'Unidade': 3.10,
      'Caixa com 30 velas': 93.00
    },
    specifications: {
      'Material': 'Cera pura com decoração',
      'Altura': 'Aproximadamente 22cm',
      'Decoração': 'Símbolos do Espírito Santo',
      'Uso': 'Sacramento da Confirmação',
      'Significado': 'Fortalecimento da fé'
    },
    features: [
      'Para sacramento da Confirmação',
      'Símbolos do Espírito Santo',
      'Fortalecimento da fé',
      'Momento especial na vida cristã'
    ],
    isNew: false,
    isBestSeller: false
  },
  {
    id: '10',
    name: 'Vela Sacramento',
    slug: 'vela-sacramento',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela especial para diversos sacramentos, com decoração elegante e símbolos cristãos universais. Versátil para diferentes celebrações sacramentais, mantendo a solenidade e beleza necessárias.',
    shortDescription: 'Vela decorada para diversos sacramentos',
    images: [
      'https://i.ibb.co/GfxzHRt6/Whats-App-Image-2025-08-04-at-11-49-34.jpg'
    ],
    specifications: {
      'Material': 'Cera pura com decoração',
      'Altura': 'Aproximadamente 20cm',
      'Decoração': 'Símbolos cristãos universais',
      'Uso': 'Diversos sacramentos',
      'Versatilidade': 'Múltiplas celebrações'
    },
    features: [
      'Versátil para vários sacramentos',
      'Símbolos cristãos universais',
      'Decoração elegante',
      'Qualidade garantida'
    ],
    isNew: false,
    isBestSeller: false
  },
  {
    id: '11',
    name: 'Vela Castiçal Branca',
    slug: 'vela-castical-branca',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela branca para castiçal, ideal para decoração de altares e ambientes de oração. Formato clássico que se adapta perfeitamente aos castiçais tradicionais. Proporciona iluminação suave e ambiente de recolhimento.',
    shortDescription: 'Vela branca para castiçal tradicional',
    images: [
      'https://i.ibb.co/bRv2qvTB/Whats-App-Image-2025-08-04-at-11-43-15-1.jpg'
    ],
    variations: [
      {
        type: 'size',
        name: 'Tamanho',
        options: ['20x2.2cm', '30x2.2cm', '40x2.2cm', '20x2.7cm', '30x2.7cm', '40x2.7cm', '20x3.5cm', '30x3.5cm', '40x3.5cm']
      }
    ],
    pricing: {
      '20x2.2cm': 3.10,
      '30x2.2cm': 6.00,
      '40x2.2cm': 7.50,
      '20x2.7cm': 5.20,
      '30x2.7cm': 8.50,
      '40x2.7cm': 10.50,
      '20x3.5cm': 7.50,
      '30x3.5cm': 12.45,
      '40x3.5cm': 15.50
    },
    specifications: {
      'Material': 'Cera pura',
      'Cor': 'Branca',
      'Formato': 'Para castiçal',
      'Uso': 'Decorativo e litúrgico'
    },
    features: [
      'Formato para castiçal',
      'Cor branca clássica',
      'Iluminação suave',
      'Versatilidade de uso'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '12',
    name: 'Vela Castiçal Amarela',
    slug: 'vela-castical-amarela',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Vela amarela para castiçal, oferecendo uma alternativa calorosa à tradicional vela branca. Ideal para criar ambiente acolhedor em capelas e espaços de oração. Formato padrão para castiçais convencionais.',
    shortDescription: 'Vela amarela para castiçal tradicional',
    images: [
      'https://i.ibb.co/nsTBxR1f/Chat-GPT-Image-5-de-ago-de-2025-17-53-17.png'
    ],
    variations: [
      {
        type: 'size',
        name: 'Tamanho',
        options: ['20x2.2cm', '30x2.2cm', '40x2.2cm', '20x2.7cm', '30x2.7cm', '40x2.7cm', '20x3.5cm', '30x3.5cm', '40x3.5cm']
      }
    ],
    pricing: {
      '20x2.2cm': 3.10,
      '30x2.2cm': 6.00,
      '40x2.2cm': 7.50,
      '20x2.7cm': 5.20,
      '30x2.7cm': 8.50,
      '40x2.7cm': 10.50,
      '20x3.5cm': 7.50,
      '30x3.5cm': 12.45,
      '40x3.5cm': 15.50
    },
    specifications: {
      'Material': 'Cera pura',
      'Cor': 'Amarela',
      'Formato': 'Para castiçal',
      'Ambiente': 'Acolhedor'
    },
    features: [
      'Cor amarela calorosa',
      'Formato para castiçal',
      'Ambiente acolhedor',
      'Alternativa à vela branca'
    ],
    isNew: false,
    isBestSeller: false
  },

  // Vinhos - Com variações de quantidade
  {
    id: '13',
    name: 'Vinho Canônico Italiano Santa Messa',
    slug: 'vinho-canonico-italiano-santa-messa',
    category: 'Vinhos',
    categorySlug: 'vinhos',
    description: 'Vinho canônico italiano especialmente elaborado para a celebração da Santa Missa. Produzido seguindo rigorosamente as normas canônicas da Igreja Católica. Qualidade premium importada diretamente da Itália.',
    shortDescription: 'Vinho canônico italiano para Santa Missa',
    images: [
      'https://i.ibb.co/84nTb6Dy/Vinho-Santa-messa.png',
      'https://i.ibb.co/XZYFMzp6/Whats-App-Image-2025-08-04-at-15-02-57.jpg',
      'https://i.ibb.co/27kWZLHz/Whats-App-Image-2025-08-04-at-15-02-58.jpg'
    ],
    variations: [
      {
        type: 'quantity',
        name: 'Quantidade',
        options: ['Unidade', 'Caixa com 6 garrafas']
      }
    ],
    pricing: {
      'Unidade': 48.90,
      'Caixa com 6 garrafas': 293.40
    },
    specifications: {
      'Origem': 'Itália',
      'Volume': '750ml por garrafa',
      'Tipo': 'Vinho canônico',
      'Certificação': 'Aprovado para uso litúrgico'
    },
    features: [
      'Produzido na Itália',
      'Segue normas canônicas',
      'Qualidade premium importada',
      'Ideal para celebrações'
    ],
    isNew: true,
    isBestSeller: true
  },
  {
    id: '14',
    name: 'Vinho Canônico Salton',
    slug: 'vinho-canonico-salton',
    category: 'Vinhos',
    categorySlug: 'vinhos',
    description: 'Vinho canônico Salton, tradicional vinícola brasileira com décadas de experiência na produção de vinhos para uso litúrgico. Elaborado seguindo as normas da Igreja Católica. Perfeito para o uso regular em missas e celebrações.',
    shortDescription: 'Vinho canônico Salton nacional',
    images: [
      'https://i.ibb.co/nsW7ybCB/Vinho-Can-nico.png',
      'https://i.ibb.co/1fHghDwb/Whats-App-Image-2025-08-04-at-15-04-34.jpg'
    ],
    variations: [
      {
        type: 'quantity',
        name: 'Quantidade',
        options: ['Unidade', 'Caixa com 6 garrafas']
      }
    ],
    pricing: {
      'Unidade': 48.00,
      'Caixa com 6 garrafas': 288.00
    },
    specifications: {
      'Origem': 'Brasil - Serra Gaúcha',
      'Marca': 'Salton',
      'Volume': '750ml por garrafa',
      'Tradição': 'Décadas de experiência'
    },
    features: [
      'Tradicional vinícola Salton',
      'Produção nacional',
      'Normas canônicas respeitadas',
      'Ideal para uso regular'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '26',
    name: 'Vinho Licoroso Litúrgico',
    slug: 'vinho-licoroso-liturgico',
    category: 'Vinhos',
    categorySlug: 'vinhos',
    description: 'Vinho licoroso especialmente elaborado para uso litúrgico, seguindo rigorosamente as normas canônicas da Igreja Católica. Com sabor adocicado característico, ideal para celebrações especiais e uso sacramental. Produzido com uvas selecionadas e processo tradicional.',
    shortDescription: 'Vinho licoroso para uso litúrgico',
    images: [
      'https://i.ibb.co/8D7dYhg7/1-principal.jpg',
      'https://i.ibb.co/0jHcZ64Z/2.jpg'
    ],
    variations: [
      {
        type: 'quantity',
        name: 'Quantidade',
        options: ['Unidade', 'Caixa com 6 garrafas']
      }
    ],
    pricing: {
      'Unidade': 47.00,
      'Caixa com 6 garrafas': 282.00
    },
    specifications: {
      'Tipo': 'Vinho licoroso',
      'Volume': '750ml por garrafa',
      'Sabor': 'Adocicado',
      'Certificação': 'Aprovado para uso litúrgico'
    },
    features: [
      'Sabor licoroso adocicado',
      'Segue normas canônicas',
      'Para celebrações especiais',
      'Processo tradicional'
    ],
    isNew: true,
    isBestSeller: false
  },

  // Metais - Com preços
  {
    id: '15',
    name: 'Turíbulo Stelle Ouro',
    slug: 'turibulo-stelle-ouro',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Turíbulo Stelle em acabamento dourado, peça de alta qualidade para incensação durante as celebrações litúrgicas. Design elegante e funcional, com correntes resistentes e recipiente com ventilação adequada para queima perfeita do incenso.',
    shortDescription: 'Turíbulo dourado Stelle para incensação litúrgica',
    images: [
      'https://i.ibb.co/WvhH3yDb/Whats-App-Image-2025-08-04-at-15-51-23.jpg',
      'https://i.ibb.co/b5hbHtwZ/Whats-App-Image-2025-08-04-at-15-51-58.jpg'
    ],
    price: 3480.00,
    specifications: {
      'Marca': 'Stelle',
      'Acabamento': 'Dourado',
      'Material': 'Liga metálica com banho dourado',
      'Inclui': 'Correntes ajustáveis',
      'Uso': 'Incensação litúrgica'
    },
    features: [
      'Marca Stelle reconhecida',
      'Acabamento dourado elegante',
      'Correntes resistentes',
      'Ventilação adequada'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '16',
    name: 'Turíbulo Stelle Prata',
    slug: 'turibulo-stelle-prata',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Turíbulo Stelle em acabamento prateado, combinando tradição e qualidade superior. Ideal para cerimônias solenes e uso cotidiano. Design clássico com funcionalidade moderna, garantindo incensação eficiente e duradoura.',
    shortDescription: 'Turíbulo prateado Stelle para celebrações litúrgicas',
    images: [
      'https://i.ibb.co/cSKVHxnL/Whats-App-Image-2025-08-04-at-15-51-59-1.jpg',
      'https://i.ibb.co/6JVFScPb/Whats-App-Image-2025-08-04-at-15-51-59.jpg'
    ],
    price: 3280.00,
    specifications: {
      'Marca': 'Stelle',
      'Acabamento': 'Prateado',
      'Material': 'Liga metálica com banho prateado',
      'Design': 'Clássico funcional',
      'Durabilidade': 'Alta resistência'
    },
    features: [
      'Acabamento prateado clássico',
      'Qualidade Stelle',
      'Design tradicional',
      'Uso cotidiano e solene'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '17',
    name: 'Naveta Trabalhada',
    slug: 'naveta-trabalhada',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Naveta com acabamento trabalhado, peça complementar essencial para o turíbulo. Utilizada para armazenar e transportar o incenso durante as celebrações. Design ornamentado que combina funcionalidade com beleza estética.',
    shortDescription: 'Naveta ornamentada para incenso',
    images: [
      'https://i.ibb.co/8Lffm1hn/Whats-App-Image-2025-08-04-at-15-53-58.jpg'
    ],
    price: 1390.00,
    specifications: {
      'Acabamento': 'Trabalhado ornamentado',
      'Função': 'Armazenamento de incenso',
      'Uso': 'Complemento do turíbulo',
      'Design': 'Tradicional decorativo',
      'Material': 'Liga metálica'
    },
    features: [
      'Acabamento trabalhado',
      'Complemento do turíbulo',
      'Design ornamentado',
      'Funcionalidade garantida'
    ],
    isNew: false,
    isBestSeller: false
  },
  {
    id: '18',
    name: 'Colher para Naveta Ouro',
    slug: 'colher-naveta-ouro',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Colher dourada especial para naveta, utilizada para medir e colocar o incenso no turíbulo. Peça pequena mas essencial para a incensação litúrgica. Acabamento dourado que harmoniza com os demais utensílios litúrgicos.',
    shortDescription: 'Colher dourada para manuseio do incenso',
    images: [
      'https://i.ibb.co/LdSnwLP6/Whats-App-Image-2025-08-04-at-15-56-49.jpg'
    ],
    price: 75.00,
    specifications: {
      'Acabamento': 'Dourado',
      'Função': 'Manuseio do incenso',
      'Tamanho': 'Pequeno funcional',
      'Uso': 'Com naveta e turíbulo',
      'Material': 'Liga metálica dourada'
    },
    features: [
      'Acabamento dourado',
      'Essencial para incensação',
      'Tamanho adequado',
      'Harmoniza com outros utensílios'
    ],
    isNew: false,
    isBestSeller: false
  },
  {
    id: '19',
    name: 'Colher para Naveta Prata',
    slug: 'colher-naveta-prata',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Colher prateada para naveta, utensílio indispensável para o manuseio correto do incenso durante as celebrações. Acabamento prateado elegante que complementa perfeitamente os conjuntos litúrgicos em prata.',
    shortDescription: 'Colher prateada para manuseio do incenso',
    images: [
      'https://i.ibb.co/yc6qY6f5/Whats-App-Image-2025-08-04-at-15-56-48.jpg'
    ],
    price: 68.00,
    specifications: {
      'Acabamento': 'Prateado',
      'Função': 'Manuseio do incenso',
      'Compatibilidade': 'Conjuntos prateados',
      'Design': 'Clássico elegante',
      'Durabilidade': 'Alta qualidade'
    },
    features: [
      'Acabamento prateado elegante',
      'Complementa conjuntos em prata',
      'Manuseio preciso do incenso',
      'Design clássico'
    ],
    isNew: false,
    isBestSeller: false
  },
  // Novos produtos de metais
  {
    id: '27',
    name: 'Galheteiro de Vidro com Detalhes',
    slug: 'galheteiro-vidro-detalhes',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Galheteiro de vidro com detalhes metálicos elegantes, ideal para celebrações eucarísticas. Conjunto composto por duas galhetas de vidro cristal com acabamentos refinados em metal. Design clássico que combina transparência do vidro com a nobreza dos detalhes metálicos, proporcionando funcionalidade e beleza estética para o altar.',
    shortDescription: 'Galheteiro de vidro com detalhes metálicos elegantes',
    images: [
      'https://i.ibb.co/6pzmMbx/1-principal.jpg',
      'https://i.ibb.co/DH4WDz8Z/2.jpg',
      'https://i.ibb.co/jqxrfkQ/3.jpg'
    ],
    price: 1500.00,
    specifications: {
      'Material': 'Vidro cristal com detalhes metálicos',
      'Conjunto': '2 galhetas',
      'Design': 'Clássico elegante',
      'Uso': 'Celebrações eucarísticas',
      'Acabamento': 'Refinado'
    },
    features: [
      'Vidro cristal de qualidade',
      'Detalhes metálicos elegantes',
      'Design clássico atemporal',
      'Ideal para altar'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '28',
    name: 'Galheteiro de Vidro 100ml Italiana',
    slug: 'galheteiro-vidro-100ml-italiana',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Galheteiro de vidro italiano com capacidade de 100ml cada galheta. Produzido na Itália seguindo tradições centenárias de fabricação de utensílios litúrgicos. Vidro de alta qualidade com design funcional e elegante, perfeito para celebrações íntimas e capelas menores.',
    shortDescription: 'Galheteiro de vidro italiano 100ml',
    images: [
      'https://i.ibb.co/Vp34yvyP/1-principal.jpg',
      'https://i.ibb.co/vvmGYVZt/2.jpg'
    ],
    price: 510.00,
    specifications: {
      'Origem': 'Itália',
      'Capacidade': '100ml cada galheta',
      'Material': 'Vidro italiano',
      'Conjunto': '2 galhetas',
      'Tradição': 'Centenária italiana'
    },
    features: [
      'Produção italiana tradicional',
      'Capacidade ideal para capelas',
      'Vidro de alta qualidade',
      'Design funcional'
    ],
    isNew: false,
    isBestSeller: false
  },
  {
    id: '29',
    name: 'Galheteiro Dourado Total MS425',
    slug: 'galheteiro-dourado-total-ms425',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Galheteiro Dourado Total MS425 - conjunto completo com galhetas e bandeja produzidas em metal com banho dourado total. Cada galheta possui capacidade de 160ml, ideal para celebrações de médio e grande porte. Design elegante e funcional com acabamento dourado de alta qualidade.',
    shortDescription: 'Galheteiro dourado completo com bandeja MS425',
    images: [
      'https://i.ibb.co/PGY60WSJ/1-principal.jpg',
      'https://i.ibb.co/ZzmBJQMZ/2.jpg',
      'https://i.ibb.co/srj55hW/3.jpg'
    ],
    price: 1950.00,
    specifications: {
      'Modelo': 'MS425',
      'Altura total': '13 cm',
      'Bandeja': '29 x 15,5 cm',
      'Galhetas': '13 x 6,7 cm',
      'Capacidade': '160 ml cada'
    },
    features: [
      'Banho dourado total',
      'Conjunto completo com bandeja',
      'Capacidade ideal 160ml',
      'Design elegante e funcional'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '30',
    name: 'Jarra com Bacia Grande',
    slug: 'jarra-bacia-grande',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Jarra com bacia em tamanho grande, conjunto litúrgico tradicional utilizado para o lavabo das mãos durante as celebrações eucarísticas. Confeccionada em metal nobre com acabamento refinado, oferece durabilidade e elegância. Ideal para catedrais e igrejas de grande porte.',
    shortDescription: 'Conjunto jarra com bacia grande para lavabo',
    images: [
      'https://i.ibb.co/gMZj7Ggz/Jarra-com-Bacia-Grande.jpg'
    ],
    price: 4300.00,
    specifications: {
      'Tamanho': 'Grande',
      'Material': 'Metal nobre',
      'Uso': 'Lavabo litúrgico',
      'Conjunto': 'Jarra + Bacia',
      'Acabamento': 'Refinado'
    },
    features: [
      'Tamanho grande para catedrais',
      'Metal nobre de qualidade',
      'Conjunto completo',
      'Acabamento refinado'
    ],
    isNew: false,
    isBestSeller: false
  },
  {
    id: '31',
    name: 'Jarra com Bacia Média',
    slug: 'jarra-bacia-media',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Jarra com bacia em tamanho médio, perfeita para paróquias e igrejas de porte médio. Conjunto litúrgico essencial para o ritual do lavabo durante a Santa Missa. Fabricada em metal de qualidade com acabamento tradicional, combinando funcionalidade e beleza estética.',
    shortDescription: 'Conjunto jarra com bacia média para lavabo',
    images: [
      'https://i.ibb.co/tTp9yKWD/1-principal.jpg'
    ],
    price: 2520.00,
    specifications: {
      'Tamanho': 'Médio',
      'Material': 'Metal de qualidade',
      'Uso': 'Lavabo litúrgico',
      'Conjunto': 'Jarra + Bacia',
      'Acabamento': 'Tradicional'
    },
    features: [
      'Tamanho ideal para paróquias',
      'Metal de qualidade superior',
      'Design tradicional',
      'Funcionalidade garantida'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '32',
    name: 'Jarra com Bacia Pequena',
    slug: 'jarra-bacia-pequena',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Jarra com bacia em tamanho pequeno, ideal para capelas, oratórios e celebrações íntimas. Conjunto compacto mas completo para o ritual do lavabo. Confeccionada em metal com acabamento cuidadoso, mantendo a tradição e solenidade necessárias mesmo em espaços menores.',
    shortDescription: 'Conjunto jarra com bacia pequena para capelas',
    images: [
      'https://i.ibb.co/1Yj6FdBr/Jarra-com-Bacia-pequena.jpg'
    ],
    price: 1750.00,
    specifications: {
      'Tamanho': 'Pequeno',
      'Material': 'Metal com acabamento',
      'Uso': 'Capelas e oratórios',
      'Conjunto': 'Jarra + Bacia',
      'Design': 'Compacto'
    },
    features: [
      'Ideal para capelas',
      'Design compacto',
      'Acabamento cuidadoso',
      'Mantém tradição litúrgica'
    ],
    isNew: false,
    isBestSeller: false
  },
  {
    id: '33',
    name: 'Castiçal 02 – Conjunto Benedito Banho de Ouro',
    slug: 'castical-conjunto-benedito-banho-ouro',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Conjunto Benedito com banho de ouro contendo 6 castiçais banhados a ouro – 02 pequenos, 02 médios e 02 grandes – e uma cruz grande também banhada a ouro. Feito em latão fundido, depois polido e banhado a ouro. Um conjunto resistente e belo para vela de até 7cm de diâmetro. Aconselhamos o uso de velas de fluído.',
    shortDescription: 'Conjunto de 6 castiçais + cruz com banho de ouro',
    images: [
      'https://i.ibb.co/TqmrwgP6/principal.jpg',
      'https://i.ibb.co/jvCQM8tf/4.jpg',
      'https://i.ibb.co/fYjDb431/3.jpg',
      'https://i.ibb.co/r2Z2C0NJ/2.jpg'
    ],
    price: 4400.00,
    specifications: {
      'Conjunto': '6 castiçais + 1 cruz',
      'Material': 'Latão fundido',
      'Acabamento': 'Banho de ouro',
      'Tamanhos': '2 pequenos, 2 médios, 2 grandes',
      'Vela': 'Até 7cm de diâmetro'
    },
    features: [
      'Conjunto completo 6 castiçais + cruz',
      'Latão fundido resistente',
      'Banho de ouro de qualidade',
      'Três tamanhos diferentes'
    ],
    isNew: true,
    isBestSeller: false
  },

  // Hóstias - Com imagens adicionais e novo produto
  {
    id: '20',
    name: 'Hóstias para Comunhão',
    slug: 'hostias-comunhao',
    category: 'Hóstias',
    categorySlug: 'hostias',
    description: 'Hóstias para comunhão confeccionadas seguindo rigorosamente as normas canônicas da Igreja Católica. Produzidas apenas com farinha de trigo puro e água, sem aditivos. Ideais para a celebração da Eucaristia, mantendo a tradição e pureza exigidas pela liturgia.',
    shortDescription: 'Hóstias canônicas para celebração da Eucaristia',
    images: [
      'https://i.ibb.co/C3yxY6rh/Whats-App-Image-2025-08-04-at-15-49-22-1.jpg',
      'https://i.ibb.co/JW9zkwv5/2.jpg',
      'https://i.ibb.co/XfVMpNMG/3.jpg',
      'https://i.ibb.co/yB07wbTF/4.jpg',
      'https://i.ibb.co/MJjC0s2/5.jpg',
      'https://i.ibb.co/N2fjTRPh/6.jpg',
      'https://i.ibb.co/t5sRwKK/7.jpg'
    ],
    variations: [
      {
        type: 'size',
        name: 'Tamanho',
        options: [
          'Tamanho 07 - Pacote com 40',
          'Tamanho 08 - Pacote com 40',
          'Tamanho 09 - Pacote com 20',
          'Tamanho 12 - Pacote com 10',
          'Tamanho 14,5 - Pacote com 10',
          'Tamanho 16 - Pacote com 10'
        ]
      }
    ],
    price: 29.90,
    specifications: {
      'Ingredientes': 'Farinha de trigo puro e água',
      'Conformidade': 'Normas canônicas',
      'Produção': 'Artesanal controlada',
      'Pureza': 'Sem aditivos',
      'Uso': 'Celebração eucarística'
    },
    features: [
      'Seguem normas canônicas',
      'Ingredientes puros',
      'Produção artesanal',
      'Tradição preservada'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '34',
    name: 'Partículas Premium 250g',
    slug: 'particulas-premium-250g',
    category: 'Hóstias',
    categorySlug: 'hostias',
    description: 'Partículas Premium de 250 gramas, confeccionadas com farinha de trigo puro seguindo rigorosamente as normas canônicas. Disponíveis nos tamanhos 3,6mm e 4,0mm, ideais para distribuição da comunhão. Validade de 1 ano, garantindo frescor e qualidade por período prolongado.',
    shortDescription: 'Partículas premium 250g - Validade 1 ano',
    images: [
      'https://i.ibb.co/p6syY60D/hostias-particulas-premium.jpg'
    ],
    price: 38.00,
    specifications: {
      'Peso': '250 gramas',
      'Tamanhos': '3,6mm / 4,0mm',
      'Validade': '1 ano',
      'Material': 'Farinha de trigo puro',
      'Conformidade': 'Normas canônicas'
    },
    features: [
      'Validade estendida de 1 ano',
      'Dois tamanhos disponíveis',
      'Embalagem de 250g',
      'Qualidade premium'
    ],
    isNew: true,
    isBestSeller: false
  },

  // Incensos - Com preços
  {
    id: '21',
    name: 'Incenso Olibanum Importado 100g',
    slug: 'incenso-olibanum-importado-100g',
    category: 'Incensos/Carvão',
    categorySlug: 'incensos',
    description: 'Incenso Olibanum importado de 100 gramas, considerado o mais puro e tradicional dos incensos. Extraído da resina da árvore Boswellia, oferece aroma sagrado e purificador usado há milênios nas celebrações religiosas. Qualidade premium importada.',
    shortDescription: 'Incenso Olibanum puro importado - 100g',
    images: [
      'https://i.ibb.co/PvpJM7YL/Whats-App-Image-2025-08-04-at-15-24-52.jpg'
    ],
    price: 25.00,
    specifications: {
      'Tipo': 'Olibanum puro',
      'Peso': '100 gramas',
      'Origem': 'Importado',
      'Pureza': '100% natural',
      'Tradição': 'Milenar'
    },
    features: [
      'Incenso mais puro e tradicional',
      'Resina de Boswellia',
      'Aroma sagrado autêntico',
      'Qualidade premium importada'
    ],
    isNew: true,
    isBestSeller: true
  },
  {
    id: '22',
    name: 'Incenso Fiori Italiano 100g',
    slug: 'incenso-fiori-italiano-100g',
    category: 'Incensos/Carvão',
    categorySlug: 'incensos',
    description: 'Incenso Fiori italiano de 100 gramas, com fragrância floral delicada e suave. Produzido na Itália seguindo tradições centenárias. Ideal para criar ambiente de paz e contemplação durante orações e celebrações.',
    shortDescription: 'Incenso Fiori italiano com fragrância floral - 100g',
    images: [
      'https://i.ibb.co/h6M1bwy/Incenso-Fiori-Italiano-100g.png'
    ],
    price: 45.00,
    specifications: {
      'Marca': 'Fiori',
      'Origem': 'Itália',
      'Peso': '100 gramas',
      'Fragrância': 'Floral delicada',
      'Tradição': 'Centenária italiana'
    },
    features: [
      'Produção italiana tradicional',
      'Fragrância floral suave',
      'Ambiente de contemplação',
      'Qualidade europeia'
    ],
    isNew: false,
    isBestSeller: false
  },
  {
    id: '23',
    name: 'Incenso Glória Italiano 300g',
    slug: 'incenso-gloria-italiano-300g',
    category: 'Incensos/Carvão',
    categorySlug: 'incensos',
    description: 'Incenso Glória italiano em embalagem de 300 gramas, ideal para uso intensivo em paróquias e comunidades. Aroma clássico e duradouro, produzido na Itália com a qualidade e tradição europeias reconhecidas mundialmente.',
    shortDescription: 'Incenso Glória italiano para uso intensivo - 300g',
    images: [
      'https://i.ibb.co/kgH1mhkL/Whats-App-Image-2025-08-04-at-15-22-22.jpg'
    ],
    price: 198.90,
    specifications: {
      'Marca': 'Glória',
      'Origem': 'Itália',
      'Peso': '300 gramas',
      'Uso': 'Intensivo - paróquias',
      'Aroma': 'Clássico duradouro'
    },
    features: [
      'Embalagem econômica 300g',
      'Ideal para paróquias',
      'Aroma clássico italiano',
      'Uso intensivo'
    ],
    isNew: false,
    isBestSeller: true
  },
  {
    id: '24',
    name: 'Incenso Nero Oro Italiano 100g',
    slug: 'incenso-nero-oro-italiano-100g',
    category: 'Incensos/Carvão',
    categorySlug: 'incensos',
    description: 'Incenso Nero Oro italiano de 100 gramas, blend premium com aroma sofisticado e marcante. A linha "ouro negro" representa o que há de mais refinado na produção italiana de incensos, oferecendo experiência olfativa única.',
    shortDescription: 'Incenso Nero Oro italiano premium - 100g',
    images: [
      'https://i.ibb.co/cc864pf6/Whats-App-Image-2025-08-04-at-15-18-48.jpg'
    ],
    price: 45.00,
    specifications: {
      'Marca': 'Nero Oro',
      'Origem': 'Itália',
      'Peso': '100 gramas',
      'Categoria': 'Premium',
      'Aroma': 'Sofisticado marcante'
    },
    features: [
      'Linha premium "ouro negro"',
      'Aroma sofisticado único',
      'Qualidade italiana superior',
      'Experiência olfativa refinada'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '25',
    name: 'Incenso Vatican Pote 100g',
    slug: 'incenso-vatican-pote-100g',
    category: 'Incensos/Carvão',
    categorySlug: 'incensos',
    description: 'Incenso Vatican em pote de 100 gramas, inspirado nas tradições do Vaticano. Aroma solene e tradicional, acondicionado em pote prático para conservação. Ideal para celebrações importantes e momentos de oração profunda.',
    shortDescription: 'Incenso Vatican tradicional em pote - 100g',
    images: [
      'https://i.ibb.co/rfQGH4Sd/Whats-App-Image-2025-08-04-at-15-15-24.jpg'
    ],
    price: 45.00,
    specifications: {
      'Marca': 'Vatican',
      'Embalagem': 'Pote conservador',
      'Peso': '100 gramas',
      'Inspiração': 'Tradições vaticanas',
      'Aroma': 'Solene tradicional'
    },
    features: [
      'Inspirado no Vaticano',
      'Pote prático conservador',
      'Aroma solene tradicional',
      'Para celebrações importantes'
    ],
    isNew: false,
    isBestSeller: true
  },
  // Novo produto: Carvão Litúrgico
  {
    id: '35',
    name: 'Carvão Litúrgico',
    slug: 'carvao-liturgico',
    category: 'Incensos/Carvão',
    categorySlug: 'incensos',
    description: 'Carvão litúrgico de alta qualidade, especialmente desenvolvido para uso em celebrações religiosas. Produzido com matéria-prima selecionada, oferece combustão uniforme e duradoura, ideal para queima de incenso durante as cerimônias. Acende facilmente e mantém brasa constante, garantindo incensação perfeita durante toda a celebração.',
    shortDescription: 'Carvão litúrgico para queima de incenso',
    images: [
      'https://i.ibb.co/SXZ4jhSF/1-imagem-principal.jpg',
      'https://i.ibb.co/Tq4K5QgJ/2.jpg',
      'https://i.ibb.co/XxgqgF2m/3.jpg',
      'https://i.ibb.co/sdXMw2pd/4.jpg'
    ],
    price: 59.90,
    specifications: {
      'Tipo': 'Carvão litúrgico',
      'Combustão': 'Uniforme e duradoura',
      'Uso': 'Queima de incenso',
      'Qualidade': 'Matéria-prima selecionada',
      'Acendimento': 'Fácil e rápido'
    },
    features: [
      'Combustão uniforme',
      'Acendimento fácil',
      'Brasa duradoura',
      'Ideal para incensação'
    ],
    isNew: true,
    isBestSeller: false
  },

  // Novos produtos - Categoria Velas
  {
    id: '36',
    name: 'Kit com 10 unidades de velas brancas 7 dias com imagens de Santos Católicos',
    slug: 'kit-velas-brancas-7-dias-santos',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Kit com 10 velas votivas de 260 gramas brancas com imagens de Santos Católicos. Velas fabricadas com 100% parafina pura e pavio de algodão. Duração estimada de 7 dias por vela, podendo variar devido a condições ambientais como vento, recipiente, umidade e temperatura. É importante que estas velas sejam acesas em recipiente adequado para velas de 7 dias para protegê-las do vento.',
    shortDescription: 'Kit 10 velas votivas brancas 7 dias com Santos',
    images: [
      'https://i.ibb.co/tPZLYNFM/Kit-velas.jpg'
    ],
    price: 80.00,
    specifications: {
      'Composição': '100% Parafina e Pavio de Algodão',
      'Peso por vela': '260 gramas',
      'Duração': '7 dias (estimativa)',
      'Quantidade': '10 unidades',
      'Cor': 'Branca',
      'Decoração': 'Imagens de Santos Católicos'
    },
    features: [
      '100% parafina pura',
      'Pavio de algodão',
      'Duração de 7 dias por vela',
      'Imagens de Santos Católicos',
      'Kit com 10 unidades'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '37',
    name: 'Vela Palito que não pinga - Pacote c/ 100',
    slug: 'vela-palito-nao-pinga-100-unidades',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Velas palito feitas com material de qualidade em parafina pura. Ideais para uso em residências, paróquias ou comunidades em procissões. Mantidas num ângulo máximo de 45º não pingam no chão, pois sua parafina evapora antes que possa derramar. Perfeitas para procissões e celebrações religiosas.',
    shortDescription: 'Velas palito que não pingam - 100 unidades',
    images: [
      'https://i.ibb.co/sdCRN3T4/velas-palito-pt1.jpg',
      'https://i.ibb.co/3HMVccV/velas-palito-pt2.jpg',
      'https://i.ibb.co/fdkkpTKV/velas-palito-pt3.jpg'
    ],
    price: 59.50,
    specifications: {
      'Comprimento': '180mm',
      'Diâmetro': '6mm',
      'Material': 'Parafina pura',
      'Quantidade': '100 unidades',
      'Característica': 'Não pinga até 45°'
    },
    features: [
      'Parafina pura de qualidade',
      'Não pinga até 45°',
      'Ideal para procissões',
      'Pacote com 100 unidades',
      'Parafina evapora antes de derramar'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '38',
    name: 'Caixa com 120 velas Recháud (Velas Lamparinas)',
    slug: 'caixa-120-velas-rechaud-lamparinas',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Caixa com 120 velas Recháud, também conhecidas como Velas Lamparinas. Muito utilizadas em aromatizadores de ambientes, onde a vela deve ser colocada em suporte apropriado. Ideais para momentos de oração, meditação e conexão, também podem ser usadas para decoração de ambientes, deixando o local aconchegante e agradável. Tempo de queima de 4 a 6 horas no suporte apropriado.',
    shortDescription: 'Caixa 120 velas Recháud/Lamparinas coloridas',
    images: [
      'https://i.ibb.co/7tjvnnvg/Vela-Lamparina-1.jpg',
      'https://i.ibb.co/1fvC2kW1/Vela-lamparina-2.jpg'
    ],
    variations: [
      {
        type: 'color',
        name: 'Cor',
        options: ['Vermelha', 'Amarela', 'Verde', 'Branca', 'Rosa', 'Azul', 'Roxo']
      }
    ],
    price: 105.00,
    specifications: {
      'Composição': '100% Parafina, Pavio, Anelina',
      'Diâmetro': '3,5 cm',
      'Altura': '2 cm',
      'Quantidade': '120 unidades',
      'Tempo de queima': '4 a 6 horas (suporte apropriado)'
    },
    features: [
      'Ideal para aromatizadores',
      'Momentos de oração e meditação',
      'Decoração de ambientes',
      'Queima de 4 a 6 horas',
      'Disponível em 7 cores'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '39',
    name: 'Velas 3 dias caixa com 60 velas',
    slug: 'velas-3-dias-caixa-60-unidades',
    category: 'Velas',
    categorySlug: 'velas',
    description: 'Velas de 3 dias coloridas, fundamentais na espiritualidade e religiões para realização de pedidos, orações e agradecimentos. Ao acender uma vela, você acende também uma intenção. Podem ser acesas em qualquer ambiente da casa. Feitas com parafina pura, pavio e celofane, com peso aproximado de 130 gramas cada.',
    shortDescription: 'Velas 3 dias coloridas - 60 unidades',
    images: [
      'https://i.ibb.co/Tqc345RR/Vela-3-dias.jpg',
      'https://i.ibb.co/XkyqftZ0/Vela-3-dias-pt2.jpg',
      'https://i.ibb.co/0Vz1xVFY/Vela-3-dias-pt3.jpg'
    ],
    variations: [
      {
        type: 'color',
        name: 'Cor',
        options: ['Branco', 'Amarelo', 'Rosa', 'Roxo', 'Verde', 'Vermelho']
      }
    ],
    price: 240.00,
    specifications: {
      'Material': 'Parafina pura, pavio, celofane',
      'Altura': '7,5 cm',
      'Diâmetro': '5 cm',
      'Peso': 'Aproximadamente 130g cada',
      'Duração': '3 dias',
      'Quantidade': '60 unidades'
    },
    features: [
      'Duração de 3 dias',
      'Parafina pura',
      'Ideal para orações e pedidos',
      'Disponível em 6 cores',
      'Caixa com 60 unidades'
    ],
    isNew: true,
    isBestSeller: false
  },

  // Novos produtos - Categoria Metais
  {
    id: '40',
    name: 'Ostensório Stella',
    slug: 'ostensorio-stella',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Ostensório Stella italiano em latão com banho de ouro, uma peça de destaque na liturgia. Com altura de 69 cm, é um ostensório médio mas imponente. Ornado com pedras e estrelas nas extremidades, oferece uma aparência elegante com acabamento brilhante que simula o ouro sólido. Este material é durável e mantém o acabamento dourado por um longo período.',
    shortDescription: 'Ostensório Stella italiano com banho de ouro',
    images: [
      'https://i.ibb.co/PZCwqqKG/2.jpg'
    ],
    price: 7980.00,
    specifications: {
      'Material': 'Latão com banho de ouro',
      'Altura': '69cm',
      'Diâmetro da raiada': '35cm',
      'Diâmetro da hóstia': '8cm',
      'Detalhes': 'Ornado com pedras e estrelas',
      'Origem': 'Itália'
    },
    features: [
      'Produzido na Itália',
      'Latão com banho de ouro',
      'Ornado com pedras e estrelas',
      'Acabamento elegante e durável',
      'Peça de destaque litúrgico'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '41',
    name: 'Âmbula e Cálice 1119 – Giallo',
    slug: 'ambula-calice-1119-giallo',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Maravilhoso conjunto italiano Giallo. Cálice litúrgico italiano confeccionado em latão polido e banhado a ouro 24k. Destaca-se pelo esmalte amarelo que realça sua beleza e pela cruz delicadamente inserida na base. Pedras adornam a coluna, acrescentando sofisticação. Âmbula produzida em liga metálica com banho de ouro esmaltado amarelo. Uma peça moderna e única, ideal para celebrações especiais.',
    shortDescription: 'Conjunto italiano Âmbula e Cálice Giallo',
    images: [
      'https://i.ibb.co/wNNtzcxH/3.jpg',
      'https://i.ibb.co/GvYgnNx0/4.jpg'
    ],
    price: 3495.00,
    specifications: {
      'Material': 'Latão banhado a ouro 24k',
      'Altura do Cálice': '23 cm',
      'Diâmetro da Copa': '10 cm',
      'Diâmetro da Base': '12,5 cm',
      'Altura da Âmbula': '25 cm',
      'Capacidade': '250 partículas',
      'Origem': 'Itália'
    },
    features: [
      'Conjunto italiano completo',
      'Banho de ouro 24k',
      'Esmalte amarelo elegante',
      'Cruz delicada na base',
      'Pedras na coluna do cálice'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '42',
    name: 'Âmbula e Cálice Bianco 1114',
    slug: 'ambula-calice-bianco-1114',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Âmbula e cálice litúrgicos italianos, confeccionados em latão polido e banhados a ouro 24k. Estas peças se destacam pelo esmalte que as embeleza e pela cruz delicadamente inserida na tampa da âmbula e na base do cálice, agregando um toque de reverência e elegância. Uma preciosidade em estilo moderno e único. Capacidade de 150 partículas de 3,3 cm.',
    shortDescription: 'Conjunto italiano Âmbula e Cálice Bianco',
    images: [
      'https://i.ibb.co/KpV1XfDF/5.jpg',
      'https://i.ibb.co/cX37vhsn/6.jpg',
      'https://i.ibb.co/bj78F4Bk/7.jpg',
      'https://i.ibb.co/qYdWqhWW/8.jpg',
      'https://i.ibb.co/GQk1d3GL/9.jpg'
    ],
    variations: [
      {
        type: 'color',
        name: 'Cor',
        options: ['Roxo', 'Branco']
      }
    ],
    price: 3420.00,
    specifications: {
      'Material': 'Latão banhado a ouro 24k',
      'Altura': '23 cm',
      'Diâmetro da Copa': '10 cm',
      'Diâmetro da Base': '12,5 cm',
      'Capacidade': '150 partículas de 3,3 cm',
      'Origem': 'Itália'
    },
    features: [
      'Conjunto italiano completo',
      'Banho de ouro 24k',
      'Esmalte elegante',
      'Cruz delicada inserida',
      'Estilo moderno e único'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '43',
    name: 'Âmbula e Cálice Bianco 1117',
    slug: 'ambula-calice-bianco-1117',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Âmbula e cálice litúrgicos italianos, confeccionados em latão polido e banhados a ouro 24k. Estas peças se destacam pelo esmalte branco que as embeleza e pela cruz delicadamente inserida na tampa da âmbula e na base do cálice, agregando um toque de reverência e elegância. Uma preciosidade em estilo moderno e único. Capacidade de 200 partículas de 3,3cm. NÃO ACOMPANHA PATENA.',
    shortDescription: 'Conjunto italiano Âmbula e Cálice Bianco 1117',
    images: [
      'https://i.ibb.co/q3J4065z/10.jpg'
    ],
    price: 3890.00,
    specifications: {
      'Material': 'Latão banhado a ouro 24k',
      'Altura da Âmbula': '25 cm',
      'Base da Âmbula': '12 cm (diâmetro)',
      'Copa da Âmbula': '12,5 cm (diâmetro)',
      'Altura do Cálice': '26 cm',
      'Base do Cálice': '16 cm (diâmetro)',
      'Copa do Cálice': '11 cm (diâmetro)',
      'Capacidade': '200 partículas de 3,3cm'
    },
    features: [
      'Conjunto italiano completo',
      'Banho de ouro 24k',
      'Esmalte branco elegante',
      'Cruz delicada inserida',
      'Capacidade para 200 partículas'
    ],
    isNew: true,
    isBestSeller: false
  },
  {
    id: '44',
    name: 'Naveta 718',
    slug: 'naveta-718',
    category: 'Metais',
    categorySlug: 'metais',
    description: 'Naveta italiana de alta qualidade, disponível em acabamento dourado e prateado. Acompanha colher para manuseio do incenso. A Clero Brasil oferece garantia contra defeitos de fabricação e galvanoplastia. A conservação dos metais litúrgicos varia conforme diversos fatores. Para conservação adequada: limpe após o uso com flanela seca, evite produtos abrasivos e guarde em local seco.',
    shortDescription: 'Naveta italiana com colher incluída',
    images: [
      'https://i.ibb.co/YBJnm2tt/naveta-pt1.jpg',
      'https://i.ibb.co/23DfhVJf/naveta-pt2.jpg',
      'https://i.ibb.co/CKb8Jz99/naveta-pt3.jpg'
    ],
    variations: [
      {
        type: 'color',
        name: 'Acabamento',
        options: ['Dourado', 'Prata']
      }
    ],
    pricing: {
      'Dourado': 798.00,
      'Prata': 600.00
    },
    specifications: {
      'Altura': '7,5cm',
      'Comprimento': '14cm',
      'Origem': 'Itália',
      'Inclui': 'Colher',
      'Garantia': 'Contra defeitos de fabricação'
    },
    features: [
      'Produção italiana',
      'Acompanha colher',
      'Disponível em 2 acabamentos',
      'Garantia contra defeitos',
      'Alta qualidade'
    ],
    isNew: true,
    isBestSeller: false
  }
];

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter(product => product.categorySlug === categorySlug);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(product => product.slug === slug);
};

export const getNewProducts = (): Product[] => {
  return products.filter(product => product.isNew).slice(0, 3);
};

export const getBestSellers = (): Product[] => {
  return products.filter(product => product.isBestSeller);
};

export const getRelatedProducts = (currentProduct: Product): Product[] => {
  return products
    .filter(product => 
      product.categorySlug === currentProduct.categorySlug && 
      product.id !== currentProduct.id
    )
    .slice(0, 4);
};