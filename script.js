/* =========================================================
   SAFE HAVEN – SCRIPT.JS
   All JavaScript: language toggle, chat, forms, community board
   =========================================================
   NOTE: This is a front-end simulation only.
   No data is sent to any server. Everything stays in the browser.
   ========================================================= */

// =========================================================
// DAILY ENCOURAGEMENT MESSAGES
// =========================================================
const ENCOURAGEMENTS_EN = [
  "You are not what happened to you. You are who you choose to become.",
  "Healing is not a straight line — and every step forward, no matter how small, counts.",
  "Your worth is not defined by what you've been through. You are valuable simply because you exist.",
  "It takes immense courage to keep going. We see that courage in you today.",
  "Speaking out, even in a whisper, is an act of extraordinary bravery.",
  "You deserve safety, love, and a life full of peace. That future is still yours.",
  "You are not alone. Right now, thousands of others are walking this path with you.",
  "Seeking help is not weakness — it is one of the strongest things a person can do.",
  "What was done to you was wrong. You are not responsible for someone else's harmful choices.",
  "Today, you don't have to be okay. But tomorrow, support will still be here."
];

const ENCOURAGEMENTS_FR = [
  "Vous n'êtes pas ce qui vous est arrivé. Vous êtes qui vous choisissez de devenir.",
  "La guérison n'est pas une ligne droite — chaque pas en avant compte.",
  "Votre valeur n'est pas définie par ce que vous avez traversé.",
  "Il faut un immense courage pour continuer. Nous voyons ce courage en vous.",
  "Parler, même dans un murmure, est un acte d'une bravoure extraordinaire.",
  "Vous méritez la sécurité, l'amour et une vie pleine de paix.",
  "Vous n'êtes pas seul(e). Des milliers d'autres marchent ce chemin avec vous.",
  "Demander de l'aide n'est pas une faiblesse — c'est l'une des choses les plus courageuses.",
  "Ce qui vous a été fait était mal. Vous n'êtes pas responsable des choix nuisibles d'autrui.",
  "Aujourd'hui, vous n'avez pas à aller bien. Mais demain, le soutien sera toujours là."
];

let encourageIndex = Math.floor(Math.random() * ENCOURAGEMENTS_EN.length);

function newEncouragement() {
  encourageIndex = (encourageIndex + 1) % ENCOURAGEMENTS_EN.length;
  const el = document.getElementById("encourageText");
  if (!el) return;
  const lang = document.documentElement.getAttribute("data-lang") || "en";
  el.style.opacity = 0;
  setTimeout(() => {
    el.textContent = lang === "fr" ? ENCOURAGEMENTS_FR[encourageIndex] : ENCOURAGEMENTS_EN[encourageIndex];
    el.style.opacity = 1;
  }, 250);
}

function initEncouragement() {
  const el = document.getElementById("encourageText");
  if (!el) return;
  const lang = document.documentElement.getAttribute("data-lang") || "en";
  el.textContent = lang === "fr" ? ENCOURAGEMENTS_FR[encourageIndex] : ENCOURAGEMENTS_EN[encourageIndex];
}

// =========================================================
// LANGUAGE TOGGLE (EN / FR)
// =========================================================
function setLang(lang) {
  document.documentElement.setAttribute("data-lang", lang);
  localStorage.setItem("sh_lang", lang);
  document.querySelectorAll("#btnEn").forEach(b => b.classList.toggle("active", lang === "en"));
  document.querySelectorAll("#btnFr").forEach(b => b.classList.toggle("active", lang === "fr"));
  // Update all elements with data-en / data-fr
  document.querySelectorAll("[data-en]").forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) el.textContent = text;
  });
  // Update placeholders
  document.querySelectorAll("[data-placeholder-en]").forEach(el => {
    const ph = el.getAttribute(`data-placeholder-${lang}`);
    if (ph) el.placeholder = ph;
  });
  // Update encouragement
  initEncouragement();
}

function initLang() {
  const saved = localStorage.getItem("sh_lang") || "en";
  setLang(saved);
}

// =========================================================
// NAVBAR SCROLL + HAMBURGER
// =========================================================
function initNavbar() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 20);
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
    // Close when a link is clicked
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }
}

// =========================================================
// EMERGENCY QUICK EXIT
// =========================================================
function quickExit() {
  // Redirect to a neutral, safe-looking website
  window.location.replace("https://www.google.com");
}

