(() => {
  const { CONFIG, CATEGORIAS, CONDICOES = {}, PRODUTOS } = window.LOJINHA;
  const $ = (id) => document.getElementById(id);

  const estado = { categoria: "", busca: "", soDisponiveis: false, faixa: "", ordem: "padrao" };

  /* ---------- utilidades ---------- */

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const reais = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: Number.isInteger(v) ? 0 : 2 });

  /* "Retirada em casa" vira "Em casa" quando o rótulo ao lado já diz "Retirada" */
  const semRotulo = (texto, rotulo) => {
    const t = (texto || "").replace(new RegExp(`^${rotulo}\\s+`, "i"), "");
    return t.charAt(0).toUpperCase() + t.slice(1);
  };

  const semAcento = (s) =>
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();

  const fotosDe = (p) => (Array.isArray(p.fotos) ? p.fotos : Array(p.fotos || 1).fill(null));

  const linkDoProduto = (p) => (location.protocol.startsWith("http") ? `${location.origin}${location.pathname}#${p.id}` : "");

  const whats = (texto) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;

  const STATUS = { reservado: "Reservado", vendido: "Vendido" };

  /* ---------- imagem de exemplo ---------- */

  const ICONES = {
    moveis:
      '<path d="M30 62V48a12 12 0 0 1 12-12h36a12 12 0 0 1 12 12v14"/><path d="M22 62a8 8 0 0 1 16 0v10h44V62a8 8 0 0 1 16 0v22H22z"/><path d="M30 84v8M90 84v8"/>',
    iluminacao: '<path d="M46 30h28l10 34H36z"/><path d="M60 64v28M44 92h32"/>',
    decoracao: '<path d="M50 28h20"/><path d="M52 28c0 12-12 18-12 36a20 20 0 0 0 40 0c0-18-12-24-12-36"/>',
    cozinha: '<path d="M30 52h60v24a12 12 0 0 1-12 12H42a12 12 0 0 1-12-12z"/><path d="M22 58h8M90 58h8M44 44h32M60 36v8"/>',
    eletronicos: '<rect x="24" y="32" width="72" height="46" rx="4"/><path d="M60 78v12M44 90h32"/>',
    infantil:
      '<rect x="28" y="60" width="28" height="28" rx="3"/><rect x="62" y="60" width="28" height="28" rx="3"/><rect x="45" y="30" width="28" height="28" rx="3"/>',
  };
  const TONS = ["#efeae3", "#e5eae6", "#e9e7ee", "#f1e8e2", "#e4e9ee"];

  function foto(p, i, alt) {
    const src = fotosDe(p)[i];
    if (src) return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" />`;
    const tom = TONS[(PRODUTOS.indexOf(p) + i) % TONS.length];
    return `<div class="ph" style="background:${tom}" role="img" aria-label="${esc(alt)} (imagem de exemplo)"><svg viewBox="0 0 120 120">${ICONES[p.categoria] || ICONES.decoracao}</svg></div>`;
  }

  const condicaoHtml = (p) =>
    CONDICOES[p.condicao] ? `<span class="etiqueta etiqueta--${esc(p.condicao)}">${esc(CONDICOES[p.condicao])}</span>` : "";

  const temPreco = (p) => typeof p.preco === "number";
  const variasUnidades = (p) => p.quantidade > 1;

  const precoHtml = (p) =>
    `<p class="preco"><span class="preco__valor">${
      temPreco(p) ? reais(p.preco) + (variasUnidades(p) ? `<small class="preco__cada"> o conjunto</small>` : "") : "Preço a combinar"
    }</span>${p.precoNovo ? `<span class="preco__novo">novo: ${reais(p.precoNovo)}${variasUnidades(p) ? " cada" : ""}</span>` : ""}</p>`;

  /* ---------- cabeçalho e textos fixos ---------- */

  function montarFixos() {
    document.title = CONFIG.nome;
    $("marca").textContent = CONFIG.nome;
    $("chamada").textContent = CONFIG.chamada;
    const entrega = [CONFIG.retirada, CONFIG.envio].filter(Boolean);
    $("subchamada").textContent = [...entrega, CONFIG.pagamento].join(" · ");
    $("como-retirada").textContent = `${entrega.join(". ")}. ${CONFIG.pagamento}.`;
    $("falar").href = whats(`Oi! Vi a ${CONFIG.nome} e queria tirar uma dúvida.`);
    $("rodape").textContent = `${CONFIG.nome} · venda entre amigos, sem fins comerciais.`;

    if (CONFIG.encerraEm) {
      const [a, m, d] = CONFIG.encerraEm.split("-").map(Number);
      const fim = new Date(a, m - 1, d);
      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);
      const dias = Math.round((fim - hoje) / 864e5);
      const data = fim.toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
      const aviso = $("aviso");
      aviso.hidden = false;
      aviso.textContent =
        dias < 0
          ? "A lojinha encerrou. Obrigado a todo mundo que passou por aqui!"
          : dias === 0
            ? "Último dia da lojinha!"
            : `Tudo precisa sair até ${data} · ${dias === 1 ? "falta 1 dia" : `faltam ${dias} dias`}`;
    }
  }

  /* ---------- filtros ---------- */

  function montarChips() {
    const total = (c) => PRODUTOS.filter((p) => !c || p.categoria === c).length;
    const itens = [["", "Tudo"], ...Object.entries(CATEGORIAS).filter(([c]) => total(c) > 0)];
    $("chips").innerHTML = itens
      .map(
        ([c, nome]) =>
          `<button type="button" class="chip" data-categoria="${c}" aria-pressed="${estado.categoria === c}">${esc(nome)}<span>${total(c)}</span></button>`,
      )
      .join("");
  }

  function filtrar() {
    const [min, max] = estado.faixa ? estado.faixa.split("-").map((n) => (n === "" ? Infinity : Number(n))) : [0, Infinity];
    const termo = semAcento(estado.busca.trim());
    const peso = { disponivel: 0, reservado: 1, vendido: 2 };

    const lista = PRODUTOS.filter(
      (p) =>
        (!estado.categoria || p.categoria === estado.categoria) &&
        (!estado.soDisponiveis || p.status === "disponivel") &&
        (!estado.faixa || (temPreco(p) && p.preco >= min && p.preco <= max)) &&
        (!termo || semAcento(`${p.nome} ${p.descricao} ${p.marca || ""} ${CATEGORIAS[p.categoria] || ""}`).includes(termo)),
    );

    const valor = (p, vazio) => (temPreco(p) ? p.preco : vazio);
    if (estado.ordem === "menor") lista.sort((a, b) => valor(a, Infinity) - valor(b, Infinity));
    else if (estado.ordem === "maior") lista.sort((a, b) => valor(b, -Infinity) - valor(a, -Infinity));
    else lista.sort((a, b) => peso[a.status] - peso[b.status]);
    return lista;
  }

  function desenharGrade() {
    const lista = filtrar();
    $("grade").innerHTML = lista
      .map(
        (p) => `
        <a class="card card--${p.status}" href="#${esc(p.id)}">
          <div class="card__foto">
            ${STATUS[p.status] ? `<span class="selo selo--${p.status}">${STATUS[p.status]}</span>` : ""}
            ${foto(p, 0, p.nome)}
          </div>
          <div class="card__info">
            ${condicaoHtml(p)}
            <h2 class="card__nome">${esc(p.nome)}</h2>
            <p class="card__medidas">${esc([variasUnidades(p) ? `Conjunto de ${p.quantidade}` : "", p.medidas].filter(Boolean).join(" · "))}</p>
            ${precoHtml(p)}
          </div>
        </a>`,
      )
      .join("");
    $("vazio").hidden = lista.length > 0;
    $("contagem").textContent = lista.length === 1 ? "1 produto" : `${lista.length} produtos`;
  }

  function limparFiltros() {
    Object.assign(estado, { categoria: "", busca: "", soDisponiveis: false, faixa: "", ordem: "padrao" });
    $("busca").value = "";
    $("so-disponiveis").checked = false;
    $("faixa").value = "";
    $("ordem").value = "padrao";
    montarChips();
    desenharGrade();
  }

  /* ---------- detalhe do produto ---------- */

  const dlg = $("detalhe");
  let atual = null;
  let indice = 0;

  function desenharGaleria() {
    const fotos = fotosDe(atual);
    dlg.querySelector(".galeria").innerHTML = `
      <div class="galeria__principal">
        ${foto(atual, indice, `${atual.nome} — foto ${indice + 1}`)}
        ${
          fotos.length > 1
            ? `<button type="button" class="galeria__seta galeria__seta--ant" data-passo="-1" aria-label="Foto anterior"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button>
               <button type="button" class="galeria__seta galeria__seta--prox" data-passo="1" aria-label="Próxima foto"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button>
               <span class="galeria__contador">${indice + 1} / ${fotos.length}</span>`
            : ""
        }
      </div>
      ${atual.fotosDaLoja && (atual.fotosDaLoja === true || indice < atual.fotosDaLoja) ? `<p class="galeria__legenda">Fotos ilustrativas, do site da loja.</p>` : ""}
      ${
        fotos.length > 1
          ? `<div class="galeria__miniaturas">${fotos
              .map(
                (_, i) =>
                  `<button type="button" class="miniatura" data-indice="${i}" aria-current="${i === indice}" aria-label="Ver foto ${i + 1}">${foto(atual, i, "")}</button>`,
              )
              .join("")}</div>`
          : ""
      }`;
  }

  function acoesHtml(p) {
    const link = linkDoProduto(p);
    if (p.status === "vendido") return `<p class="aviso-status">Este item já foi vendido.</p>`;

    const msg =
      p.status === "reservado"
        ? `Oi! O item *${p.nome}* está reservado, mas se a reserva cair eu tenho interesse.`
        : `Oi! Tenho interesse no item *${p.nome}*${variasUnidades(p) ? `, conjunto de ${p.quantidade}` : ""}${temPreco(p) ? ` (${reais(p.preco)})` : ""}.`;
    return `
      ${p.status === "reservado" ? `<p class="aviso-status">Este item está reservado. Se a reserva cair, avisamos quem estiver na fila.</p>` : ""}
      <a class="botao" target="_blank" rel="noopener" href="${esc(whats(link ? `${msg}\n${link}` : msg))}">
        ${p.status === "reservado" ? "Entrar na fila de espera" : "Tenho interesse"}
      </a>
      ${
        p.status === "disponivel"
          ? `<form class="oferta" id="oferta">
              <p class="oferta__titulo">Ou faça sua oferta${variasUnidades(p) ? ` (pelo conjunto de ${p.quantidade})` : ""}</p>
              <div class="oferta__linha">
                <label class="oferta__campo">
                  <span>R$</span>
                  <input type="number" id="oferta-valor" inputmode="numeric" min="1" step="1" placeholder="${temPreco(p) ? Math.round(p.preco * 0.85) : "Seu valor"}" aria-label="Valor da oferta em reais" required />
                </label>
                <button class="botao botao--contorno" type="submit">Enviar oferta</button>
              </div>
            </form>`
          : ""
      }`;
  }

  function abrir(p) {
    atual = p;
    indice = 0;
    const linha = (rotulo, valor) => (valor ? `<div><dt>${rotulo}</dt><dd>${esc(valor)}</dd></div>` : "");
    dlg.innerHTML = `
      <button type="button" class="detalhe__fechar" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="detalhe__corpo">
        <div class="galeria"></div>
        <div class="info">
          ${STATUS[p.status] ? `<span class="selo selo--inline selo--${p.status}">${STATUS[p.status]}</span>` : ""}
          <p class="info__categoria">${esc(CATEGORIAS[p.categoria] || "")}</p>
          ${condicaoHtml(p)}
          <h2 id="detalhe-nome">${esc(p.nome)}</h2>
          ${precoHtml(p)}
          <p class="info__descricao">${esc(p.descricao)}</p>
          <dl class="ficha">
            ${linha("Quantidade", variasUnidades(p) ? `Conjunto de ${p.quantidade} unidades, vendidas juntas` : "")}
            ${linha("Medidas", p.medidas)}
            ${linha("Estado", p.estado)}
            ${linha("Marca", p.marca)}
            ${linha("Retirada", semRotulo(CONFIG.retirada, "Retirada"))}
            ${linha("Envio", semRotulo(CONFIG.envio, "Envio"))}
            ${linha("Pagamento", CONFIG.pagamento)}
          </dl>
          <div class="acoes">${acoesHtml(p)}</div>
          <div class="links">
            ${p.referencia ? `<a href="${esc(p.referencia.url)}" target="_blank" rel="noopener">${esc(p.referencia.texto)}</a>` : ""}
            <button type="button" id="compartilhar">Compartilhar este item</button>
          </div>
        </div>
      </div>`;
    desenharGaleria();
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  function trocarFoto(i) {
    const n = fotosDe(atual).length;
    indice = (i + n) % n;
    desenharGaleria();
  }

  function rota() {
    const id = decodeURIComponent(location.hash.slice(1));
    const p = PRODUTOS.find((x) => x.id === id);
    if (p) abrir(p);
    else if (dlg.open) dlg.close();
  }

  /* ---------- eventos ---------- */

  $("chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    estado.categoria = chip.dataset.categoria;
    montarChips();
    desenharGrade();
  });
  $("busca").addEventListener("input", (e) => {
    estado.busca = e.target.value;
    desenharGrade();
  });
  $("so-disponiveis").addEventListener("change", (e) => {
    estado.soDisponiveis = e.target.checked;
    desenharGrade();
  });
  $("faixa").addEventListener("change", (e) => {
    estado.faixa = e.target.value;
    desenharGrade();
  });
  $("ordem").addEventListener("change", (e) => {
    estado.ordem = e.target.value;
    desenharGrade();
  });
  $("limpar").addEventListener("click", limparFiltros);
  $("marca").addEventListener("click", (e) => {
    e.preventDefault();
    limparFiltros();
    window.scrollTo({ top: 0 });
  });

  dlg.addEventListener("click", async (e) => {
    if (e.target === dlg || e.target.closest(".detalhe__fechar")) return dlg.close();
    const seta = e.target.closest("[data-passo]");
    if (seta) return trocarFoto(indice + Number(seta.dataset.passo));
    const mini = e.target.closest("[data-indice]");
    if (mini) return trocarFoto(Number(mini.dataset.indice));

    const botao = e.target.closest("#compartilhar");
    if (botao) {
      const url = linkDoProduto(atual) || location.href;
      try {
        if (navigator.share) await navigator.share({ title: atual.nome, text: temPreco(atual) ? `${atual.nome} — ${reais(atual.preco)}` : atual.nome, url });
        else {
          await navigator.clipboard.writeText(url);
          botao.textContent = "Link copiado!";
          setTimeout(() => (botao.textContent = "Compartilhar este item"), 2000);
        }
      } catch {
        /* a pessoa cancelou o compartilhamento */
      }
    }
  });

  dlg.addEventListener("submit", (e) => {
    if (e.target.id !== "oferta") return;
    e.preventDefault();
    const valor = Number($("oferta-valor").value);
    if (!(valor > 0)) return;
    const link = linkDoProduto(atual);
    const msg = `Oi! Ofereço ${reais(valor)}${variasUnidades(atual) ? ` pelo conjunto de ${atual.quantidade}` : ""} pelo item *${atual.nome}*${
      temPreco(atual) ? ` (anunciado por ${reais(atual.preco)})` : ""
    }.`;
    window.open(whats(link ? `${msg}\n${link}` : msg), "_blank", "noopener");
  });

  dlg.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || !atual) return;
    if (e.key === "ArrowLeft") trocarFoto(indice - 1);
    if (e.key === "ArrowRight") trocarFoto(indice + 1);
  });

  dlg.addEventListener("close", () => {
    atual = null;
    if (location.hash) history.pushState("", "", location.pathname + location.search);
  });

  window.addEventListener("hashchange", rota);

  /* ---------- início ---------- */

  montarFixos();
  montarChips();
  desenharGrade();
  rota();
})();
