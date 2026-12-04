window.PAINEL = {
  cliente: "Quinta da Bandeirinha",
  logo: "img/logo-cliente.png",
  gestor: { nome: "Hugo dos Santos", tel: "913 954 729", email: "hugo.santos@iniciativapme.pt" },
  // a partir de quantas pessoas um pedido conta como grupo
  grupo: 10,
  graficoTitulo: "Contactos pelo digital, mês a mês (meta: 240)",
  // meses da estratégia, para o gráfico de evolução (outubro é o mês zero)
  serie: [["2026-10","out"],["2026-11","nov"],["2026-12","dez"],["2027-01","jan"],["2027-02","fev"],["2027-03","mar"],["2027-04","abr"]],
  meses: [
    {
      id: "2026-11",
      nome: "Novembro 2026",
      anterior: "outubro",
      nota: "Mês 1 de 6 da estratégia · comparado com outubro",
      atualizado: "04/12/2026",
      grafico: 115,

      resumo: {
        destaque: { k: "Pedidos de casamento pelo site", n: "14", t: "mais 40% do que em outubro (10)",
          sub: "11 chegaram pela página de casamentos dos anúncios e 3 são para 100 ou mais convidados. No total, o site recebeu 31 pedidos de eventos em novembro." },
        cartoes: [
          { k: "Interações no Instagram", n: "1 003", t: "outubro: 482 · voltaram os reels", v: "▲ 108%" },
          { k: "Visualizações no Instagram", n: "43 364", t: "outubro: 35 345", v: "▲ 23%" },
          { k: "Visualizações no Facebook", n: "72 801", t: "sem anúncios · outubro: 53 463", v: "▲ 36%" },
          { k: "Contactos pelo digital", n: "115", t: "cliques no site, chamadas e toques em contactos, no Instagram e no Google", v: "▼ 39%" }
        ],
        proximoTitulo: "Em dezembro vamos",
        proximo: [
          "Publicar 3 reels: a pista de dança (3/12), o Fábio a falar dos casamentos (10/12) e a cozinha (17/12)",
          "Mostrar mais as pessoas da quinta, o tema que mais resultou em novembro",
          "Preparar a campanha de visitas de janeiro, com a página de casamentos em destaque no Instagram"
        ]
      },

      publicacoes: [
        { img: "img/post-4.jpg", formato: "Carrossel", titulo: "Quem vos recebe? Uma família.", url: "https://www.instagram.com/p/DgA4RyMCGxs/",
          texto: "149 interações e 1 286 pessoas no Instagram, 12 241 visualizações no Facebook. As pessoas da casa são o que mais aproxima os noivos." },
        { img: "img/post-5.jpg", formato: "Carrossel", titulo: "Só têm de aparecer: tudo incluído", url: "https://www.instagram.com/p/DfkjhQQJdQk/",
          texto: "1 643 pessoas no Instagram, o maior alcance do mês, e 82 interações. Explicar o que está incluído responde à grande dúvida de quem escolhe." },
        { img: "img/post-6.jpg", formato: "Carrossel", titulo: "Uma cerimónia no jardim", url: "https://www.instagram.com/p/DfptJAICkIp/",
          texto: "1 211 pessoas no Instagram e 10 058 visualizações no Facebook. Um casamento real com o convite para as datas de 2027." }
      ],

      reservas: {
        resumoPessoas: "convidados somados · 60 por casamento, a meio da tabela",
        porDia: [["Casamentos", 14], ["Passagem de ano", 9], ["Comunhões", 5], ["Batizados", 1], ["Bodas e outros", 2]],
        notas: [
          "<b>14 pedidos de casamento</b>, contra 10 em outubro. 11 chegaram pela página de casamentos dos anúncios e 3 são para 100 ou mais convidados.",
          "A maior parte dos casais pede para 50 a 80 convidados. Os pedidos com data apontam para 2027.",
          "Chegaram 9 pedidos para a passagem de ano já esgotada. Vamos pôr \"esgotado\" na página, com o convite para 2027.",
          "5 pedidos para comunhões de 2027: preparamos as comunhões e os batizados da primavera a partir de fevereiro."
        ],
        pedidos: [
          {"feitoISO": "2026-11-01-361", "feito": "01/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 150},
          {"feitoISO": "2026-11-01-362", "feito": "01/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 50},
          {"feitoISO": "2026-11-02-363", "feito": "02/11", "dia": "Casamento", "data": "sáb 07/08/27", "hora": "formulário de contacto", "pessoas": 80},
          {"feitoISO": "2026-11-02-364", "feito": "02/11", "dia": "Passagem de ano", "data": "qui 31/12/26", "hora": "reserva do réveillon", "pessoas": 2},
          {"feitoISO": "2026-11-06-365", "feito": "06/11", "dia": "Comunhão", "data": "sáb 12/06/27", "hora": "janela do site", "pessoas": 40},
          {"feitoISO": "2026-11-06-366", "feito": "06/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 30},
          {"feitoISO": "2026-11-06-367", "feito": "06/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 60},
          {"feitoISO": "2026-11-07-368", "feito": "07/11", "dia": "Outro", "data": "seg 09/11/26", "hora": "formulário de contacto", "pessoas": 6},
          {"feitoISO": "2026-11-08-369", "feito": "08/11", "dia": "Passagem de ano", "data": "qui 31/12/26", "hora": "janela do site", "pessoas": 2},
          {"feitoISO": "2026-11-08-370", "feito": "08/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 45},
          {"feitoISO": "2026-11-08-371", "feito": "08/11", "dia": "Comunhão", "data": "qui 27/05/27", "hora": "janela do site", "pessoas": 50},
          {"feitoISO": "2026-11-09-372", "feito": "09/11", "dia": "Passagem de ano", "data": "qui 31/12/26", "hora": "janela do site", "pessoas": 14},
          {"feitoISO": "2026-11-09-373", "feito": "09/11", "dia": "Passagem de ano", "data": "qui 31/12/26", "hora": "janela do site", "pessoas": 18},
          {"feitoISO": "2026-11-09-374", "feito": "09/11", "dia": "Passagem de ano", "data": "qui 31/12/26", "hora": "janela do site", "pessoas": 10},
          {"feitoISO": "2026-11-10-375", "feito": "10/11", "dia": "Passagem de ano", "data": "qui 31/12/26", "hora": "formulário de contacto", "pessoas": 4},
          {"feitoISO": "2026-11-11-376", "feito": "11/11", "dia": "Passagem de ano", "data": "qui 31/12/26", "hora": "janela do site", "pessoas": 9},
          {"feitoISO": "2026-11-12-377", "feito": "12/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 100},
          {"feitoISO": "2026-11-12-378", "feito": "12/11", "dia": "Comunhão", "data": "dom 23/05/27", "hora": "janela do site", "pessoas": 40},
          {"feitoISO": "2026-11-15-379", "feito": "15/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 65},
          {"feitoISO": "2026-11-15-380", "feito": "15/11", "dia": "Batizado", "data": "sáb 09/01/27", "hora": "janela do site", "pessoas": 30},
          {"feitoISO": "2026-11-16-381", "feito": "16/11", "dia": "Casamento", "data": "sáb 15/05/27", "hora": "janela do site", "pessoas": 35},
          {"feitoISO": "2026-11-16-382", "feito": "16/11", "dia": "Passagem de ano", "data": "qui 31/12/26", "hora": "janela do site", "pessoas": 13},
          {"feitoISO": "2026-11-16-383", "feito": "16/11", "dia": "Bodas", "data": "ter 13/07/27", "hora": "formulário de contacto", "pessoas": 50},
          {"feitoISO": "2026-11-21-384", "feito": "21/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 60},
          {"feitoISO": "2026-11-22-385", "feito": "22/11", "dia": "Passagem de ano", "data": "qui 31/12/26", "hora": "formulário de contacto", "pessoas": 2},
          {"feitoISO": "2026-11-23-386", "feito": "23/11", "dia": "Comunhão", "data": "dom 23/05/27", "hora": "janela do site", "pessoas": 40},
          {"feitoISO": "2026-11-23-387", "feito": "23/11", "dia": "Comunhão", "data": "dom 20/06/27", "hora": "janela do site", "pessoas": 40},
          {"feitoISO": "2026-11-25-388", "feito": "25/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 80},
          {"feitoISO": "2026-11-27-391", "feito": "27/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 30},
          {"feitoISO": "2026-11-28-392", "feito": "28/11", "dia": "Casamento", "data": "qui 07/09/28", "hora": "formulário de contacto", "pessoas": 100},
          {"feitoISO": "2026-11-29-393", "feito": "29/11", "dia": "Casamento", "data": "data por definir", "hora": "página de casamentos", "pessoas": 50}
        ],
        fonte: "Pedidos de eventos feitos nos formulários de quintadabandeirinha.pt (página de casamentos, contacto, janela do site e reserva do réveillon), com os repetidos contados uma vez e o spam retirado. Em cada pedido: tipo de evento, data pretendida, por onde chegou, data do pedido e convidados. Os pedidos por telefone, mensagem ou Facebook ficam fora destes números."
      },

      objetivos: [
        { nome: "Seguidores no Instagram", indicador: "total de seguidores", partida: 2113, atual: 2193, meta: 3000 },
        { nome: "Dar a conhecer a novos casais", indicador: "contas alcançadas no Instagram, em 28 dias", partida: 5600, atual: 5639, meta: 9000 },
        { nome: "Mais contactos pelo digital", indicador: "cliques no site, chamadas e toques em contactos, no Instagram e no Google, por mês", partida: 162, atual: 115, meta: 240 }
      ],
      objetivosNota: "Mês 1 de 6 da estratégia. Os cliques e as chamadas desceram face a outubro, que teve a procura do réveillon, mas os pedidos de casamento pelo site subiram de 10 para 14. Para os casamentos maiores, 7 dos 24 pedidos de casamento de outubro e novembro são para 100 ou mais convidados; confirmamos convosco quantos passaram a casamento marcado. Os casamentos marcados para 2027 (partida: 32, meta: 44) entram com os números da quinta.",

      redes: [
        { rede: "Instagram", conta: "@quintadabandeirinha", linhas: [
          ["Visualizações", "43 364", "▲ 23%", null, "outubro: 35 345"],
          ["Pessoas alcançadas", "5 639", "= estável", "contas diferentes nos últimos 28 dias", "outubro: 5 619"],
          ["Interações", "1 003", "▲ 108%", "gostos, comentários, partilhas e guardados", "outubro: 482"],
          ["Seguidores", "2 193", "▼ 43%", "ganhos no mês", "+47 (out: +83)"],
          ["Visitas ao perfil", "653", "▼ 10%", null, "outubro: 728"],
          ["Cliques no site, chamadas e direções", "39", "▼ 44%", null, "outubro: 70"]
        ], nota: "Os 3 reels do mês chegaram em média a 560 pessoas. Em outubro, parte do alcance e dos seguidores veio da campanha do réveillon, que terminou." },
        { rede: "Facebook", conta: "Quinta da Bandeirinha", linhas: [
          ["Visualizações", "72 801", "▲ 36%", "sem anúncios", "outubro: 53 463"],
          ["Interações", "10 814", "▲ 33%", null, "outubro: 8 151"],
          ["Seguidores", "7 843", "▼ 40%", "ganhos no mês", "+71 (out: +118)"],
          ["Visitas à página", "7 911", "▲ 23%", null, "outubro: 6 431"]
        ] },
        { rede: "Google", conta: "Perfil de Empresa", linhas: [
          ["Chamadas", "27", "▼ 40%", null, "outubro: 45"],
          ["Pedidos de direções", "197", "▼ 17%", null, "outubro: 238"],
          ["Cliques no site", "49", "▼ 34%", null, "outubro: 74"]
        ], nota: "Menos procura no Google depois do réveillon esgotado, o que é normal nesta altura do ano." }
      ],

      anuncios: {
        cartoes: [
          { k: "Investimento", n: "150,80€", t: "financiado pelo programa Coaching · outubro: 149,95€", v: "= estável" },
          { k: "Pedidos de casamento", n: "9", t: "pela nova página de casamentos", v: "= estável" },
          { k: "Custo por pedido", n: "6,67€", t: "outubro: 6,86€", v: "= estável" },
          { k: "Pessoas alcançadas", n: "41 557", t: "com a campanha dos jantares de Natal", v: null }
        ],
        campanhas: [
          ["Casamentos 2027 · nova página", "9 pedidos", null, "60,07€ · 6 313 pessoas", "6,67€ cada"],
          ["Jantares de Natal", "875 cliques", null, "90,73€ · 41 557 pessoas", "1 053 interações"]
        ],
        aprendemos: [
          "A campanha de casamentos manteve os 9 pedidos por mês, agora um pouco mais baratos.",
          "Os jantares de Natal chegaram a muita gente, mas a pessoas e grupos pequenos. A quinta procura grandes grupos de empresas, e o público da campanha não estava totalmente bem direcionado.",
          "Fica a aprendizagem para o Natal de 2027: começar mais cedo e falar só com empresas e grupos grandes."
        ],
        vamos: [
          "Manter a campanha de casamentos e preparar a campanha de visitas de janeiro",
          "Mostrar os anúncios só no Instagram e no Facebook, onde estão os cliques de melhor qualidade",
          "Planear o Natal de 2027 em setembro, com um público de empresas"
        ],
        nota: "Valores da conta de anúncios da Meta, só das campanhas da Quinta da Bandeirinha. Até ao final de 2026, o investimento é financiado pelo programa Coaching."
      }
    },
    {
      id: "2026-10",
      nome: "Outubro 2026",
      anterior: "setembro",
      nota: "Mês zero da estratégia · comparado com setembro",
      atualizado: "14/11/2026",
      grafico: 189,

      resumo: {
        destaque: { k: "Passagem de ano", n: "Esgotada", t: "32 pedidos de reserva pelo site, para 151 pessoas",
          sub: "6 pedidos foram de grupos de 10 ou mais pessoas. A campanha da passagem de ano trouxe 22 destes pedidos, a 3,28€ cada." },
        cartoes: [
          { k: "Contactos pelo digital", n: "189", t: "cliques no site, chamadas e toques em contactos, no Instagram e no Google", v: "▲ 38%" },
          { k: "Pessoas que nos viram", n: "5 619", t: "no Instagram, nos últimos 28 dias", v: "▲ 78%" },
          { k: "Interações", n: "482", t: "gostos, comentários, partilhas e guardados no Instagram", v: "▼ 14%" },
          { k: "Novos seguidores", n: "+201", t: "83 no Instagram e 118 no Facebook", v: "▲ 70%" }
        ],
        proximoTitulo: "Em novembro vamos",
        proximo: [
          "Publicar 3 reels: os 40 anos da quinta (7/11), as decorações (14/11) e a festa num casamento real (24/11)",
          "Mostrar as pessoas da quinta, a começar pela equipa que recebe os noivos (21/11)",
          "Medir convosco os casamentos marcados para 2027 e quantos pedidos da campanha deram visita"
        ]
      },

      publicacoes: [
        { img: "img/post-1.jpg", formato: "Fotografia", titulo: "O acompanhamento aos noivos", url: "https://www.instagram.com/p/DecHbsyFVmN/",
          texto: "12 017 visualizações no Facebook e 34 interações no Instagram, as mais do mês. Responde ao que os noivos mais receiam: ter de tratar de tudo sozinhos." },
        { img: "img/post-2.jpg", formato: "Fotografia", titulo: "Jantares de Natal para equipas", url: "https://www.instagram.com/p/DeubMiRiNGs/",
          texto: "804 pessoas no Instagram, o maior alcance do mês, e 2 176 visualizações no Facebook, na altura em que as empresas marcam o jantar." },
        { img: "img/post-3.jpg", formato: "Fotografia", titulo: "Os jardins e o convite para a visita", url: "https://www.instagram.com/p/DehX4xUCmsa/",
          texto: "6 214 visualizações no Facebook e 464 pessoas no Instagram. A paisagem com um convite direto para conhecer a quinta." }
      ],

      reservas: {
        resumoPessoas: "média de 4,7 por pedido · 6 grupos de 10 ou mais",
        porDia: [["Passagem de ano", 32]],
        notas: [
          "<b>2 em cada 3 pedidos</b> chegaram nas duas primeiras semanas de outubro, logo a seguir ao arranque da campanha. O réveillon esgotou.",
          "Um terço dos pedidos foi feito depois das 20h, e a quinta-feira foi o dia com mais pedidos (10).",
          "Muitos pedidos perguntam o preço por pessoa. No próximo formulário vale a pena indicar logo o valor e o que inclui, para poupar tempo nas respostas."
        ],
        pedidos: [
          {feitoISO: "2026-10-01a", feito: "01/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 5},
          {feitoISO: "2026-10-01b", feito: "01/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 5},
          {feitoISO: "2026-10-02a", feito: "02/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 10},
          {feitoISO: "2026-10-03a", feito: "03/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 6},
          {feitoISO: "2026-10-04a", feito: "04/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 10},
          {feitoISO: "2026-10-06a", feito: "06/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 4},
          {feitoISO: "2026-10-06b", feito: "06/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2},
          {feitoISO: "2026-10-06c", feito: "06/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2},
          {feitoISO: "2026-10-07a", feito: "07/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 4},
          {feitoISO: "2026-10-07b", feito: "07/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 3},
          {feitoISO: "2026-10-07c", feito: "07/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 10},
          {feitoISO: "2026-10-07d", feito: "07/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2},
          {feitoISO: "2026-10-08a", feito: "08/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 6},
          {feitoISO: "2026-10-08b", feito: "08/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 6},
          {feitoISO: "2026-10-08c", feito: "08/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2},
          {feitoISO: "2026-10-08d", feito: "08/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 8},
          {feitoISO: "2026-10-10a", feito: "10/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 10},
          {feitoISO: "2026-10-11a", feito: "11/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 10},
          {feitoISO: "2026-10-12a", feito: "12/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 1},
          {feitoISO: "2026-10-12b", feito: "12/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2},
          {feitoISO: "2026-10-13a", feito: "13/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 3},
          {feitoISO: "2026-10-14a", feito: "14/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 4},
          {feitoISO: "2026-10-15a", feito: "15/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2},
          {feitoISO: "2026-10-15b", feito: "15/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 5},
          {feitoISO: "2026-10-15c", feito: "15/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 5},
          {feitoISO: "2026-10-17a", feito: "17/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2},
          {feitoISO: "2026-10-20a", feito: "20/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 1},
          {feitoISO: "2026-10-22a", feito: "22/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 5},
          {feitoISO: "2026-10-22b", feito: "22/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2},
          {feitoISO: "2026-10-23a", feito: "23/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2},
          {feitoISO: "2026-10-25a", feito: "25/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 10},
          {feitoISO: "2026-10-27a", feito: "27/10", data: "31/12", dia: "qui", hora: "réveillon", pessoas: 2}
        ],
        fonte: "Pedidos feitos pelo formulário da passagem de ano em quintadabandeirinha.pt, com os pedidos repetidos contados uma vez. Os pedidos por telefone, mensagem ou Facebook ficam fora destes números. O formulário abriu a 30 de setembro, com 2 pedidos nesse dia."
      },

      objetivos: [
        { nome: "Seguidores no Instagram", indicador: "total de seguidores", partida: 2113, atual: 2146, meta: 3000 },
        { nome: "Dar a conhecer a novos casais", indicador: "contas alcançadas no Instagram, em 28 dias", partida: 5600, atual: 5619, meta: 9000 },
        { nome: "Mais contactos pelo digital", indicador: "cliques no site, chamadas e toques em contactos, no Instagram e no Google, por mês", partida: 162, atual: 189, meta: 240 }
      ],
      objetivosNota: "Objetivos a 6 meses da estratégia de comunicação, que arrancou a 1 de novembro. Outubro é o mês zero e serve de referência. Os casamentos marcados para 2027 (partida: 32, meta: 44) e os casamentos com 100 ou mais convidados entram a partir de novembro, com os números da quinta.",

      redes: [
        { rede: "Instagram", conta: "@quintadabandeirinha", linhas: [
          ["Visualizações", "35 345", "▲ 13%", null, "setembro: 31 252"],
          ["Pessoas alcançadas", "5 619", "▲ 78%", "contas diferentes nos últimos 28 dias", "setembro: 3 164"],
          ["Interações", "482", "▼ 14%", "gostos, comentários, partilhas e guardados", "setembro: 560"],
          ["Seguidores", "2 146", "▲ 66%", "ganhos no mês", "+83 (set: +50)"],
          ["Visitas ao perfil", "728", "▲ 36%", null, "setembro: 537"],
          ["Cliques no site, chamadas, direções e email", "70", "▲ 119%", null, "setembro: 32"]
        ], nota: "Inclui o alcance das campanhas. Em outubro não houve reels; em setembro, os 2 reels chegaram a 638 e a 1 578 pessoas. Os reels voltam em novembro." },
        { rede: "Facebook", conta: "Quinta da Bandeirinha", linhas: [
          ["Visualizações", "53 463", "▼ 18%", "sem anúncios", "setembro: 65 175"],
          ["Interações", "8 151", "▼ 27%", null, "setembro: 11 184"],
          ["Seguidores", "7 772", "▲ 74%", "ganhos no mês", "+118 (set: +68)"],
          ["Visitas à página", "6 431", "▲ 65%", null, "setembro: 3 896"]
        ], nota: "Setembro teve a publicação do réveillon, com 18 486 visualizações sozinha." },
        { rede: "Google", conta: "Perfil de Empresa", linhas: [
          ["Chamadas", "45", "▼ 10%", null, "setembro: 50"],
          ["Pedidos de direções", "238", "= estável", null, "setembro: 234"],
          ["Cliques no site", "74", "▲ 35%", null, "setembro: 55"]
        ] }
      ],

      anuncios: {
        cartoes: [
          { k: "Investimento", n: "149,95€", t: "financiado pelo programa Coaching", v: null },
          { k: "Pedidos gerados", n: "31", t: "22 de réveillon e 9 de casamentos", v: null },
          { k: "Cliques para o site", n: "2 373", t: "nas três campanhas", v: null },
          { k: "Custo por pedido", n: "4,32€", t: "média das duas campanhas com pedidos", v: null }
        ],
        campanhas: [
          ["Passagem de ano 2026/27 · terminada", "22 pedidos", null, "72,24€ · 12 897 pessoas", "3,28€ cada"],
          ["Casamentos 2027 · nova página", "9 pedidos", null, "61,74€ · 6 666 pessoas", "6,86€ cada"],
          ["Jantares de Natal · fim de outubro", "148 cliques", null, "15,97€ · 10 450 pessoas", "sem conversas ainda"]
        ],
        aprendemos: [
          "A campanha do réveillon encheu a noite: 22 pedidos a 3,28€ cada, e a passagem de ano esgotou.",
          "A campanha de casamentos já traz pedidos pela nova página (9 em outubro).",
          "Os jantares de Natal chegaram a 10 450 pessoas, mas ainda não geraram conversas."
        ],
        vamos: [
          "Acompanhar convosco quantos pedidos de casamento deram visita",
          "Ajustar os jantares de Natal para levar as pessoas a enviar mensagem",
          "Mostrar os anúncios só no Instagram e no Facebook, onde estão os cliques de melhor qualidade"
        ],
        nota: "Valores da conta de anúncios da Meta, só das campanhas da Quinta da Bandeirinha. Até ao final de 2026, o investimento é financiado pelo programa Coaching. Em setembro foram investidos 62,68€."
      }
    }
  ]
};