// Also allow Escape key to exit
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") quickExit();
});

// =========================================================
// PREVENTION TABS
// =========================================================
function initTabs() {
  document.querySelectorAll(".prevention-tabs .tab-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const tab = this.getAttribute("data-tab");
      // Update buttons
      document.querySelectorAll(".prevention-tabs .tab-btn").forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      // Update content
      document.querySelectorAll(".prevention-section .tab-content").forEach(c => c.classList.remove("active"));
      const target = document.getElementById(`tab-${tab}`);
      if (target) target.classList.add("active");
    });
  });
}

// =========================================================
// ADMIN PAGE: FORM TABS
// =========================================================
function switchFormTab(tab, btn) {
  document.querySelectorAll(".forms-tabs .tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".form-tab-content").forEach(c => c.classList.remove("active"));
  const target = document.getElementById(`tab-${tab}`);
  if (target) target.classList.add("active");
}

// =========================================================
// COUNSELLOR CHAT SIMULATION
// =========================================================

// Predefined counsellor responses (EN)
const COUNSELLOR_RESPONSES_EN = {
  "I'm scared": [
    "I hear you. Being scared is completely understandable, and it shows you are aware of your situation. Can you tell me a little more about what's happening?",
    "You are safe here. Take a deep breath. I'm listening, and I'm not going anywhere.",
    "Your feelings are valid. You don't have to go through this alone. Is there somewhere safe you can be right now?"
  ],
  "I don't know what to do": [
    "That's okay. You don't need to have all the answers right now. Just being here is a brave first step. Would it help if we talked through what's happening?",
    "Let's take it one step at a time. You don't have to figure everything out at once. What feels most pressing for you right now?",
    "Not knowing what to do is normal — especially when you're going through something this hard. I'm here to help you think through your options, at your own pace."
  ],
  "Something happened to me": [
    "Thank you for trusting me with that. I'm so sorry something happened. You don't have to share more than you're comfortable with. I'm here, and I believe you.",
    "I'm glad you reached out. Whatever happened was not your fault. You deserve support and care. Can you tell me a bit about how you're feeling right now?",
    "I hear you. That took real courage to say. You're in a safe space here. Would you like to talk about what happened, or would it help more to talk about next steps?"
  ],
  "I need to talk": [
    "I'm right here, and I have time for you. There's no rush. What's on your mind?",
    "You've come to the right place. This is a safe space to say whatever you need to say. I'm listening.",
    "I'm glad you reached out. You don't have to carry this alone. Talk to me — what would you like to share?"
  ],
  "I'm not sure if it was abuse": [
    "It's very common to feel unsure, especially when abuse comes from someone we know or trust. Whatever you experienced that felt wrong or uncomfortable is worth talking about. Can you tell me a bit more?",
    "You don't need to have a label for it to matter. If something happened that made you feel unsafe, violated, or confused — that's important. I'm here to listen without judgment.",
    "Your uncertainty is completely understandable. Abuse exists on a spectrum, and sometimes it's hard to name. What happened doesn't have to fit a specific definition to deserve support."
  ],
  "I'm worried about someone else": [
    "It's a sign of real care that you're worried about someone. Can you tell me more about the situation? What are you noticing that concerns you?",
    "Supporting someone you care about is important — and it can also be hard. Let's talk about what you've observed and what kind of help might be possible.",
    "Thank you for looking out for someone else. That takes compassion. What's going on, and how can I help you think through this?"
  ],
  "default": [
    "Thank you for sharing that with me. This is a safe space, and whatever you're feeling right now is valid. Can you tell me a bit more about what's going on for you?",
    "I hear you. I want you to know that you're not alone, and there's no judgment here. Take your time — we can talk through this together.",
    "I'm so glad you reached out. What you're going through matters, and you deserve support. How can I best help you right now?",
    "You are safe here. Whatever you want to share — or not share — is completely okay. I'm listening.",
    "It takes courage to reach out, and I want you to know that coming here was the right thing to do. I'm with you.",
    "Your feelings are completely valid. You don't have to go through this alone. I'm here with you, and we'll figure this out together, step by step."
  ]
};

const COUNSELLOR_RESPONSES_FR = {
  "J'ai peur": [
    "Je vous entends. Avoir peur est tout à fait compréhensible. Pouvez-vous me dire un peu plus sur ce qui se passe?",
    "Vous êtes en sécurité ici. Respirez profondément. Je vous écoute.",
    "Vos sentiments sont valides. Vous n'avez pas à traverser cela seul(e)."
  ],
  "Je ne sais pas quoi faire": [
    "C'est normal. Vous n'avez pas besoin d'avoir toutes les réponses maintenant. Être ici est déjà un premier pas courageux.",
    "Prenons les choses une étape à la fois. Qu'est-ce qui vous semble le plus urgent en ce moment?",
    "Ne pas savoir quoi faire est normal. Je suis ici pour vous aider à réfléchir à vos options."
  ],
  "Quelque chose m'est arrivé": [
    "Merci de me faire confiance. Je suis vraiment désolé(e) que cela soit arrivé. Ce n'était pas de votre faute.",
    "Je vous entends. Cela a pris du vrai courage de dire cela. Vous êtes dans un espace sûr ici.",
    "Je vous crois. Vous méritez du soutien et des soins."
  ],
  "J'ai besoin de parler": [
    "Je suis là, et j'ai du temps pour vous. Il n'y a pas de pression. De quoi voulez-vous parler?",
    "Vous êtes au bon endroit. C'est un espace sûr pour dire ce que vous avez besoin de dire.",
    "Je suis content(e) que vous ayez tendu la main. Vous n'avez pas à porter cela seul(e)."
  ],
  "default": [
    "Merci de partager cela avec moi. C'est un espace sûr, et tout ce que vous ressentez est valide.",
    "Je vous entends. Vous n'êtes pas seul(e), et il n'y a aucun jugement ici.",
    "Je suis si content(e) que vous ayez tendu la main. Ce que vous traversez est important.",
    "Vous êtes en sécurité ici. Ce que vous voulez partager — ou ne pas partager — est tout à fait acceptable.",
    "Il faut du courage pour tendre la main, et je veux que vous sachiez que venir ici était la bonne décision."
  ]
};

let chatResponseMap = COUNSELLOR_RESPONSES_EN;

function getCounsellorResponse(input) {
  const lang = document.documentElement.getAttribute("data-lang") || "en";
  chatResponseMap = lang === "fr" ? COUNSELLOR_RESPONSES_FR : COUNSELLOR_RESPONSES_EN;
  const responses = chatResponseMap[input] || chatResponseMap["default"];
  return responses[Math.floor(Math.random() * responses.length)];
}

function appendMessage(text, type) {
  const messagesDiv = document.getElementById("chatMessages");
  if (!messagesDiv) return;
  const msg = document.createElement("div");
  msg.className = `chat-msg ${type}`;
  msg.textContent = text;
  messagesDiv.appendChild(msg);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function showTypingIndicator() {
  const messagesDiv = document.getElementById("chatMessages");
  if (!messagesDiv) return;
  const typing = document.createElement("div");
  typing.className = "chat-msg counsellor-msg";
  typing.id = "typingIndicator";
  typing.textContent = "● ● ●";
  typing.style.opacity = "0.5";
  messagesDiv.appendChild(typing);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = document.getElementById("typingIndicator");
  if (indicator) indicator.remove();
}

function sendChatMessage() {
  const input = document.getElementById("chatInput");
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  appendMessage(text, "user-msg");
  input.value = "";
  showTypingIndicator();
  // Simulate counsellor response after a short delay
  setTimeout(() => {
    removeTypingIndicator();
    const response = getCounsellorResponse(text);
    appendMessage(response, "counsellor-msg");
  }, 1500 + Math.random() * 1000);
}

function sendQuickReply(btn) {
  const lang = document.documentElement.getAttribute("data-lang") || "en";
  const text = btn.getAttribute(`data-${lang}`) || btn.textContent;
  appendMessage(text, "user-msg");
  showTypingIndicator();
  setTimeout(() => {
    removeTypingIndicator();
    const response = getCounsellorResponse(text);
    appendMessage(response, "counsellor-msg");
  }, 1500 + Math.random() * 800);
  // Remove quick replies after first use
  const qr = document.getElementById("quickReplies");
  if (qr) qr.style.display = "none";
}

// Allow Enter key to send message
function initChatKeyboard() {
  const input = document.getElementById("chatInput");
  if (!input) return;
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); sendChatMessage(); }
  });
}

