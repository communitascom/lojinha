/* ============================================================
   LOJINHA — configuração e produtos
   É só este arquivo que você edita no dia a dia.
   ============================================================ */

window.LOJINHA = {
  CONFIG: {
    nome: "Lojinha da Casa",
    chamada: "Coisas boas da nossa casa procurando um novo lar.",
    whatsapp: "5519981812369", // DDI + DDD + número, só dígitos
    encerraEm: "2026-12-20", // AAAA-MM-DD — deixe "" para não mostrar prazo
    retirada: "Retirada em casa",
    envio: "Envio a combinar",
    pagamento: "Pix ou dinheiro na retirada",
  },

  /* Categorias que aparecem nos filtros (a ordem aqui é a ordem na tela) */
  CATEGORIAS: {
    moveis: "Móveis",
    iluminacao: "Iluminação",
    decoracao: "Decoração",
    cozinha: "Cozinha",
    eletronicos: "Eletrônicos",
    infantil: "Infantil",
  },

  /* Etiquetas de condição (a etiqueta colorida de cada produto) */
  CONDICOES: {
    novo: "Novo na caixa",
    testado: "Só testado",
    usado: "Usado · perfeito estado",
  },

  /* Cada produto:
     id          → vira o link do produto (sem espaço nem acento)
     status      → "disponivel" | "reservado" | "vendido"
     fotos       → lista de arquivos, ex.: ["fotos/aparador-1.jpg", "fotos/aparador-2.jpg"]
                   (enquanto não tiver foto, um número mostra imagens de exemplo)
     preco       → valor em reais; null mostra "Preço a combinar"
     condicao    → opcional: "novo" | "testado" | "usado" (etiqueta colorida)
     quantidade  → opcional: mais de uma unidade igual. São vendidas juntas,
                   então o preco é o do conjunto (precoNovo segue por unidade)
     precoNovo   → opcional: quanto custa novo na loja
     referencia  → opcional: link do produto original na loja                      */
  PRODUTOS: [
    /* ---------- PRODUTOS DE VERDADE ---------- */
    {
      id: "banqueta-sela",
      nome: "Banqueta alta Sela eucalipto e preto",
      categoria: "moveis",
      preco: null, // TODO: definir o preço (enquanto isso aparece "Preço a combinar")
      precoNovo: 709.9,
      quantidade: 2,
      status: "disponivel",
      medidas: "L 46 × P 28,5 × A 74 cm",
      condicao: "usado",
      estado: "Usado, em perfeito estado, sem nenhuma marca",
      marca: "Tok&Stok · design Flávia Pagotti Silva",
      descricao:
        "Banqueta alta em eucalipto maciço com assento preto. Dá para sentar do jeito tradicional ou montado, como numa sela. Boa para bancada de cozinha ou bar. Suporta até 105 kg.",
      fotos: [
        "fotos/banqueta-sela-1.jpg",
        "fotos/banqueta-sela-2.jpg",
        "fotos/banqueta-sela-3.jpg",
      ],
      fotosDaLoja: true, // tire esta linha quando trocar pelas fotos de vocês
      referencia: { texto: "Ver o produto novo na Tok&Stok", url: "https://www.tokstok.com.br/banco-alto-eucalipto-preto-sela/p" },
    },
    {
      id: "cadeira-easy-wood",
      nome: "Cadeira Easy Wood faia e branco",
      categoria: "moveis",
      preco: null, // TODO: definir o preço
      precoNovo: 179.9,
      status: "disponivel",
      medidas: "L 46 × P 55 × A 80 cm",
      condicao: "usado",
      estado: "Usado, em perfeito estado, sem nenhuma marca",
      marca: "Tok&Stok",
      descricao:
        "Cadeira de cozinha com assento e encosto brancos em polipropileno e pés em faia maciça com travas de aço. Desenho inspirado no clássico dos Eames.",
      fotos: [
        "fotos/cadeira-easy-wood-1.png",
        "fotos/cadeira-easy-wood-2.png",
        "fotos/cadeira-easy-wood-3.png",
        "fotos/cadeira-easy-wood-4.png",
        "fotos/cadeira-easy-wood-5.png",
      ],
      fotosDaLoja: true, // tire esta linha quando trocar pelas fotos de vocês
      referencia: { texto: "Ver o produto na Tok&Stok", url: "https://www.tokstok.com.br/de-cozinha-easy-wood-faia-branco-cadeira/p" },
    },
    {
      id: "cadeira-jacobsen-cinza",
      nome: "Cadeira Jacobsen cinza com base preta",
      categoria: "moveis",
      preco: null, // TODO: definir o preço
      precoNovo: 167.4, // o kit com 2 custa R$ 334,80 novo
      quantidade: 3,
      status: "disponivel",
      medidas: "L 50 × P 50 × A 82 cm · assento a 46,5 cm",
      estado: "", // TODO: descrever o estado de conservação
      descricao:
        "Cadeira de jantar modelo Jacobsen, com assento curvo em polipropileno cinza e base de ferro preta. Suporta até 110 kg.",
      fotos: [
        "fotos/cadeira-jacobsen-cinza-1.jpg",
        "fotos/cadeira-jacobsen-cinza-2.jpg",
        "fotos/cadeira-jacobsen-cinza-3.jpg",
        "fotos/cadeira-jacobsen-cinza-4.jpg",
        "fotos/cadeira-jacobsen-cinza-5.jpg",
      ],
      fotosDaLoja: true, // tire esta linha quando trocar pelas fotos de vocês
      referencia: {
        texto: "Ver o produto novo na MadeiraMadeira",
        url: "https://www.madeiramadeira.com.br/kit-2-cadeiras-jacobsen-polipropileno-sala-jantar-base-preto-cinza-239143941.html",
      },
    },

    {
      id: "grill-oster-ogrl230",
      nome: "Mini grill Oster OGRL230 2 em 1, inox",
      categoria: "cozinha",
      preco: null, // TODO: definir o preço
      status: "disponivel",
      medidas: "1000 W", // TODO: confirmar a voltagem (127 V ou 220 V) na etiqueta
      condicao: "novo",
      estado: "Novo, nunca usado, na caixa original",
      marca: "Oster",
      descricao:
        "Mini grill e sanduicheira em inox com chapas antiaderentes, uma lisa e outra ondulada. Abre 180°, então dá para usar aberta ou fechada.",
      fotos: [
        "fotos/grill-oster-ogrl230-loja-1.jpg",
        "fotos/grill-oster-ogrl230-loja-2.jpg",
        "fotos/grill-oster-ogrl230-loja-3.jpg",
        "fotos/grill-oster-ogrl230-loja-4.jpg",
        "fotos/grill-oster-ogrl230-loja-5.jpg",
        "fotos/grill-oster-ogrl230-loja-6.jpg",
        "fotos/grill-oster-ogrl230-1.jpg",
        "fotos/grill-oster-ogrl230-2.jpg",
      ],
      fotosDaLoja: 6, // as 6 primeiras são do site da loja; as demais são de vocês
      referencia: {
        texto: "Ver o produto novo na Casas Bahia",
        url: "https://www.casasbahia.com.br/mini-grill-eletrico-oster-ogrl230-2-em-1-com-abertura-180-inox/p/55067062",
      },
    },


    {
      id: "purificador-electrolux-pe15p",
      nome: "Purificador de água Electrolux PE15P",
      categoria: "cozinha",
      preco: null, // TODO: definir o preço
      precoNovo: 484.99,
      status: "disponivel",
      medidas: "L 18 × P 42,2 × A 36,4 cm · 2,8 kg · bivolt (127/220 V)",
      condicao: "testado",
      estado: "Só foi ligado para testar, nunca entrou em uso",
      marca: "Electrolux",
      descricao:
        "Purificador com três temperaturas de água: gelada, fria e natural. Filtro de carvão ativado que reduz o cloro, com aviso luminoso na hora de trocar o refil. Compacto, cabe em bancada pequena.",
      fotos: [
        "fotos/purificador-electrolux-pe15p-1.jpg",
        "fotos/purificador-electrolux-pe15p-2.jpg",
        "fotos/purificador-electrolux-pe15p-3.jpg",
        "fotos/purificador-electrolux-pe15p-4.jpg",
        "fotos/purificador-electrolux-pe15p-5.jpg",
        "fotos/purificador-electrolux-pe15p-6.jpg",
        "fotos/purificador-electrolux-pe15p-7.jpg",
      ],
      fotosDaLoja: 5, // tire esta linha quando trocar pelas fotos de vocês
      referencia: { texto: "Ver o produto novo na Amazon", url: "https://www.amazon.com.br/dp/B0D6LTDPYB" },
    },

    {
      id: "imac-21-2010",
      nome: 'iMac 21,5" 2010',
      categoria: "eletronicos",
      preco: null, // TODO: definir o preço
      status: "disponivel",
      condicao: "usado",
      medidas: 'Tela de 21,5" · L 52,8 × A 45,1 cm',
      estado: "", // TODO: descrever o estado e a configuração (processador, memória, disco)
      marca: "Apple",
      descricao: "iMac de 21,5 polegadas, modelo 2010, com teclado e mouse. Configuração completa em breve.",
      fotos: 3,
    },
    {
      id: "imac-i3",
      nome: "iMac Core i3",
      categoria: "eletronicos",
      preco: null, // TODO: definir o preço
      status: "disponivel",
      condicao: "usado",
      medidas: "", // TODO: tamanho da tela
      estado: "", // TODO: descrever o estado e a configuração (ano, memória, disco)
      marca: "Apple",
      descricao: "iMac com processador Intel Core i3. Configuração completa em breve.",
      fotos: 3,
    },

    /* ---------- EXEMPLOS (apagar quando os produtos de verdade entrarem) ---------- */
    {
      id: "aparador-de-madeira",
      nome: "Aparador de madeira freijó",
      categoria: "moveis",
      preco: 650,
      precoNovo: 1890,
      status: "disponivel",
      medidas: "L 120 × P 40 × A 78 cm",
      estado: "Muito bom — pequena marca de uso no tampo",
      marca: "Marcenaria sob medida",
      descricao:
        "Aparador com duas gavetas e prateleira inferior. Madeira freijó maciça, puxadores embutidos. Ficava no hall de entrada.",
      fotos: 4,
      referencia: { texto: "Ver modelo parecido na loja", url: "https://example.com" },
    },
    {
      id: "poltrona-de-leitura",
      nome: "Poltrona de leitura em linho",
      categoria: "moveis",
      preco: 480,
      precoNovo: 1450,
      status: "disponivel",
      medidas: "L 78 × P 82 × A 90 cm",
      estado: "Bom — tecido sem manchas, pés com leve desgaste",
      marca: "Tok&Stok",
      descricao:
        "Poltrona confortável com estrutura de madeira e estofado em linho cru. Capa do assento removível para lavar.",
      fotos: 3,
    },
    {
      id: "mesa-lateral-redonda",
      nome: "Mesa lateral redonda",
      categoria: "moveis",
      preco: 180,
      status: "reservado",
      medidas: "Ø 45 × A 55 cm",
      estado: "Muito bom",
      descricao: "Mesa lateral com tampo laqueado branco e pés palito em madeira.",
      fotos: 2,
    },
    {
      id: "estante-modular",
      nome: "Estante modular 5 prateleiras",
      categoria: "moveis",
      preco: 390,
      precoNovo: 990,
      status: "disponivel",
      medidas: "L 90 × P 30 × A 180 cm",
      estado: "Bom — algumas marcas nas laterais",
      descricao: "Estante em aço preto e prateleiras de MDF amadeirado. Desmonta para o transporte.",
      fotos: 3,
    },
    {
      id: "luminaria-de-piso",
      nome: "Luminária de piso articulada",
      categoria: "iluminacao",
      preco: 220,
      precoNovo: 560,
      status: "disponivel",
      medidas: "A 160 cm · base Ø 25 cm",
      estado: "Muito bom — acompanha lâmpada LED",
      descricao: "Luminária preta fosca com haste articulada, ótima para canto de leitura. Bivolt.",
      fotos: 3,
    },
    {
      id: "pendente-de-vidro",
      nome: "Pendente de vidro fumê",
      categoria: "iluminacao",
      preco: 140,
      status: "vendido",
      medidas: "Ø 22 × A 28 cm · fio 1,5 m",
      estado: "Muito bom",
      descricao: "Pendente em vidro soprado fumê com soquete dourado.",
      fotos: 2,
    },
    {
      id: "espelho-redondo",
      nome: "Espelho redondo com moldura",
      categoria: "decoracao",
      preco: 160,
      precoNovo: 420,
      status: "disponivel",
      medidas: "Ø 70 cm",
      estado: "Perfeito",
      descricao: "Espelho com moldura fina em metal preto e alça de couro para pendurar.",
      fotos: 2,
    },
    {
      id: "vaso-de-ceramica",
      nome: "Vaso de cerâmica artesanal",
      categoria: "decoracao",
      preco: 85,
      status: "disponivel",
      medidas: "Ø 18 × A 32 cm",
      estado: "Perfeito",
      descricao: "Vaso em cerâmica esmaltada off-white, feito à mão.",
      fotos: 2,
    },
    {
      id: "tapete-de-la",
      nome: "Tapete de lã 2 × 1,5 m",
      categoria: "decoracao",
      preco: 520,
      precoNovo: 1600,
      status: "disponivel",
      medidas: "200 × 150 cm",
      estado: "Bom — lavado recentemente",
      descricao: "Tapete de lã natural em tom cru com textura em relevo. Casa sem pets.",
      fotos: 3,
    },
    {
      id: "jogo-de-panelas",
      nome: "Jogo de panelas inox, 5 peças",
      categoria: "cozinha",
      preco: 260,
      precoNovo: 690,
      status: "disponivel",
      medidas: "16, 18, 20, 24 cm + frigideira 26 cm",
      estado: "Muito bom — fundo triplo, todas com tampa",
      marca: "Tramontina",
      descricao: "Jogo completo em aço inox com fundo triplo. Funciona em indução.",
      fotos: 3,
    },
    {
      id: "cafeteira-italiana",
      nome: "Cafeteira italiana 6 xícaras",
      categoria: "cozinha",
      preco: 70,
      status: "disponivel",
      medidas: "A 20 cm",
      estado: "Muito bom — borracha nova",
      marca: "Bialetti",
      descricao: "Moka clássica em alumínio, 6 xícaras.",
      fotos: 2,
    },
    {
      id: "monitor-27",
      nome: 'Monitor 27" Full HD',
      categoria: "eletronicos",
      preco: 540,
      precoNovo: 1100,
      status: "disponivel",
      medidas: "61 × 46 cm com a base",
      estado: "Perfeito — com caixa e cabos",
      marca: "LG",
      descricao: "Monitor IPS de 27 polegadas, HDMI e DisplayPort. Usado em home office por 2 anos.",
      fotos: 3,
    },
    {
      id: "caixa-de-som",
      nome: "Caixa de som bluetooth",
      categoria: "eletronicos",
      preco: 190,
      status: "reservado",
      medidas: "18 × 7 × 7 cm",
      estado: "Bom — bateria dura cerca de 8 h",
      marca: "JBL",
      descricao: "Caixa portátil à prova d'água, com cabo de carga.",
      fotos: 2,
    },
    {
      id: "cadeirao-de-alimentacao",
      nome: "Cadeirão de alimentação",
      categoria: "infantil",
      preco: 210,
      precoNovo: 650,
      status: "disponivel",
      medidas: "L 55 × P 60 × A 95 cm",
      estado: "Muito bom — bandeja removível",
      descricao: "Cadeirão em madeira e plástico, com cinto de 5 pontos. Regulagem de altura.",
      fotos: 3,
    },
    {
      id: "blocos-de-montar",
      nome: "Blocos de montar em madeira",
      categoria: "infantil",
      preco: 60,
      status: "disponivel",
      medidas: "50 peças · caixa 30 × 20 cm",
      estado: "Bom — completo",
      descricao: "Conjunto de blocos coloridos de madeira, a partir de 2 anos.",
      fotos: 2,
    },
  ],
};
