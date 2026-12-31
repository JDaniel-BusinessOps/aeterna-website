/* Scripts da página principal (antes ficavam dentro do index.html) */
"use strict";

/* ===== Fotos que se alternam ===== */
const slides = document.querySelectorAll(".mission-slide");
let currentSlide = 0;

function changeSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}

if (slides.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(changeSlide, 4500);
}

/* ===== Formulário de diagnóstico ===== */
// URL do app da Web do Google Apps Script (termina em /exec).
// Ela é pública por natureza: a proteção de verdade fica no Apps Script.
const SHEET_URL = "https://script.google.com/macros/s/AKfycbxAcb4AxbslS3VkeoO1gwJrqdBGurnUVIz7O2zULaqAohINf7rBeZ04tztMop-hU0Iz/exec";
const WHATSAPP = "5541995993139";

const modal = document.getElementById("lead-modal");
const form = document.getElementById("lead-form");
const other = form.elements.dor_outro;
const phone = form.elements.whatsapp;
const openedAt = Date.now();
let sending = false;

// Tira caracteres invisíveis e de controle, junta espaços e limita o tamanho
function clean(value, max) {
  return String(value || "")
    .normalize("NFC")
    .replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

document.querySelectorAll('a[href="#contato"], a[href^="https://wa.me/"]').forEach((link) => {
  if (link.textContent.includes("método") || !modal.showModal) return;
  link.addEventListener("click", (e) => { e.preventDefault(); modal.showModal(); });
});
modal.querySelector(".lead-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

// A página de recursos manda para /#diagnostico, que já abre o formulário
if (window.location.hash === "#diagnostico") {
  if (modal.showModal) modal.showModal();
  else document.getElementById("contato").scrollIntoView();
}

form.addEventListener("change", (e) => {
  if (e.target.name !== "dor") return;
  other.hidden = e.target.value !== "Outro";
  other.required = !other.hidden;
});
form.addEventListener("input", (e) => { if (e.target.setCustomValidity) e.target.setCustomValidity(""); });

function refuse(field, message) {
  field.setCustomValidity(message);
  field.reportValidity();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (sending) return;

  const raw = new FormData(form);
  const lead = {
    dor: clean(raw.get("dor"), 120),
    dor_outro: clean(raw.get("dor_outro"), 200),
    setor: clean(raw.get("setor"), 40),
    faturamento: clean(raw.get("faturamento"), 40),
    nome: clean(raw.get("nome"), 100),
    empresa: clean(raw.get("empresa"), 100),
    whatsapp: clean(raw.get("whatsapp"), 20),
    site: clean(raw.get("site"), 100)
  };

  const digits = lead.whatsapp.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) return refuse(phone, "Digite o número com DDD");
  if (!lead.nome) return refuse(form.elements.nome, "Digite o seu nome");
  if (!lead.empresa) return refuse(form.elements.empresa, "Digite o nome da empresa");
  if (lead.dor === "Outro" && !lead.dor_outro) return refuse(other, "Conte em poucas palavras");
  if (lead.dor !== "Outro") lead.dor_outro = "";

  sending = true;
  setTimeout(() => { sending = false; }, 10000); // evita envio em dobro

  // Robô: preencheu o campo escondido ou enviou rápido demais para uma pessoa
  const looksLikeBot = lead.site !== "" || Date.now() - openedAt < 3000;
  if (SHEET_URL && !looksLikeBot) {
    fetch(SHEET_URL, { method: "POST", mode: "no-cors", body: new URLSearchParams(lead), keepalive: true }).catch(() => {});
  }

  const dor = lead.dor === "Outro" ? lead.dor_outro : lead.dor;
  const text = `Olá! Sou ${lead.nome}, da ${lead.empresa}. Minha principal dor hoje: ${dor}`;
  modal.close();
  window.location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
});