// =========================================================
// HELP PAGE FORMS
// =========================================================
function selectFeeling(btn) {
  document.querySelectorAll(".feeling-pill").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
}

function submitContact() {
  const msg = document.getElementById("contactMessage")?.value.trim();
  if (!msg) {
    showToast("Please write a message before sending.", "warning");
    return;
  }
  document.getElementById("contactFormFields").style.display = "none";
  document.getElementById("contactSuccess").style.display = "block";
}

// =========================================================
// COMMUNITY PAGE
// =========================================================
let selectedCat = "hope";

function selectCat(btn) {
  document.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  selectedCat = btn.getAttribute("data-cat");
}

function showShareForm() {
  const form = document.getElementById("shareFormCard");
  if (form) { form.style.display = "block"; form.scrollIntoView({ behavior: "smooth", block: "start" }); }
}

function hideShareForm() {
  const form = document.getElementById("shareFormCard");
  if (form) form.style.display = "none";
}

// Character counter for story text
function initCharCount() {
  const textarea = document.getElementById("storyText");
  const counter = document.getElementById("charCount");
  if (!textarea || !counter) return;
  textarea.addEventListener("input", () => {
    counter.textContent = textarea.value.length;
    counter.style.color = textarea.value.length > 450 ? "#e05c5c" : "var(--text-light)";
  });
}

