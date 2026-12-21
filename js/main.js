// Gemini BucaDiCoisa - scripts do site

// Número do WhatsApp no formato internacional (55 + DDD + número), só dígitos.
const WHATSAPP = "5591992893263";

// Lista de serviços usada pela busca da página inicial.
// Para incluir um serviço novo, acrescente uma linha aqui e na página servicos.html.
const SERVICOS = [
  { nome: "Formatação de computador", categoria: "Informática", ancora: "informatica" },
  { nome: "Remoção de vírus", categoria: "Informática", ancora: "informatica" },
  { nome: "Montagem e upgrade de computador", categoria: "Informática", ancora: "informatica" },
  { nome: "Redes e Wi-Fi", categoria: "Informática", ancora: "informatica" },
  { nome: "Reforma e ampliação", categoria: "Obras e construção", ancora: "obras" },
  { nome: "Pintura", categoria: "Obras e construção", ancora: "obras" },
  { nome: "Elétrica e hidráulica", categoria: "Obras e construção", ancora: "obras" },
  { nome: "Consulta nutricional", categoria: "Nutrição", ancora: "nutricao" },
  { nome: "Plano alimentar", categoria: "Nutrição", ancora: "nutricao" },
  { nome: "Reforço escolar", categoria: "Pedagógico", ancora: "pedagogico" },
  { nome: "Alfabetização", categoria: "Pedagógico", ancora: "pedagogico" },
  { nome: "Creche integral ou meio período", categoria: "Creche", ancora: "creche" },
  { nome: "Crochê sob encomenda", categoria: "Crochê e artesanato", ancora: "croche" },
  { nome: "Amigurumi", categoria: "Crochê e artesanato", ancora: "croche" },
];

// Monta o link do WhatsApp já com uma mensagem pronta.
function linkWhatsApp(mensagem) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

// Tira acentos e deixa minúsculo, para a busca achar "croche" e "crochê".
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

document.addEventListener("DOMContentLoaded", () => {
  // Menu do celular
  const botaoMenu = document.querySelector(".menu-botao");
  const menu = document.querySelector(".menu");
  if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", () => {
      const aberto = menu.classList.toggle("aberto");
      botaoMenu.setAttribute("aria-expanded", aberto);
    });
  }

  // Qualquer elemento com data-whats="mensagem" vira link do WhatsApp
  document.querySelectorAll("[data-whats]").forEach((el) => {
    el.href = linkWhatsApp(el.dataset.whats || "Olá! Vim pelo site da Gemini BucaDiCoisa.");
    el.target = "_blank";
    el.rel = "noopener";
  });

  // Ano atual no rodapé
  document.querySelectorAll("[data-ano]").forEach((el) => (el.textContent = new Date().getFullYear()));

  iniciarBusca();
  iniciarFiltros();
});

// Busca "O que você precisa hoje?" da página inicial
function iniciarBusca() {
  const form = document.querySelector(".busca");
  if (!form) return;
  const campo = form.querySelector("input");
  const lista = form.querySelector(".busca-resultados");

  function mostrar(termo) {
    const t = normalizar(termo.trim());
    lista.innerHTML = "";
    if (!t) return lista.classList.remove("aberta");

    const achados = SERVICOS.filter(
      (s) => normalizar(s.nome).includes(t) || normalizar(s.categoria).includes(t)
    ).slice(0, 6);

    if (achados.length === 0) {
      lista.innerHTML = `<li><a href="${linkWhatsApp("Olá! Preciso de: " + termo)}" target="_blank" rel="noopener">
        Não achou? Peça pelo WhatsApp <small>→</small></a></li>`;
    } else {
      achados.forEach((s) => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="servicos.html#${s.ancora}">${s.nome} <small>${s.categoria}</small></a>`;
        lista.appendChild(li);
      });
    }
    lista.classList.add("aberta");
  }

  campo.addEventListener("input", () => mostrar(campo.value));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const primeiro = lista.querySelector("a");
    if (primeiro) window.location.href = primeiro.href;
  });
  document.addEventListener("click", (e) => {
    if (!form.contains(e.target)) lista.classList.remove("aberta");
  });
}

// Filtros por categoria na página de serviços
function iniciarFiltros() {
  const botoes = document.querySelectorAll(".filtro");
  if (!botoes.length) return;
  const servicos = document.querySelectorAll(".servico");

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoes.forEach((b) => b.classList.remove("ativo"));
      botao.classList.add("ativo");
      const cat = botao.dataset.filtro;
      servicos.forEach((s) => s.classList.toggle("oculto", cat !== "todos" && s.id !== cat));
    });
  });
}
