window.PAINEL = {
  cliente: "Just Burel",
  logo: "img/logo-cliente.png",
  gestor: { nome: "Hugo dos Santos", tel: "913 954 729", email: "hugo.santos@iniciativapme.pt" },
  // a Just Burel não recebe pedidos pelo site e os anúncios são acompanhados à parte
  separadores: ["resumo", "objetivos", "redes"],
  graficoTitulo: "Visitas ao perfil no Instagram, mês a mês (meta: 400)",
  // outubro é o mês zero; novembro e dezembro são os meses do novo acompanhamento
  serie: [["2026-10","out"],["2026-11","nov"],["2026-12","dez"]],
  meses: [
    {
      id: "2026-11",
      nome: "Novembro 2026",
      anterior: "outubro",
      nota: "Mês 1 do novo acompanhamento · comparado com outubro",
      atualizado: "04/12/2026",
      grafico: 2895,

      resumo: {
        destaque: { k: "Novos seguidores no Instagram", n: "+1 816", t: "num só mês, sem anúncios (em outubro foram 30)",
          sub: "O vídeo em que o Nuno e a Laura contam a história da família chegou a 35 342 pessoas no Instagram e a 144 666 no Facebook. A conta passou de 3 640 para 5 456 seguidores, e a página do Facebook ganhou mais 1 405." },
        cartoes: [
          { k: "Cliques na loja online", n: "912", t: "pessoas que foram do Instagram para o site (28 em outubro)", v: "▲ 33 vezes mais" },
          { k: "Pessoas que nos viram", n: "35 307", t: "contas diferentes no Instagram, nos últimos 28 dias (1 416 em outubro)", v: "▲ 25 vezes mais" },
          { k: "Visitas ao perfil", n: "2 895", t: "no Instagram, para uma meta de 400 por mês (221 em outubro)", v: "▲ 13 vezes mais" },
          { k: "Partilhas", n: "445", t: "pessoas que enviaram as nossas publicações a alguém (6 em outubro)", v: "▲ 74 vezes mais" }
        ],
        proximoTitulo: "Em dezembro vamos",
        proximo: [
          "Publicar os 4 reels de Natal com a família e a loja, a fechar a 23/12 com «De mão em mão»",
          "Dar as boas-vindas a quem chegou com o vídeo: quem somos, onde estamos e como encomendar",
          "Levar cada sugestão de presente até à loja online ou à loja do Porto, com o caminho claro em todas as publicações"
        ]
      },

      publicacoes: [
        { img: "img/post-4.jpg", formato: "Reel", titulo: "Somos da Covilhã, três gerações de lã", url: "https://www.instagram.com/reel/DgNst7FBuzm/",
          texto: "35 342 pessoas e 3 095 interações no Instagram, 144 666 pessoas no Facebook. 345 partilhas: foram as pessoas que o levaram mais longe." },
        { img: "img/post-5.jpg", formato: "Carrossel", titulo: "Sapatilha Lã Espinha: qual é a sua?", url: "https://www.instagram.com/p/Df14bzyitDb/",
          texto: "1 476 pessoas, 192 interações e 13 seguidores novos. Quatro cores lado a lado e uma pergunta simples." },
        { img: "img/post-6.jpg", formato: "Reel", titulo: "A Laura apresenta a sapatilha e a bota de lã", url: "https://www.instagram.com/reel/Dfpp1ROiFds/",
          texto: "2 573 pessoas, 307 interações e 45 partilhas. Quem conhece as peças a explicá-las." }
      ],

      objetivos: [
        { nome: "Visitas ao perfil", indicador: "no Instagram, por mês", partida: 221, atual: 2895, meta: 400 },
        { nome: "Interações", indicador: "gostos, comentários, partilhas e guardados por mês", partida: 382, atual: 5385, meta: 600 },
        { nome: "Seguidores no Instagram", indicador: "total no fim de dezembro", partida: 3625, atual: 5456, meta: 3750 },
        { nome: "Reels", indicador: "vídeos publicados por mês", partida: 0, atual: 4, meta: 4 }
      ],
      objetivosNota: "Todas as metas foram ultrapassadas em novembro. Já antes do vídeo de 26/11 o Instagram tinha cumprido as metas do mês (435 visitas ao perfil e 913 interações de 1 a 25/11). Um vídeo como este não se repete todos os meses: em dezembro o alcance deve ser mais baixo do que em novembro, mas a conta parte agora de 5 456 seguidores e continuou a crescer (5 663 a 3/12).",

      redes: [
        { rede: "Instagram", conta: "@justburel", linhas: [
          ["Visualizações", "91 334", "▲ 10 vezes", null, "outubro: 8 736"],
          ["Pessoas alcançadas", "35 307", "▲ 25 vezes", "contas diferentes nos últimos 28 dias", "outubro: 1 416"],
          ["Pessoas que ainda não nos seguiam", "34 965", "▲ 42 vezes", "alcance fora dos seguidores", "outubro: 832"],
          ["Interações", "5 385", "▲ 14 vezes", "gostos, comentários, partilhas e guardados", "outubro: 382"],
          ["Seguidores", "5 456", "▲ 50%", "ganhos no mês", "+1 816 (out.: +30)"],
          ["Visitas ao perfil", "2 895", "▲ 13 vezes", null, "outubro: 221"],
          ["Cliques no site", "912", "▲ 33 vezes", null, "outubro: 28"]
        ], nota: "97% dos seguidores novos chegaram depois do vídeo de 26/11. Nos dias 26 e 27/11, 95% de quem viu o vídeo ainda não seguia a Just Burel." },
        { rede: "Facebook", conta: "Just Burel", linhas: [
          ["Visualizações", "202 678", "▲ 38 vezes", "orgânicas", "outubro: 5 372"],
          ["Interações", "9 649", "▲ 34 vezes", null, "outubro: 282"],
          ["Seguidores", "5 832", "▲ 32%", "ganhos no mês", "+1 405 (out.: 0)"],
          ["Visitas à página", "9 492", "▲ 39 vezes", null, "outubro: 243"]
        ], nota: "O vídeo da família chegou a 144 666 pessoas no Facebook e foi partilhado 249 vezes." },
        { rede: "Novos seguidores", conta: "De onde vieram", linhas: [
          ["Portugal", "+1 499", null, "3 em cada 4 novos seguidores", null],
          ["Grande Lisboa", "+403", null, "Lisboa, Cascais, Oeiras e Sintra", null],
          ["Grande Porto", "+199", null, "Porto, Matosinhos e Gaia", null],
          ["Coimbra e Covilhã", "+80", null, null, null],
          ["Brasil", "+96", null, null, null],
          ["França", "+51", null, null, null],
          ["Reino Unido", "+42", null, null, null],
          ["Espanha", "+41", null, null, null],
          ["Suíça", "+32", null, null, null]
        ], nota: "Seguidores do Instagram ganhos entre 25/11 e 3/12 (1 969 no total). O Instagram só mostra os países e as cidades principais, por isso os valores são aproximados." }
      ]
    },
    {
      id: "2026-10",
      nome: "Outubro 2026",
      anterior: "agosto e setembro",
      nota: "Ponto de partida do novo acompanhamento",
      atualizado: "12/11/2026",
      grafico: 221,

      resumo: {
        destaque: { k: "Cliques no site pelo Instagram", n: "28", t: "mais 27% do que em setembro (22)",
          sub: "Outubro foi o primeiro mês sem anúncios desde julho. O Instagram chegou sobretudo a quem já segue a Just Burel, mas mais pessoas seguiram para o site e a conta ganhou 30 seguidores." },
        cartoes: [
          { k: "Pessoas que nos viram", n: "1 416", t: "contas diferentes no Instagram, nos últimos 28 dias", v: null },
          { k: "Interações", n: "382", t: "gostos, comentários, partilhas e guardados no Instagram", v: null },
          { k: "Novos seguidores", n: "+30", t: "no Instagram, que tem agora 3 640", v: "= estável" },
          { k: "Visitas ao perfil", n: "221", t: "no Instagram, com a meta de 400 por mês", v: null }
        ],
        proximoTitulo: "Em novembro vamos",
        proximo: [
          "Publicar 4 reels com a loja e as pessoas, para chegar a quem ainda não segue a Just Burel",
          "Contar a história de cada peça, com um convite claro em cada publicação, em português e inglês",
          "Preparar o Natal com o conteúdo da recolha de 12/11: presentes, envios para a Europa e a família por trás da marca"
        ]
      },

      publicacoes: [
        { img: "img/post-1.jpg", formato: "Fotografia", titulo: "Sapatilhas em burel", url: "https://www.instagram.com/p/De9LczTCK6I/",
          texto: "489 pessoas e 33 interações, o dobro da média do mês. Uma peça concreta e reconhecível chega a mais gente." },
        { img: "img/post-2.jpg", formato: "Fotografia", titulo: "Chapéu em burel", url: "https://www.instagram.com/p/De1WM2RlaTm/",
          texto: "194 pessoas e 30 interações: 15% de quem viu reagiu, a melhor taxa do mês." },
        { img: "img/post-3.jpg", formato: "Fotografia · Facebook", rede: "Facebook", titulo: "O charme dos tons naturais", url: "https://www.facebook.com/113748150746838/posts/1395627762558864",
          texto: "652 visualizações e 438 pessoas no Facebook, a publicação mais vista da página." }
      ],

      objetivos: [
        { nome: "Visitas ao perfil", indicador: "no Instagram, por mês", partida: 221, atual: 221, meta: 400 },
        { nome: "Interações", indicador: "gostos, comentários, partilhas e guardados por mês", partida: 382, atual: 382, meta: 600 },
        { nome: "Seguidores no Instagram", indicador: "total no fim de dezembro", partida: 3625, atual: 3640, meta: 3750 },
        { nome: "Reels", indicador: "vídeos publicados por mês", partida: 0, atual: 0, meta: 4 }
      ],
      objetivosNota: "Metas combinadas para novembro e dezembro. Outubro é o ponto de partida, por isso as barras começam a encher a partir de novembro. Os seguidores contam desde 16/10 (3 625): para chegar aos 3 750, a conta precisa de cerca de 55 seguidores por mês. Novembro tem os 4 reels agendados.",

      redes: [
        { rede: "Instagram", conta: "@justburel", linhas: [
          ["Visualizações", "8 736", null, null, "set.*: 32 894 · ago.*: 49 905"],
          ["Pessoas alcançadas", "1 416", null, "contas diferentes nos últimos 28 dias", "set.*: 14 147 · ago.*: 28 127"],
          ["Pessoas que ainda não nos seguem", "832", null, "alcance fora dos seguidores", "set.*: 21 949 · ago.*: 34 353"],
          ["Interações", "382", null, "gostos, comentários, partilhas e guardados", "set.*: 519 · ago.*: 911"],
          ["Seguidores", "3 640", "= estável", "ganhos no mês", "+30 (set.*: +31)"],
          ["Visitas ao perfil", "221", null, null, "set.*: 288 · ago.*: 990"],
          ["Cliques no site", "28", "▲ 27%", null, "set.*: 22 · ago.*: 88"]
        ], nota: "Sem anúncios, o Instagram chega sobretudo a quem já segue. Os reels de novembro são a forma de chegar a pessoas novas." },
        { rede: "Facebook", conta: "Just Burel", linhas: [
          ["Visualizações", "5 372", null, "orgânicas", "set.*: 10 318 · ago.*: 15 133"],
          ["Interações", "282", null, null, "set.*: 2 922 · ago.*: 2 107"],
          ["Seguidores", "4 427", "= estável", "ganhos no mês", "0 (set.*: +23)"],
          ["Visitas à página", "243", null, null, "set.*: 504 · ago.*: 896"]
        ], nota: "* Agosto e setembro tiveram anúncios ativos e servem apenas de referência. Em outubro, cada publicação no Facebook teve em média 499 visualizações, mais do que no Instagram." }
      ]
    }
  ]
};