// Mock pre-loaded community messages
const SEED_MESSAGES = [
  { name: "Survivor #112", cat: "hope", text: "It took me three years to say the words out loud. I just wanted anyone who's still silent to know: your story matters, and when you're ready, people will listen.", time: "2 days ago", likes: 34 },
  { name: "Warrior", cat: "healing", text: "The counselling sessions changed everything. I used to think what happened to me would define me forever. Now I know it's just one chapter — not the whole book.", time: "5 days ago", likes: 28 },
  { name: "Anonymous", cat: "story", text: "I was 16 when it happened. I'm 24 now. I still have hard days. But I also have hope. Safe spaces like this one made me realize I didn't have to be ashamed.", time: "1 week ago", likes: 41 },
  { name: "Hope", cat: "advice", text: "To anyone supporting a survivor: just saying 'I believe you' can literally change someone's life. Those three words gave me the courage to finally report.", time: "1 week ago", likes: 52 },
  { name: "Voice#7", cat: "hope", text: "You can heal and still have bad days. Healing doesn't mean you're not allowed to feel pain — it means you keep going anyway.", time: "2 weeks ago", likes: 19 },
  { name: "Courage", cat: "healing", text: "Therapy taught me that trauma isn't something to be ashamed of. It's something the body and mind do to survive something unsurvivable. I'm proud of how I survived.", time: "3 weeks ago", likes: 37 },
  { name: "Anonymous", cat: "story", text: "I spent years thinking I was the only one. Coming to this community showed me I wasn't. That alone gave me the strength to seek help.", time: "3 weeks ago", likes: 23 },
  { name: "Parent & Survivor", cat: "advice", text: "If you're a parent reading this: talk to your children. I wish someone had talked to me. Open conversations are the most powerful protection we can give our kids.", time: "1 month ago", likes: 66 }
];

const CAT_LABELS = { hope: "💛 Hope", story: "🗣️ My Story", advice: "🤝 Advice", healing: "🌱 Healing" };
let messages = JSON.parse(localStorage.getItem("sh_messages") || "null") || [...SEED_MESSAGES];

function saveMessages() { try { localStorage.setItem("sh_messages", JSON.stringify(messages)); } catch(e) {} }

function renderMessages() {
  const board = document.getElementById("messagesBoard");
  if (!board) return;
  board.innerHTML = messages.map((m, i) => `
    <div class="message-card reveal" data-index="${i}">
      <span class="mc-cat-badge cat-${m.cat}">${CAT_LABELS[m.cat] || m.cat}</span>
      <p class="mc-text">"${m.text}"</p>
      <div class="mc-footer">
        <span class="mc-author">— ${m.name}</span>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="mc-time">${m.time}</span>
          <button class="mc-like ${m.liked ? 'liked' : ''}" onclick="likeMessage(${i})">
            ${m.liked ? '♥' : '♡'} ${m.likes}
          </button>
        </div>
      </div>
    </div>
  `).join("");
  initReveal();
}

