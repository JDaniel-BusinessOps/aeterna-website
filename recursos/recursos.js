/*
  Monta a página a partir de planilhas.js.
  Segurança: todo texto entra com textContent (nunca innerHTML), e só são aceitos
  IDs válidos do Google Sheets e vídeos dos sites listados em SITES_DE_VIDEO.
*/
(function () {
  "use strict";

  const ID_GOOGLE = /^[A-Za-z0-9_-]{20,100}$/;
  const ID_CARTAO = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const SITES_DE_VIDEO = [
    "youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be",
    "instagram.com", "www.instagram.com",
    "tiktok.com", "www.tiktok.com", "vm.tiktok.com"
  ];

  function el(tag, classe, texto) {
    const no = document.createElement(tag);
    if (classe) no.className = classe;
    if (texto !== undefined) no.textContent = String(texto);
    return no;
  }

  function linkExterno(classe, texto, url, novaAba) {
    const a = el("a", classe, texto);
    a.href = url;
    a.rel = "noopener noreferrer";
    if (novaAba) a.target = "_blank";
    return a;
  }

  function videoSeguro(endereco) {
    try {
      const url = new URL(endereco);
      const ok = url.protocol === "https:" && !url.username && !url.port && SITES_DE_VIDEO.includes(url.hostname);
      return ok ? url.href : null;
    } catch (erro) {
      return null;
    }
  }

  function tabela(previa, titulo) {
    const t = el("table", "previa");
    const legenda = el("caption", "so-leitor", "Exemplo da planilha " + titulo + ", com dados fictícios");
    const topo = el("thead");
    const linhaTopo = el("tr");
    previa.colunas.forEach((nome) => {
      const th = el("th", "", nome);
      th.scope = "col";
      linhaTopo.append(th);
    });
    topo.append(linhaTopo);
    const corpo = el("tbody");
    previa.linhas.forEach((linha, i) => {
      const tr = el("tr", previa.destaque === i + 1 ? "alerta" : "");
      linha.forEach((valor, j) => {
        const celula = el(j === 0 ? "th" : "td", "", valor);
        if (j === 0) celula.scope = "row";
        tr.append(celula);
      });
      corpo.append(tr);
    });
    t.append(legenda, topo, corpo);
    return t;
  }

  function acoes(planilha) {
    const caixa = el("div", "acoes-bloco");
    const botoes = el("div", "acoes");
    const id = String(planilha.googleId || "").trim();

    if (ID_GOOGLE.test(id)) {
      const base = "https://docs.google.com/spreadsheets/d/" + id;
      const baixar = linkExterno("botao", "Baixar em Excel", base + "/export?format=xlsx");
      baixar.setAttribute("aria-label", "Baixar " + planilha.titulo + " em Excel");
      const copiar = linkExterno("link", "Usar no Google Sheets", base + "/copy", true);
      copiar.setAttribute("aria-label", "Usar " + planilha.titulo + " no Google Sheets (abre em nova aba)");
      const aviso = el("p", "aviso");
      aviso.setAttribute("role", "status");
      baixar.addEventListener("click", () => {
        if (aviso.hasChildNodes()) return;
        const convite = el("a", "", "faça o diagnóstico gratuito");
        convite.href = "../#diagnostico";
        aviso.append(el("strong", "", "Download iniciado."), " Se preencher sozinho estiver tomando tempo demais, ", convite, ".");
      });
      botoes.append(baixar, copiar);
      caixa.append(botoes, aviso);
    } else {
      if (id) console.warn("googleId inválido em planilhas.js:", planilha.id);
      botoes.append(el("span", "em-breve", "Em breve"));
      caixa.append(botoes);
    }

    if (planilha.video) {
      const url = videoSeguro(planilha.video);
      if (url) {
        const video = linkExterno("link", "Assistir ao vídeo", url, true);
        video.setAttribute("aria-label", "Assistir ao vídeo: " + planilha.titulo + " (abre em nova aba)");
        botoes.append(video);
      } else {
        console.warn("Link de vídeo não aceito em planilhas.js:", planilha.id);
      }
    }
    return caixa;
  }

  function destaque(planilha) {
    const bloco = el("article", "destaque");
    const texto = el("div", "destaque-texto");
    texto.append(el("p", "rotulo", planilha.video ? "Do vídeo mais recente" : "Em destaque"));
    texto.append(el("h2", "", planilha.titulo));
    if (planilha.pergunta) texto.append(el("p", "pergunta", planilha.pergunta));
    texto.append(el("p", "descricao", planilha.descricao), acoes(planilha));
    bloco.append(texto);
    if (planilha.previa) {
      const lado = el("div", "destaque-previa");
      lado.append(tabela(planilha.previa, planilha.titulo));
      if (planilha.previa.nota) lado.append(el("p", "rotulo", planilha.previa.nota));
      bloco.append(lado);
    }
    return bloco;
  }

  function cartao(planilha) {
    const bloco = el("article", "cartao");
    if (planilha.previa) bloco.append(tabela(planilha.previa, planilha.titulo));
    bloco.append(el("h3", "", planilha.titulo), el("p", "descricao", planilha.descricao), acoes(planilha));
    return bloco;
  }

  const lista = (Array.isArray(window.PLANILHAS) ? window.PLANILHAS : [])
    .filter((p) => p && ID_CARTAO.test(p.id || "") && p.titulo && p.descricao);

  const lugarDestaque = document.getElementById("lugar-destaque");
  const lugarLista = document.getElementById("lugar-lista");

  if (!lista.length) {
    lugarDestaque.append(el("p", "descricao", "Não foi possível carregar as planilhas agora. Tente de novo em alguns minutos."));
    return;
  }

  lista.forEach((planilha, i) => {
    const bloco = i === 0 ? destaque(planilha) : cartao(planilha);
    bloco.id = planilha.id;
    (i === 0 ? lugarDestaque : lugarLista).append(bloco);
  });
  document.getElementById("mais").hidden = lista.length < 2;

  // Quem chega por /recursos/#dre-mensal vai direto ao cartão certo
  const pedido = lista.find((p) => "#" + p.id === window.location.hash);
  if (pedido) document.getElementById(pedido.id).scrollIntoView();
})();
