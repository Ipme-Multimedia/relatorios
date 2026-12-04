window.PAINEL = {
  cliente: "Badio Porto",
  logo: "img/logo-cliente.png",
  gestor: { nome: "Hugo dos Santos", tel: "913 954 729", email: "hugo.santos@iniciativapme.pt" },
  // o Badio Porto reserva pelo sistema de reservas, por isso não há separador de pedidos do site
  separadores: ["resumo", "objetivos", "redes", "anuncios"],
  graficoTitulo: "Visualizações no Instagram, mês a mês",
  graficoFmt: function (v) { return Math.round(v / 1000) + " mil"; },
  // meses da estratégia, para o gráfico de evolução
  serie: [["2026-10","out"],["2026-11","nov"],["2026-12","dez"],["2027-01","jan"],["2027-02","fev"],["2027-03","mar"],["2027-04","abr"]],
  meses: [
    {
      id: "2026-11",
      nome: "Novembro 2026",
      anterior: "outubro",
      nota: "Mês 1 da estratégia · comparado com outubro",
      atualizado: "04/12/2026",
      grafico: 50049,

      resumo: {
        destaque: { k: "Alcance sem anúncios no Instagram", n: "15 368", t: "mais do dobro de outubro",
          sub: "Em outubro, os anúncios das noites com DJ levaram o Instagram a muita gente nova e terminaram no fim do mês, por isso alguns números baixam. Sem esse empurrão, o Instagram cresceu sozinho, e o reel do manager foi a melhor publicação desde a casa nova." },
        cartoes: [
          { k: "Taxa de interação", n: "7,2%", t: "no Instagram (outubro: 1,7%)", v: "▲ 5,5 pontos" },
          { k: "Novos seguidores", n: "+219", t: "no Instagram, 7 103 no total", v: "= estável" },
          { k: "Contactos", n: "1 165", t: "direções, cliques no site e chamadas no Google e no Instagram", v: "▼ 16%" },
          { k: "Avaliações novas no Google", n: "+42", t: "a meta é de 10 por mês", v: null }
        ],
        proximoTitulo: "Em dezembro vamos",
        proximo: [
          "Anúncios das luzes e dos concertos dos Aliados no Instagram, no Facebook e no Google, a levar para a reserva",
          "Divulgar a Passagem de Ano, com o menu completo no link do Instagram",
          "Fazer a recolha de dezembro com foco nas pessoas da casa, nos vinhos e no almoço"
        ]
      },

      publicacoes: [
        { img: "img/nov-post-1.jpg", formato: "Reel", titulo: "O manager apresenta a casa", url: "https://www.instagram.com/reel/DfSebMGFu7J/",
          texto: "7 862 pessoas e 476 interações, sem anúncios. Partilhado 169 vezes." },
        { img: "img/nov-post-2.jpg", formato: "Reel", titulo: "Sexta e sábado com DJ", url: "https://www.instagram.com/reel/Df2hlP0jT7x/",
          texto: "1 294 pessoas e 86 interações. As noites voltam a ser o tema mais partilhado." },
        { img: "img/nov-post-3.jpg", formato: "Reel", titulo: "A opinião de quem nos visitou", url: "https://www.instagram.com/reel/DgIjIGOjiZ8/",
          texto: "1 119 pessoas e 56 interações. Uma avaliação real do Google dá confiança." }
      ],

      objetivos: [
        { nome: "Visualizações no Instagram", indicador: "por mês", partida: 88000, atual: 50049, meta: 130000 },
        { nome: "Cliques no link do Instagram", indicador: "caminho para a reserva online", partida: 155, atual: 52, meta: 220 },
        { nome: "Seguidores no Instagram", indicador: "total de seguidores", partida: 6780, atual: 7103, meta: 7500 },
        { nome: "Avaliações novas no Google", indicador: "por mês", partida: 0, atual: 42, meta: 10 }
      ],
      objetivosNota: "Mês 1 de 6. As visualizações e os cliques no link baixaram porque em outubro havia anúncios a correr no Instagram, e em novembro a campanha de Natal correu sobretudo no Facebook. Em dezembro voltamos a ter anúncios no Instagram, com as luzes e os concertos dos Aliados. As reservas depois das 21h e ao almoço continuam por medir.",

      redes: [
        { rede: "Instagram", conta: "@badioporto", linhas: [
          ["Alcance sem anúncios", "15 368", "▲ 122%", "soma diária", "outubro: 6 914"],
          ["Alcance com anúncios", "1 578", "▼ 98%", "soma diária", "outubro: 73 369"],
          ["Visualizações", "50 049", "▼ 73%", null, "outubro: 185 179"],
          ["Interações", "1 222", "▼ 12%", "gostos, comentários, partilhas e guardados", "outubro: 1 392"],
          ["Taxa de interação", "7,2%", "▲ 5,5 pontos", null, "outubro: 1,7%"],
          ["Seguidores", "7 103", "= estável", "ganhos no mês", "+219 (out: +222)"],
          ["Visitas ao perfil", "1 708", "▼ 59%", null, "outubro: 4 209"],
          ["Toques em contactos", "117", "▼ 41%", "site, chamar e direções", "outubro: 197"]
        ], nota: "Em outubro, 91% do alcance veio dos anúncios das noites com DJ, que terminaram a 31/10. Sem eles, o alcance das publicações mais do que duplicou." },
        { rede: "Facebook", conta: "Badio Porto", linhas: [
          ["Visualizações sem anúncios", "7 005", "▼ 37%", null, "outubro: 11 076"],
          ["Visualizações com anúncios", "123 674", "▼ 34%", "campanha de Natal", "outubro: 186 337"],
          ["Interações", "3 204", "▼ 63%", null, "outubro: 8 570"],
          ["Seguidores", "5 865", "▼ 85%", "ganhos no mês", "+12 (out: +78)"],
          ["Visitas à página", "671", "▼ 67%", null, "outubro: 2 050"]
        ], nota: "O Facebook depende mais dos anúncios. Em novembro só correu a campanha de Natal." },
        { rede: "Google", conta: "Perfil de Empresa", linhas: [
          ["Vezes que o perfil apareceu", "36 026", "▼ 33%", "pesquisa e mapas", "outubro: 53 871"],
          ["Pedidos de direções", "542", "▼ 21%", null, "outubro: 684"],
          ["Chamadas", "93", "= estável", null, "outubro: 94"],
          ["Cliques no site", "413", "= estável", null, "outubro: 416"],
          ["Novas avaliações", "+42", "▼ 19%", null, "outubro: 52"]
        ], nota: "Novembro é época baixa na Baixa do Porto. As chamadas e os cliques no site mantiveram-se." }
      ],

      anuncios: {
        cartoes: [
          { k: "Investimento", n: "299€", t: "Meta e Google, pago diretamente às plataformas", v: "▲ 18%" },
          { k: "Cliques", n: "2 580", t: "Meta 1 949 e Google 631", v: "▲ 55%" },
          { k: "Chamadas pelo Google", n: "21", t: "a partir dos anúncios", v: "▲ 50%" },
          { k: "Custo por clique na Meta", n: "0,05€", t: "outubro: 0,07€", v: null }
        ],
        campanhas: [
          ["Jantares de Natal · Meta", "1 949 cliques", null, "90,52€", "0,05€ cada"],
          ["Pesquisa Google · onde comer no Porto", "286 cliques", null, "121,69€ · 19 chamadas", "0,43€ cada"],
          ["Google Máximo desempenho · presença local", "345 cliques", null, "86,83€ · 2 chamadas", "0,25€ cada"]
        ],
        aprendemos: [
          "A campanha de Natal trouxe mais cliques do que as campanhas de outubro, com praticamente o mesmo investimento.",
          "No Google, a Pesquisa é a campanha que gera chamadas: 19 das 21.",
          "O clique no Google ficou mais barato: 0,33€, eram 0,40€."
        ],
        vamos: [
          "Anúncios no Instagram e no Facebook para quem vem às luzes e aos concertos dos Aliados, a levar para a reserva",
          "Pesquisa Google reforçada até ao fim do ano, em português, inglês e espanhol",
          "Campanha de Natal até 23/12"
        ],
        nota: "Valores das contas de anúncios da Meta e do Google, só das campanhas do Badio Porto. Os cliques de sites e aplicações parceiros da Meta ficam fora destes números."
      }
    },
    {
      id: "2026-10",
      nome: "Outubro 2026",
      anterior: "setembro",
      nota: "Mês 0 da estratégia · comparado com setembro",
      atualizado: "12/11/2026",
      grafico: 185179,

      resumo: {
        destaque: { k: "Visualizações no Instagram e no Facebook", n: "382 592", t: "mais do triplo de setembro",
          sub: "O mês com mais visibilidade desde a abertura da casa nova. As noites de sexta com DJ foram o conteúdo que mais resultou." },
        cartoes: [
          { k: "Pessoas que nos viram", n: "43 930", t: "no Instagram, nos últimos 28 dias", v: "▲ 941%" },
          { k: "Contactos", n: "1 391", t: "direções, cliques no site e chamadas no Google e no Instagram", v: "= estável" },
          { k: "Novos seguidores", n: "+300", t: "Instagram (+222) e Facebook (+78)", v: "▲ 92%" },
          { k: "Avaliações novas no Google", n: "+40", t: "média de 4,6 em 1 038 opiniões", v: null }
        ],
        proximoTitulo: "Em novembro vamos",
        proximo: [
          "Simplificar o caminho para a reserva, com o link do Instagram direto para a reserva online",
          "Anunciar o almoço e os jantares de Natal só no Instagram e no Facebook",
          "Rever o Perfil do Google e começar a medir as reservas por hora"
        ]
      },

      publicacoes: [
        { img: "img/post-1.jpg", formato: "Reel", titulo: "Sexta à noite com DJ", url: "https://www.instagram.com/reel/DehdmYtFK3o/",
          texto: "1 661 pessoas e 68 interações. Partilhado 17 vezes, com quem queriam trazer." },
        { img: "img/post-2.jpg", formato: "Carrossel", titulo: "Sextas com música", url: "https://www.instagram.com/p/DeOqx9wCJa5/",
          texto: "1 164 pessoas e 39 interações. A novidade com data e hora claras." },
        { img: "img/post-3.jpg", formato: "Reel", titulo: "A noite não tem hora para acabar", url: "https://www.instagram.com/reel/Dey2F-eDYn6/",
          texto: "1 078 pessoas e 59 interações. O mesmo tema na semana seguinte manteve o interesse." }
      ],

      objetivos: [
        { nome: "Visualizações no Instagram", indicador: "por mês", partida: 88000, atual: 185179, meta: 130000 },
        { nome: "Cliques no link do Instagram", indicador: "caminho para a reserva online", partida: 155, atual: 149, meta: 220 },
        { nome: "Seguidores no Instagram", indicador: "total de seguidores", partida: 6780, atual: 6884, meta: 7500 },
        { nome: "Avaliações novas no Google", indicador: "por mês, mantendo a média de 4,6", partida: 0, atual: 40, meta: 10 }
      ],
      objetivosNota: "Objetivos a 6 meses da estratégia de comunicação, que arranca em novembro. As visualizações já passaram a meta, com apoio dos anúncios. Para medir as reservas depois das 21h e ao almoço precisamos do resumo mensal do sistema de reservas.",

      redes: [
        { rede: "Instagram", conta: "@badioporto", linhas: [
          ["Visualizações", "185 179", "▲ 382%", null, "setembro: 38 395"],
          ["Pessoas alcançadas", "43 930", "▲ 941%", "contas diferentes nos últimos 28 dias", "setembro: 4 219"],
          ["Alcance sem anúncios", "6 914", "= estável", "soma diária", "setembro: 6 837"],
          ["Interações", "1 392", "▲ 77%", "gostos, comentários, partilhas e guardados", "setembro: 788"],
          ["Seguidores", "6 884", "▲ 181%", "ganhos no mês", "+222 (set: +79)"],
          ["Visitas ao perfil", "4 209", "▲ 207%", null, "setembro: 1 372"],
          ["Toques em contactos", "197", "▲ 129%", "site, chamar e direções", "setembro: 86"]
        ], nota: "A maior parte do crescimento veio dos anúncios. O alcance sem anúncios manteve-se, e é o que queremos fazer crescer com mais vídeo." },
        { rede: "Facebook", conta: "Badio Porto", linhas: [
          ["Visualizações", "197 413", "▲ 176%", null, "setembro: 71 422"],
          ["Interações", "8 570", "▲ 299%", null, "setembro: 2 147"],
          ["Seguidores", "5 859", "= estável", "ganhos no mês", "+78 (set: +77)"],
          ["Visitas à página", "2 050", "▼ 47%", null, "setembro: 3 894"]
        ] },
        { rede: "Google", conta: "Perfil de Empresa", linhas: [
          ["Visualizações do perfil", "53 871", "▼ 24%", "pesquisa e mapas", "setembro: 71 300"],
          ["Pedidos de direções", "684", "▲ 4%", null, "setembro: 659"],
          ["Chamadas", "94", "▲ 27%", null, "setembro: 74"],
          ["Cliques no site", "416", "▼ 23%", null, "setembro: 542"],
          ["Novas avaliações", "+40", null, "média de 4,6 em 1 038", null]
        ], nota: "Em setembro, a abertura da casa nova trouxe um pico de procura no Google. Mesmo com menos visualizações, as direções e as chamadas subiram." }
      ],

      anuncios: {
        cartoes: [
          { k: "Investimento", n: "91€", t: "pago diretamente à Meta", v: "▲ 53%" },
          { k: "Pessoas alcançadas", n: "47 858", t: "soma das 4 campanhas", v: "▲ 54%" },
          { k: "Cliques", n: "1 268", t: "no Instagram e no Facebook", v: "= estável" },
          { k: "Custo por clique", n: "0,07€", t: "setembro: 0,05€", v: null }
        ],
        campanhas: [
          ["Noites de sexta com DJ · 16/10", "381 cliques", null, "29,93€ · 14 834 pessoas", "0,08€ cada"],
          ["Noites de sexta com DJ · 23/10", "174 cliques", null, "14,98€ · 5 417 pessoas", "0,09€ cada"],
          ["Jantares de Natal · desde 26/10", "398 cliques", null, "16,17€ · 17 497 pessoas", "0,04€ cada"],
          ["DJ à sexta e ao sábado · 30 e 31/10", "315 cliques", null, "29,98€ · 10 110 pessoas", "0,10€ cada"]
        ],
        aprendemos: [
          "Os anúncios das noites com DJ e dos jantares de Natal levaram a casa a muita gente nova, a baixo custo.",
          "Os jantares de Natal tiveram o clique mais barato do mês (0,04€).",
          "Em setembro as campanhas falavam com quem visita a cidade; em outubro passaram a falar com quem vive no Porto."
        ],
        vamos: [
          "Mostrar os anúncios só no Instagram e no Facebook, onde estão os cliques de melhor qualidade",
          "Lançar uma campanha dedicada ao almoço e continuar os jantares de Natal",
          "Levar todos os anúncios diretamente para a reserva"
        ],
        nota: "Valores da conta de anúncios da Meta, só das campanhas do Badio Porto. Os cliques de sites e aplicações parceiros da Meta ficam fora destes números."
      }
    }
  ]
};