function likeMessage(index) {
  if (!messages[index].liked) {
    messages[index].likes++;
    messages[index].liked = true;
    saveMessages();
    renderMessages();
  }
}

function submitStory() {
  const name = document.getElementById("storyName")?.value.trim() || "Anonymous";
  const text = document.getElementById("storyText")?.value.trim();
  if (!text || text.length < 10) {
    showToast("Please write a message (at least 10 characters).", "warning");
    return;
  }
  const newMsg = { name, cat: selectedCat, text, time: "Just now", likes: 0, liked: false };
  messages.unshift(newMsg);
  saveMessages();
  renderMessages();
  hideShareForm();
  document.getElementById("storyName").value = "";
  document.getElementById("storyText").value = "";
  document.getElementById("charCount").textContent = "0";
  showToast("🕊️ Your message has been shared. Thank you for your voice.");
  // Scroll to board
  document.getElementById("messagesBoard")?.scrollIntoView({ behavior: "smooth" });
}

// =========================================================
// AFFIRMATIONS
// =========================================================
const AFFIRMATIONS = [
  { emoji: "🌟", text: "You are stronger than you know." },
  { emoji: "💛", text: "You are worthy of love and kindness." },
  { emoji: "🌱", text: "Healing happens one small moment at a time." },
  { emoji: "🕊️", text: "Your voice deserves to be heard." },
  { emoji: "🌈", text: "After every storm, there is light." },
  { emoji: "💪", text: "Surviving is an act of extraordinary courage." },
  { emoji: "🤝", text: "You are never truly alone." },
  { emoji: "🌸", text: "Your past does not determine your future." }
];

function renderAffirmations() {
  const container = document.getElementById("affirmationsCarousel");
  if (!container) return;
  container.innerHTML = AFFIRMATIONS.map(a => `
    <div class="aff-card">
      <div class="aff-emoji">${a.emoji}</div>
      <p class="aff-text">${a.text}</p>
    </div>
  `).join("");
}

// =========================================================
// ADMIN FORMS
// =========================================================
function submitVolunteer() {
  const name = document.getElementById("volName")?.value.trim();
  const email = document.getElementById("volEmail")?.value.trim();
  if (!name || !email) {
    showToast("Please fill in your name and email.", "warning");
    return;
  }
  if (!isValidEmail(email)) {
    showToast("Please enter a valid email address.", "warning");
    return;
  }
  document.getElementById("volunteerFormFields").style.display = "none";
  document.getElementById("volunteerSuccess").style.display = "block";
}

function submitPartner() {
  const name = document.getElementById("partName")?.value.trim();
  const email = document.getElementById("partEmail")?.value.trim();
  if (!name || !email) {
    showToast("Please fill in organization name and email.", "warning");
    return;
  }
  if (!isValidEmail(email)) {
    showToast("Please enter a valid email address.", "warning");
    return;
  }
  document.getElementById("partnerFormFields").style.display = "none";
  document.getElementById("partnerSuccess").style.display = "block";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// =========================================================
// SCROLL REVEAL
// =========================================================
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// =========================================================
// TOAST NOTIFICATION
// =========================================================
function showToast(message, type = "success") {
  const existing = document.querySelector(".sh-toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "sh-toast";
  toast.textContent = message;
  Object.assign(toast.style, {
    position: "fixed", bottom: "24px", left: "50%", transform: "translateX(-50%) translateY(20px)",
    background: type === "warning" ? "#e07b54" : "var(--teal)",
    color: "white", padding: "12px 24px", borderRadius: "100px",
    fontFamily: "var(--font-body)", fontSize: "0.92rem", fontWeight: "600",
    zIndex: "9999", boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
    transition: "all 0.3s ease", opacity: "0", maxWidth: "90vw", textAlign: "center"
  });
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = "1"; toast.style.transform = "translateX(-50%) translateY(0)"; }, 50);
  setTimeout(() => {
    toast.style.opacity = "0"; toast.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}

// =========================================================
// INIT
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  initLang();
  initNavbar();
  initEncouragement();
  initReveal();
  initTabs();
  initChatKeyboard();
  initCharCount();
  renderMessages();
  renderAffirmations();

  // Add reveal class to key cards
  document.querySelectorAll(".aw-card, .ncd-card, .step-card, .pc-item, .peer-card, .mission-card, .resource-card").forEach(el => el.classList.add("reveal"));
  initReveal();
});
