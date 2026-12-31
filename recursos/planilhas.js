/*
  LISTA ÚNICA DE PLANILHAS
  ------------------------
  Este é o único arquivo que você edita no dia a dia.

  - A PRIMEIRA planilha da lista aparece em destaque, no topo da página.
  - Para publicar uma nova: copie um bloco { ... }, cole no começo da lista e preencha.

  id         Nome curto, sem espaços nem acentos. Vira o link: /recursos/#previsao-de-caixa
             Não mude depois de divulgar num vídeo, senão o link quebra.
  googleId   O código do meio do link do Google Sheets:
             https://docs.google.com/spreadsheets/d/  ESTE-CODIGO  /edit
             Vazio: o cartão mostra "Em breve" no lugar dos botões.
  video      Link do vídeo (YouTube, Instagram ou TikTok). Vazio: o botão não aparece.
  previa     Tabela de exemplo. SOMENTE DADOS FICTÍCIOS.
             "destaque" é o número da linha pintada (a primeira é 1). Opcional.
*/
window.PLANILHAS = [
  {
    id: "previsao-de-caixa",
    titulo: "Previsão de caixa",
    pergunta: "Vai sobrar ou faltar dinheiro nas próximas semanas?",
    descricao: "Anote o que entra e o que sai em cada semana. A planilha calcula o saldo e destaca a semana em que o caixa fica negativo, enquanto ainda dá tempo de agir.",
    googleId: "",
    video: "",
    previa: {
      colunas: ["Semana", "Entradas", "Saídas", "Saldo"],
      linhas: [
        ["Semana 1", "6.200", "4.900", "9.700"],
        ["Semana 2", "3.100", "7.800", "5.000"],
        ["Semana 3", "2.900", "8.600", "−700"],
        ["Semana 4", "9.400", "3.200", "5.500"]
      ],
      destaque: 3,
      nota: "Saldo inicial de 8.400. Valores em reais, dados fictícios."
    }
  },
  {
    id: "contas-a-pagar-e-receber",
    titulo: "Contas a pagar e a receber",
    descricao: "O que vence, quem ainda não pagou e quanto falta receber, em ordem de data.",
    googleId: "",
    video: "",
    previa: {
      colunas: ["Conta", "Vence", "Valor"],
      linhas: [
        ["Aluguel", "05/01", "−2.800"],
        ["Fornecedor", "08/01", "−3.450"],
        ["Cliente A", "10/01", "+4.200"]
      ]
    }
  },
  {
    id: "dre-mensal",
    titulo: "DRE mensal simplificada",
    descricao: "Você está vendendo, mas quanto realmente sobra de lucro no fim do mês?",
    googleId: "",
    video: "",
    previa: {
      colunas: ["Resultado do mês", "Valor"],
      linhas: [
        ["Vendas", "38.000"],
        ["Impostos, custos e despesas", "−29.680"],
        ["Lucro", "8.320"]
      ]
    }
  }
];
