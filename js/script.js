"use strict";

/*
 * AREA DE PERSONALIZACAO
 * Troque os dados abaixo para transformar toda a experiencia.
 */
const pessoa = {
  nome: "Djaynne",
  idade: null,
  relacao: "amizade", // amizade | romance | familia
  dataAniversario: "YYYY-MM-DD",
  paleta: "jardim", // aurora | oceano | dourado | jardim
  cores: {
    accent1: "#FFB5C5",
    accent2: "#FFD8E1",
    accent3: "#FF8FAB",
    bgDeep: "#140711",
    bgMid: "#220b1b",
    bgSoft: "#2f1123",
  },
  apelido: "",
  cidade: "",
  palavrasChave: ["presenca leve", "riso que organiza", "detalhes que acolhem"],
  mensagemInicial:
    "Este começo é um abraço em forma de página: uma lembrança do quanto você é querida e do bem que deixa por onde passa.",
  mensagens: [
    {
      titulo: "Poesia para Djaynne",
      texto:
        "Maria Djaynne,\n\n" +
        "Amizade de verdade não faz barulho.\n" +
        "Ela aparece no cuidado, na presença,\n" +
        "no jeito de ajudar sem esperar nada em troca.\n" +
        "E você é exatamente assim.\n\n" +
        "Você tem um coração bom e isso dá pra sentir.\n" +
        "No jeito educado de tratar todo mundo,\n" +
        "na inteligência que resolve em vez de complicar,\n" +
        "na dedicação que você coloca até nas coisas pequenas.\n\n" +
        "Você ajuda as pessoas porque se importa.\n" +
        "Não pra aparecer, não pra ser elogiada.\n" +
        "Ajuda porque é quem você é.\n" +
        "E isso diz muito sobre você.\n\n" +
        "Tem gente que deixa os dias mais leves só por estar por perto.\n" +
        "Você é dessas.\n" +
        "E quem te conhece sabe o quanto isso faz diferença.\n\n" +
        "Que neste aniversário você receba\n" +
        "um pouco de tudo o que espalha por aí:\n" +
        "respeito, carinho, apoio e coisas boas.\n" +
        "Você merece.\n\n" +
        "Feliz aniversário, Djaynne.\n" +
        "Que a vida continue te cercando de gente boa,\n" +
        "assim como você é pros outros. 💙",
    },
    {
      titulo: "Carta de Daniel",
      texto:
        "**🎉 FELIZ ANIVERSARIO DJAYNE 🎉**\n\n" +
        "Iae Djayne, quero te desejar um feliz aniversário e que Deus abençoe todos os anos da sua vida.\n" +
        "Você é uma pessoa especial pra gente, e eu sei que ninguém vai discordar.\n\n" +
        "Quando te conheci, achei que era uma aluna qualquer, até Raquel dizer que você era a inspetora nova.\n" +
        "No começo nem liguei, mas quando você começou a falar com a gente deu pra ver que era uma pessoa muito legal.\n" +
        "Você é divertida, gentil e sempre ajuda a gente, mesmo quando a gente não merece kkkk.\n\n" +
        "**Obrigado por ser assim. A gente gosta muito da sua amizade.**\n" +
        "Eu não sou muito bom em escrever mensagens, desculpa (o_o).\n\n" +
        "Desculpa pelos parabéns atrasados...\n" +
        "**PARABENS PELOS 21 ANOS, DJAYNE! 🥳**\n\n" +
        "Obs.: Marcel gosta mais de Jean, aceita e deixa eles se amarem kkkkk.\n\n" +
        "Ass.: Daniel 😃",
    },
    {
      titulo: "Carta de Raquel",
      texto:
        "**Feliz aniversário, Nayne!**\n" +
        "Que Deus te abençoe, ilumine sempre seu caminho e que você realize todos os seus desejos.\n\n" +
        "Quero agradecer por tudo que você já fez e sempre faz por todos nós (morro do macaco).\n" +
        "Falando sério: te admiro muito como pessoa e, principalmente, na capoeira.\n\n" +
        "Quando eu era pequena, sempre dizia pra mamãe que quando crescesse queria ser igual a você na capoeira.\n" +
        "Hoje isso não mudou: eu te admiro ainda mais pela mulher que você se tornou.\n" +
        "Você corre atrás do que quer e está sempre disposta a ajudar quem precisa.\n\n" +
        "**Você é incrível e nunca deixe de ser assim.**\n" +
        "O que você precisar, eu vou estar aqui pra ajudar, e os meninos também.\n" +
        "A gente brinca e faz piada, mas te admira muito.\n\n" +
        "Te desejo tudo de bom. Você merece o mundo de coisas boas,\n" +
        "e que essa data se repita por muitos e muitos anos.\n\n" +
        "**Te amo, Nayne. ❤️**\n\n" +
        "Ass.: Raquel",
    },
  ],
  videos: [
    {
      titulo: "Vídeo de Jean",
      contexto:
        "Mensagem de aniversário enviada pelo amigo Jean, com carinho e verdade.",
      etiqueta: "Amigo",
      arquivo: "assets/videos/Jannn.mp4",
      tipo: "video/mp4",
    },
    {
      titulo: "Vídeo de Marcel",
      contexto:
        "Mensagem de aniversário enviada pelo marido Marcel, com amor e parceria.",
      etiqueta: "Marido",
      arquivo: "assets/videos/Marcell.mp4",
      tipo: "video/mp4",
    },
  ],
  surpresaMensagem:
    "Que hoje a vida te devolva, em forma de alegria,\n" +
    "tudo aquilo que você espalha sem perceber\n" +
    "só sendo quem é.",
  encerramento:
    "Que o seu novo ano traga paz no peito,\n" +
    "coragem pra escolher o que te faz bem\n" +
    "e gente sincera pra caminhar ao seu lado.",
  assinatura: "",
};

let typingSession = 0;
let lastInteractionBurst = 0;
let balloonAudioContext = null;
let melancholicTrackController = null;
const VIDEO_GATE_STORAGE_KEY = "birthday-gift.video-gate-unlocked.v1";

function getPerformanceProfile() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const cores =
    typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency > 0
      ? navigator.hardwareConcurrency
      : 4;
  const memory =
    typeof navigator.deviceMemory === "number" && navigator.deviceMemory > 0
      ? navigator.deviceMemory
      : 4;
  const smallViewport = Math.min(window.innerWidth || 1280, window.innerHeight || 720) <= 820;
  const lowPower = reducedMotion || coarsePointer || cores <= 4 || memory <= 4 || smallViewport;

  return {
    reducedMotion,
    lowPower,
    canvasDprCap: lowPower ? 1.25 : 1.75,
    ambientFps: lowPower ? 28 : 42,
    glitterFps: lowPower ? 22 : 34,
    balloonScale: lowPower ? 0.7 : 1,
    confettiScale: lowPower ? 0.68 : 1,
  };
}

function getCappedPixelRatio(maxRatio) {
  const rawRatio = window.devicePixelRatio || 1;
  return Math.max(1, Math.min(rawRatio, maxRatio));
}

function getInitials(name) {
  if (typeof name !== "string" || name.trim().length === 0) return "FA";
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);
  if (parts.length === 0) return "FA";
  return parts.map((part) => part[0].toUpperCase()).join("");
}

function applyRelationTheme() {
  const allowed = new Set(["amizade", "romance", "familia"]);
  const relation =
    typeof pessoa.relacao === "string" ? pessoa.relacao.trim().toLowerCase() : "";
  const normalized = allowed.has(relation) ? relation : "amizade";
  document.body.dataset.relation = normalized;

  const allowedThemes = new Set(["aurora", "oceano", "dourado", "jardim"]);
  const requestedTheme =
    typeof pessoa.paleta === "string" ? pessoa.paleta.trim().toLowerCase() : "";
  document.body.dataset.theme = allowedThemes.has(requestedTheme) ? requestedTheme : "aurora";

  if (pessoa.cores && typeof pessoa.cores === "object") {
    const customKeys = [
      ["accent1", "--accent-1"],
      ["accent2", "--accent-2"],
      ["accent3", "--accent-3"],
      ["bgDeep", "--bg-deep"],
      ["bgMid", "--bg-mid"],
      ["bgSoft", "--bg-soft"],
    ];
    customKeys.forEach(([sourceKey, cssVar]) => {
      const value = pessoa.cores[sourceKey];
      if (typeof value !== "string") return;
      if (!window.CSS || !window.CSS.supports("color", value)) return;
      document.documentElement.style.setProperty(cssVar, value);
    });
  }
}

function isIsoDate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function formatDatePtBR(dateString) {
  if (!isIsoDate(dateString)) return "";
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function inferAge() {
  if (typeof pessoa.idade === "number" && Number.isFinite(pessoa.idade) && pessoa.idade > 0) {
    return pessoa.idade;
  }
  if (!isIsoDate(pessoa.dataAniversario)) return null;
  const birthDate = new Date(`${pessoa.dataAniversario}T00:00:00`);
  if (Number.isNaN(birthDate.getTime())) return null;

  const now = new Date();
  let age = now.getFullYear() - birthDate.getFullYear();
  const monthDiff = now.getMonth() - birthDate.getMonth();
  const hasBirthdayPassed =
    monthDiff > 0 || (monthDiff === 0 && now.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassed) age -= 1;
  return age > 0 ? age : null;
}

function sanitizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function buildHeroIntroText(name, age, formattedDate) {
  const customText = sanitizeText(pessoa.mensagemInicial);
  if (customText) return customText;

  if (formattedDate && age) {
    return `${formattedDate}. Hoje você completa ${age} anos, e quem te ama celebra cada passo da sua caminhada.`;
  }

  if (formattedDate) {
    return `${formattedDate}. Um dia para ser vivido com carinho, riso e gente que torce por você.`;
  }

  return `Hoje é dia de receber carinho de quem te admira de verdade.`;
}

function normalizeMessages() {
  if (!Array.isArray(pessoa.mensagens) || pessoa.mensagens.length === 0) {
    return [
      {
        titulo: "Carta única",
        texto:
          "Hoje eu quis te escrever com calma.\n" +
          "Troque este texto pela sua história real para deixar tudo definitivamente único.",
      },
    ];
  }

  return pessoa.mensagens.map((message, index) => {
    if (typeof message === "string") {
      return {
        titulo: `Carta ${index + 1}`,
        texto: message,
      };
    }
    return {
      titulo: message.titulo || `Carta ${index + 1}`,
      texto: message.texto || "",
    };
  });
}

function setupRevealObserver() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function getBalloonAudioContext() {
  if (balloonAudioContext) return balloonAudioContext;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  balloonAudioContext = new AudioContextClass();
  return balloonAudioContext;
}

function playBalloonPopSound() {
  const context = getBalloonAudioContext();
  if (!context) return;

  if (context.state === "suspended") {
    context.resume().catch(() => {});
  }

  const now = context.currentTime;

  const pitch = context.createOscillator();
  const pitchGain = context.createGain();
  pitch.type = "triangle";
  pitch.frequency.setValueAtTime(420, now);
  pitch.frequency.exponentialRampToValueAtTime(120, now + 0.11);
  pitchGain.gain.setValueAtTime(0.0001, now);
  pitchGain.gain.exponentialRampToValueAtTime(0.18, now + 0.006);
  pitchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

  const noiseLength = Math.floor(context.sampleRate * 0.11);
  const noiseBuffer = context.createBuffer(1, noiseLength, context.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let index = 0; index < noiseLength; index += 1) {
    const envelope = 1 - index / noiseLength;
    noiseData[index] = (Math.random() * 2 - 1) * envelope;
  }

  const noiseSource = context.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  const noiseFilter = context.createBiquadFilter();
  noiseFilter.type = "highpass";
  noiseFilter.frequency.setValueAtTime(900, now);
  const noiseGain = context.createGain();
  noiseGain.gain.setValueAtTime(0.16, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

  pitch.connect(pitchGain).connect(context.destination);
  noiseSource.connect(noiseFilter).connect(noiseGain).connect(context.destination);

  pitch.start(now);
  pitch.stop(now + 0.12);
  noiseSource.start(now);
  noiseSource.stop(now + 0.11);
}

function popBalloon(balloon) {
  if (!(balloon instanceof HTMLElement)) return;
  if (balloon.dataset.popped === "true") return;

  balloon.dataset.popped = "true";
  const computed = window.getComputedStyle(balloon);
  const baseTransform =
    computed.transform && computed.transform !== "none"
      ? computed.transform
      : "translate3d(0, 0, 0)";
  const baseOpacity = Number.parseFloat(computed.opacity) || 0.9;

  balloon.style.animation = "none";
  balloon.animate(
    [
      { transform: baseTransform, opacity: baseOpacity, filter: "saturate(1)" },
      { transform: `${baseTransform} scale(1.14)`, opacity: 1, offset: 0.45 },
      { transform: `${baseTransform} scale(0.09)`, opacity: 0, filter: "brightness(1.4) blur(1px)" },
    ],
    {
      duration: 220,
      easing: "cubic-bezier(0.2, 0.85, 0.2, 1)",
      fill: "forwards",
    }
  );

  const rect = balloon.getBoundingClientRect();
  launchConfetti({
    count: 18,
    duration: 620,
    spread: 110,
    gravity: 0.14,
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  });
  playBalloonPopSound();

  balloon.dispatchEvent(new CustomEvent("balloon-pop"));
  window.setTimeout(() => balloon.remove(), 220);
}

function setupBalloonPopping() {
  document.addEventListener("pointerdown", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const balloon = target.closest(".intro-balloon");
    if (!balloon) return;

    event.preventDefault();
    event.stopPropagation();
    popBalloon(balloon);
  });
}

function spawnIntroBalloons() {
  const container = document.getElementById("introBalloons");
  if (!container) return;

  const profile = getPerformanceProfile();
  if (profile.reducedMotion) return;

  container.innerHTML = "";
  const variants = ["coral", "mint", "gold"];
  const amount = profile.lowPower ? 12 : 18;

  for (let index = 0; index < amount; index += 1) {
    const balloon = document.createElement("span");
    const variant = variants[index % variants.length];
    balloon.className = `intro-balloon intro-balloon--${variant}`;
    balloon.style.left = `${4 + Math.random() * 92}%`;
    balloon.style.setProperty("--dur", `${5.6 + Math.random() * 3.2}s`);
    balloon.style.setProperty("--delay", `${Math.random() * 1.8}s`);
    balloon.style.setProperty("--drift", `${-40 + Math.random() * 80}px`);
    container.append(balloon);
  }
}

function spawnPageBalloon(container, variants) {
  const balloon = document.createElement("span");
  const variant = variants[Math.floor(Math.random() * variants.length)];
  balloon.className = `intro-balloon intro-balloon--${variant} page-balloon`;
  balloon.style.left = `${Math.random() * 100}%`;
  balloon.style.setProperty("--dur", `${11 + Math.random() * 8}s`);
  balloon.style.setProperty("--delay", "0s");
  balloon.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
  balloon.style.setProperty("--scale", `${0.78 + Math.random() * 0.52}`);
  container.append(balloon);
  return balloon;
}

function setupPageBalloons() {
  const container = document.getElementById("pageBalloons");
  if (!container) return;

  const profile = getPerformanceProfile();
  if (profile.reducedMotion) return;

  const variants = ["coral", "mint", "gold"];
  let active = 0;

  const getMaxActive = () => {
    const base = window.innerWidth <= 700 ? 5 : 10;
    return Math.max(3, Math.round(base * profile.balloonScale));
  };

  const spawnOne = () => {
    if (active >= getMaxActive()) return;
    const balloon = spawnPageBalloon(container, variants);
    active += 1;

    let released = false;
    const releaseSlot = () => {
      if (released) return;
      released = true;
      active = Math.max(0, active - 1);
      balloon.remove();
    };

    balloon.addEventListener("animationend", releaseSlot, { once: true });
    balloon.addEventListener("balloon-pop", releaseSlot, { once: true });
  };

  const warmupAmount = getMaxActive();
  for (let index = 0; index < warmupAmount; index += 1) {
    window.setTimeout(spawnOne, index * (profile.lowPower ? 360 : 280));
  }

  const loop = () => {
    if (document.hidden) {
      window.setTimeout(loop, 900);
      return;
    }

    const shouldSpawn = active < getMaxActive();
    if (shouldSpawn) spawnOne();
    const delay = profile.lowPower ? 620 + Math.random() * 980 : 420 + Math.random() * 760;
    window.setTimeout(loop, delay);
  };

  loop();
}

function setupWelcomeOverlay() {
  const overlay = document.getElementById("welcomeOverlay");
  const enterButton = document.getElementById("welcomeEnter");
  if (!overlay || !enterButton) return;

  overlay.classList.add("is-visible");
  document.body.classList.add("is-locked");
  spawnIntroBalloons();

  let hasOpened = false;

  const openGift = () => {
    if (hasOpened) return;
    hasOpened = true;
    overlay.classList.add("is-leaving");
    document.body.classList.remove("is-locked");
    launchConfetti({
      count: 150,
      duration: 2500,
      spread: 320,
      gravity: 0.09,
      fullWidth: true,
    });
    window.setTimeout(() => {
      overlay.classList.remove("is-visible");
      overlay.setAttribute("aria-hidden", "true");
    }, 480);
  };

  enterButton.addEventListener("click", openGift);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay || event.target.classList.contains("welcome-overlay__veil")) {
      openGift();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") openGift();
  });
}

function setupAmbientCanvas() {
  const canvas = document.getElementById("ambientCanvas");
  if (!canvas) return;

  const profile = getPerformanceProfile();
  if (profile.reducedMotion) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let animationId = 0;
  let lastFrame = 0;
  const frameInterval = 1000 / profile.ambientFps;
  const glowSprite = document.createElement("canvas");
  const glowSize = 72;
  glowSprite.width = glowSize;
  glowSprite.height = glowSize;
  const glowContext = glowSprite.getContext("2d");
  if (glowContext) {
    const center = glowSize / 2;
    const gradient = glowContext.createRadialGradient(center, center, 0, center, center, center);
    gradient.addColorStop(0, "rgba(255, 234, 243, 1)");
    gradient.addColorStop(0.58, "rgba(255, 181, 197, 0.42)");
    gradient.addColorStop(1, "rgba(255, 181, 197, 0)");
    glowContext.fillStyle = gradient;
    glowContext.beginPath();
    glowContext.arc(center, center, center, 0, Math.PI * 2);
    glowContext.fill();
  }

  const createParticles = () => {
    const amount = profile.lowPower
      ? Math.max(14, Math.min(26, Math.floor((width * height) / 108000)))
      : Math.max(20, Math.min(42, Math.floor((width * height) / 76000)));
    particles = Array.from({ length: amount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.2,
      r: 1 + Math.random() * 2.4,
      alpha: 0.12 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      pulse: 0.008 + Math.random() * 0.02,
    }));
  };

  const resize = () => {
    const ratio = getCappedPixelRatio(profile.canvasDprCap);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    createParticles();
  };

  const draw = (now = 0) => {
    animationId = window.requestAnimationFrame(draw);
    if (document.hidden) return;
    if (lastFrame !== 0 && now - lastFrame < frameInterval) return;

    const delta = lastFrame === 0 ? 1 : Math.min(2, (now - lastFrame) / 16.67);
    lastFrame = now;
    context.clearRect(0, 0, width, height);

    for (let index = 0; index < particles.length; index += 1) {
      const particle = particles[index];
      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.phase += particle.pulse;

      if (particle.x < -20) particle.x = width + 20;
      if (particle.x > width + 20) particle.x = -20;
      if (particle.y < -20) particle.y = height + 20;
      if (particle.y > height + 20) particle.y = -20;

      const pulse = 0.7 + Math.sin(particle.phase) * 0.25;
      const radius = particle.r * pulse;
      const alpha = Math.max(0.05, Math.min(0.42, particle.alpha * (0.8 + pulse * 0.35)));
      const diameter = radius * 6;
      context.globalAlpha = alpha;
      context.drawImage(
        glowSprite,
        particle.x - diameter / 2,
        particle.y - diameter / 2,
        diameter,
        diameter
      );
    }
    context.globalAlpha = 1;
  };

  resize();
  draw();
  window.addEventListener("resize", resize, { passive: true });

  // keep a reference to avoid lint warnings and ensure intentional side effect
  if (animationId === 0) {
    canvas.dataset.ambient = "idle";
  }
}

function setupGlitterCanvas() {
  const canvas = document.getElementById("glitterCanvas");
  if (!canvas) return;

  const profile = getPerformanceProfile();
  if (profile.reducedMotion) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  let width = 0;
  let height = 0;
  let specks = [];
  let lastFrame = 0;
  const frameInterval = 1000 / profile.glitterFps;

  const createSpecks = () => {
    const amount = profile.lowPower
      ? Math.max(26, Math.min(84, Math.floor((width * height) / 34000)))
      : Math.max(46, Math.min(130, Math.floor((width * height) / 25000)));
    specks = Array.from({ length: amount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: 0.18 + Math.random() * 0.5,
      vx: (Math.random() - 0.5) * 0.18,
      size: 0.6 + Math.random() * 1.5,
      alpha: 0.12 + Math.random() * 0.36,
      twinkle: 0.016 + Math.random() * 0.03,
      phase: Math.random() * Math.PI * 2,
      cross: Math.random() > (profile.lowPower ? 0.975 : 0.92),
    }));
  };

  const resize = () => {
    const ratio = getCappedPixelRatio(profile.canvasDprCap);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    createSpecks();
  };

  const draw = (now = 0) => {
    window.requestAnimationFrame(draw);
    if (document.hidden) return;
    if (lastFrame !== 0 && now - lastFrame < frameInterval) return;

    const delta = lastFrame === 0 ? 1 : Math.min(2, (now - lastFrame) / 16.67);
    lastFrame = now;
    context.clearRect(0, 0, width, height);

    for (let index = 0; index < specks.length; index += 1) {
      const speck = specks[index];
      speck.y += speck.vy * delta;
      speck.x += (speck.vx + Math.sin(speck.phase) * 0.18) * delta;
      speck.phase += speck.twinkle;

      if (speck.y > height + 8 || speck.x < -12 || speck.x > width + 12) {
        speck.y = -6;
        speck.x = Math.random() * width;
      }

      const twinkle = 0.62 + Math.sin(speck.phase) * 0.38;
      const alpha = Math.max(0.05, Math.min(0.5, speck.alpha * twinkle));
      const radius = speck.size * (0.84 + twinkle * 0.28);

      context.beginPath();
      context.arc(speck.x, speck.y, radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 220, 233, ${alpha})`;
      context.fill();

      if (speck.cross && alpha > 0.24) {
        context.strokeStyle = `rgba(255, 181, 197, ${alpha * 0.55})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(speck.x - radius * 2.1, speck.y);
        context.lineTo(speck.x + radius * 2.1, speck.y);
        context.moveTo(speck.x, speck.y - radius * 2.1);
        context.lineTo(speck.x, speck.y + radius * 2.1);
        context.stroke();
      }
    }
  };

  resize();
  draw();
  window.addEventListener("resize", resize, { passive: true });
}

function setupScrollProgress() {
  const progressElement = document.getElementById("scrollProgress");
  if (!progressElement) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressElement.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };

  updateProgress();
  let scheduled = false;
  const scheduleProgressUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      scheduled = false;
      updateProgress();
    });
  };

  window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
  window.addEventListener("resize", scheduleProgressUpdate, { passive: true });
}

function setupStoryNav() {
  const navItems = Array.from(document.querySelectorAll(".story-nav__item"));
  if (navItems.length === 0) return;

  const sectionMap = new Map(
    navItems
      .map((item) => {
        const id = item.dataset.target;
        if (!id) return null;
        const section = document.getElementById(id);
        if (!section) return null;
        return [id, section];
      })
      .filter(Boolean)
  );

  if (sectionMap.size === 0) return;

  const setActive = (id) => {
    navItems.forEach((item) => item.classList.toggle("is-active", item.dataset.target === id));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    {
      threshold: [0.35, 0.55, 0.75],
      rootMargin: "-18% 0px -28% 0px",
    }
  );

  sectionMap.forEach((section) => observer.observe(section));
}

function setupSpotlightCards() {
  const cards = document.querySelectorAll(".spotlight-card");
  if (cards.length === 0) return;

  const { reducedMotion: reduceMotion } = getPerformanceProfile();
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (reduceMotion || !finePointer) return;

  cards.forEach((card) => {
    card.style.setProperty("--spot-x", "50%");
    card.style.setProperty("--spot-y", "50%");
    let nextX = 50;
    let nextY = 50;
    let frameId = 0;
    const renderSpot = () => {
      frameId = 0;
      card.style.setProperty("--spot-x", `${nextX.toFixed(2)}%`);
      card.style.setProperty("--spot-y", `${nextY.toFixed(2)}%`);
    };

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      nextX = ((event.clientX - rect.left) / rect.width) * 100;
      nextY = ((event.clientY - rect.top) / rect.height) * 100;
      if (frameId) return;
      frameId = window.requestAnimationFrame(renderSpot);
    }, { passive: true });

    card.addEventListener("pointerleave", () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      card.style.setProperty("--spot-x", "50%");
      card.style.setProperty("--spot-y", "50%");
    });
  });
}

function setupTiltCards() {
  const { reducedMotion: reduceMotion } = getPerformanceProfile();
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (reduceMotion || !finePointer) return;

  const cards = document.querySelectorAll(".video-card, .letter-card, .section-shell--surprise");

  cards.forEach((card) => {
    if (card.dataset.tiltReady === "true") return;
    card.dataset.tiltReady = "true";
    card.classList.add("tilt-card");

    const maxTilt = card.classList.contains("section-shell--surprise") ? 2.4 : 3.2;
    let nextTiltX = 0;
    let nextTiltY = 0;
    let frameId = 0;
    const renderTilt = () => {
      frameId = 0;
      card.style.setProperty("--tilt-x", `${nextTiltX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${nextTiltY.toFixed(2)}deg`);
    };

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      nextTiltY = (x - 0.5) * maxTilt * 2;
      nextTiltX = (0.5 - y) * maxTilt * 2;
      if (frameId) return;
      frameId = window.requestAnimationFrame(renderTilt);
    }, { passive: true });

    const resetTilt = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    };

    card.addEventListener("pointerleave", resetTilt);
    card.addEventListener("blur", resetTilt);
  });
}

function setupInteractiveRipples() {
  const profile = getPerformanceProfile();
  const reduceMotion = profile.reducedMotion;
  const interactiveTargets = document.querySelectorAll(
    ".btn, .letter-tab, .secret-heart, .story-nav__item"
  );
  interactiveTargets.forEach((target) => {
    target.addEventListener("pointerdown", (event) => {
      if (reduceMotion) return;

      const rect = target.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;

      target.append(ripple);
      window.setTimeout(() => ripple.remove(), 720);

      const now = performance.now();
      const isMainButton = target.classList.contains("btn");
      const isSecretTrigger = target.classList.contains("secret-heart");
      if ((isMainButton || isSecretTrigger) && now - lastInteractionBurst > 360) {
        lastInteractionBurst = now;
        const countBase = isSecretTrigger ? 52 : 34;
        const durationBase = isSecretTrigger ? 1300 : 920;
        launchConfetti({
          count: Math.max(18, Math.round(countBase * profile.confettiScale)),
          duration: Math.round(durationBase * (profile.lowPower ? 0.9 : 1)),
          spread: isSecretTrigger ? 190 : 135,
          gravity: 0.11,
          x: event.clientX,
          y: Math.max(20, event.clientY - 10),
        });
      }
    });
  });
}

function renderHero() {
  const heroName = document.getElementById("heroName");
  const heroLead = document.getElementById("heroLead");
  const heroSubtitle = document.getElementById("heroSubtitle");
  const dedicationBarText = document.getElementById("dedicationBarText");
  const dedicationMonogram = document.getElementById("dedicationMonogram");
  const welcomeTitle = document.getElementById("welcomeTitle");
  const welcomeText = document.getElementById("welcomeText");
  const footerSignature = document.getElementById("footerSignature");
  const closingText = document.getElementById("closingText");
  const titleName = pessoa.nome && pessoa.nome.trim().length > 0 ? pessoa.nome.trim() : "Você";
  const formattedDate = formatDatePtBR(pessoa.dataAniversario);
  const age = inferAge();
  const nickname = sanitizeText(pessoa.apelido);

  document.title = `Feliz Aniversário, ${titleName}`;
  heroName.textContent = titleName;
  if (heroLead) {
    heroLead.textContent = "Hoje, a celebração é toda sua.";
  }
  heroSubtitle.textContent = buildHeroIntroText(titleName, age, formattedDate);
  if (welcomeTitle) {
    welcomeTitle.textContent = nickname ? `${titleName}, hoje e sobre voce.` : `Hoje o foco e ${titleName}.`;
  }
  if (welcomeText) {
    welcomeText.textContent = `Entrar aqui e abrir uma lembrança feita para ${nickname || titleName}.`;
  }
  if (dedicationBarText) {
    dedicationBarText.textContent = `Feito no capricho, pensando em ${titleName}.`;
  }
  if (dedicationMonogram) {
    dedicationMonogram.textContent = getInitials(titleName);
  }
  closingText.textContent = pessoa.encerramento || "Obrigado por existir do seu jeito.";
  footerSignature.textContent = pessoa.assinatura || "";
}

function setupHeroAmbient() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const profile = getPerformanceProfile();
  if (profile.reducedMotion) return;

  const resetPointer = () => {
    hero.style.setProperty("--pointer-x", "0");
    hero.style.setProperty("--pointer-y", "0");
  };

  let nextX = 0;
  let nextY = 0;
  let frameId = 0;
  const applyPointer = () => {
    frameId = 0;
    hero.style.setProperty("--pointer-x", nextX.toFixed(3));
    hero.style.setProperty("--pointer-y", nextY.toFixed(3));
  };

  const updatePointer = (event) => {
    const rect = hero.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    nextX = (event.clientX - rect.left) / rect.width - 0.5;
    nextY = (event.clientY - rect.top) / rect.height - 0.5;
    if (frameId) return;
    frameId = window.requestAnimationFrame(applyPointer);
  };

  resetPointer();
  hero.addEventListener("pointermove", updatePointer, { passive: true });
  hero.addEventListener("pointerleave", () => {
    if (frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
    resetPointer();
  });
}

function setupOrnamentParallax() {
  const orbs = Array.from(document.querySelectorAll(".main-orb"));
  if (orbs.length === 0) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    orbs.forEach((orb, index) => {
      const depth = (index + 1) * 0.045;
      const movement = scrollY * depth;
      orb.style.transform = `translate3d(0, ${movement.toFixed(2)}px, 0)`;
    });
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function loadVideoGateUnlocked() {
  try {
    return window.localStorage.getItem(VIDEO_GATE_STORAGE_KEY) === "1";
  } catch (error) {
    return false;
  }
}

function saveVideoGateUnlocked(isUnlocked) {
  try {
    if (isUnlocked) {
      window.localStorage.setItem(VIDEO_GATE_STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(VIDEO_GATE_STORAGE_KEY);
    }
  } catch (error) {
    // Persistencia e opcional; sem impacto funcional em navegadores restritos.
  }
}

function renderVideos() {
  const videoList = document.getElementById("videoList");
  if (!videoList) return;
  const videos = Array.isArray(pessoa.videos) ? pessoa.videos : [];
  videoList.innerHTML = "";

  const applyVideoGateLock = () => {
    document.body.classList.add("is-video-locked");
  };

  const releaseVideoGateLock = () => {
    document.body.classList.remove("is-video-locked");
  };

  const createVideoPlayer = (videoItem) => {
    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.controlsList = "nodownload";

    const source = document.createElement("source");
    source.src = videoItem.arquivo || "";
    source.type = videoItem.tipo || "video/mp4";
    video.append(source);

    return video;
  };

  const renderUnlockedVideoList = () => {
    videoList.innerHTML = "";

    const intro = document.createElement("article");
    intro.className = "video-empty";

    const heading = document.createElement("h3");
    heading.textContent = "Mensagens liberadas.";
    const text = document.createElement("p");
    text.textContent =
      "Você já desbloqueou o presente. Aqui estão os vídeos para rever quando quiser.";
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "btn btn--ghost video-unlocked__reset";
    reset.textContent = "Rever no modo guiado";
    reset.addEventListener("click", () => {
      saveVideoGateUnlocked(false);
      renderVideos();
    });
    intro.append(heading, text, reset);
    videoList.append(intro);

    videos.forEach((videoItem, index) => {
      const card = document.createElement("article");
      card.className = "video-card";

      const kicker = document.createElement("p");
      kicker.className = "video-card__kicker";
      kicker.textContent =
        videoItem.etiqueta
          ? `${videoItem.etiqueta} • mensagem de aniversário`
          : "mensagem de aniversário";

      const cardHeading = document.createElement("h3");
      cardHeading.textContent = videoItem.titulo || `Vídeo ${index + 1}`;

      const context = document.createElement("p");
      context.textContent =
        videoItem.contexto || "Mensagem de carinho enviada para esse momento.";

      card.append(kicker, cardHeading, context, createVideoPlayer(videoItem));
      videoList.append(card);
    });
  };

  if (videos.length === 0) {
    releaseVideoGateLock();
    saveVideoGateUnlocked(false);
    const fallback = document.createElement("article");
    fallback.className = "video-empty";

    const heading = document.createElement("h3");
    heading.textContent = "Nenhum vídeo por enquanto, e tudo bem.";
    const text = document.createElement("p");
    text.textContent =
      "Se quiser, adicione arquivos em assets/videos e registre no objeto pessoa.videos.";

    fallback.append(heading, text);
    videoList.append(fallback);
    return;
  }

  if (loadVideoGateUnlocked()) {
    releaseVideoGateLock();
    renderUnlockedVideoList();
    return;
  }

  applyVideoGateLock();

  const watched = Array.from({ length: videos.length }, () => false);
  let currentIndex = 0;

  const focusNextSection = () => {
    const cardsSection = document.getElementById("cartas");
    if (cardsSection) {
      cardsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderStep = () => {
    videoList.innerHTML = "";
    const stepIndex = currentIndex;
    const videoItem = videos[stepIndex];
    const isLast = stepIndex === videos.length - 1;
    const completedCount = watched.filter(Boolean).length;

    const card = document.createElement("article");
    card.className = "video-card video-card--gate";

    const status = document.createElement("p");
    status.className = "video-gate__status";
    status.textContent = `mensagem ${String(stepIndex + 1).padStart(2, "0")} de ${String(
      videos.length
    ).padStart(2, "0")} • concluídas: ${completedCount}`;

    const progress = document.createElement("div");
    progress.className = "video-gate__progress";
    videos.forEach((_, index) => {
      const dot = document.createElement("span");
      dot.className = "video-gate__dot";
      if (watched[index]) dot.classList.add("is-done");
      if (index === stepIndex) dot.classList.add("is-current");
      progress.append(dot);
    });

    const kicker = document.createElement("p");
    kicker.className = "video-card__kicker";
    kicker.textContent =
      videoItem.etiqueta
        ? `${videoItem.etiqueta} • mensagem de aniversário`
        : "mensagem de aniversário";

    const heading = document.createElement("h3");
    heading.textContent = videoItem.titulo || `Vídeo ${stepIndex + 1}`;

    const context = document.createElement("p");
    context.textContent =
      videoItem.contexto ||
      "Assista até o final para liberar o próximo vídeo e continuar o presente.";

    const video = createVideoPlayer(videoItem);

    const action = document.createElement("button");
    action.type = "button";
    action.className = "btn btn--primary video-gate__action";
    action.disabled = !watched[stepIndex];
    action.textContent = isLast
      ? "Desbloquear o restante do presente"
      : "Próximo vídeo";

    const helper = document.createElement("p");
    helper.className = "video-gate__helper";
    helper.textContent = watched[stepIndex]
      ? isLast
        ? "Perfeito. Agora você pode liberar as próximas seções."
        : "Vídeo concluído. Avance quando quiser."
      : "Assista este vídeo até o final para continuar.";

    video.addEventListener("ended", () => {
      if (watched[stepIndex]) return;
      watched[stepIndex] = true;
      action.disabled = false;
      helper.textContent = isLast
        ? "Tudo pronto. Clique para desbloquear o restante do presente."
        : "Vídeo concluído. Clique em próximo vídeo.";
      progress.querySelectorAll(".video-gate__dot")[stepIndex]?.classList.add("is-done");
    });

    action.addEventListener("click", () => {
      if (!watched[stepIndex]) return;

      if (isLast) {
        saveVideoGateUnlocked(true);
        releaseVideoGateLock();
        helper.textContent = "Desbloqueado. Você já pode seguir por todo o presente.";
        launchConfetti({ count: 86, duration: 1800, spread: 240, fullWidth: true });
        renderUnlockedVideoList();
        focusNextSection();
        return;
      }

      currentIndex = stepIndex + 1;
      renderStep();
    });

    card.append(status, progress, kicker, heading, context, video, helper, action);
    videoList.append(card);
  };

  renderStep();
}

function typeMessage(element, text) {
  const safeText = typeof text === "string" ? text : "";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasInlineBold = safeText.includes("**");
  if (reduceMotion || hasInlineBold) {
    element.innerHTML = formatLetterContent(safeText);
    element.classList.remove("is-typing");
    return;
  }

  typingSession += 1;
  const currentSession = typingSession;
  element.textContent = "";
  element.classList.add("is-typing");

  let index = 0;
  const write = () => {
    if (currentSession !== typingSession) return;
    if (index >= safeText.length) {
      element.classList.remove("is-typing");
      return;
    }

    const char = safeText[index];
    element.textContent += char;
    index += 1;

    let delay = 28;
    if (char === "\n") delay = 320;
    else if (/[.!?]/.test(char)) delay = 250;
    else if (/[,;:]/.test(char)) delay = 140;
    else if (char === " ") delay = 22;

    window.setTimeout(write, delay);
  };

  write();
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatLetterContent(text) {
  const escaped = escapeHtml(text);
  const withBold = escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  return withBold.replace(/\n/g, "<br>");
}

function renderLetters() {
  const tabsContainer = document.getElementById("letterTabs");
  const letterTitle = document.getElementById("letterTitle");
  const letterText = document.getElementById("letterText");
  const messages = normalizeMessages();
  tabsContainer.innerHTML = "";

  function activateMessage(messageIndex) {
    const selected = messages[messageIndex];
    letterTitle.textContent = selected.titulo;
    typeMessage(letterText, selected.texto);

    tabsContainer
      .querySelectorAll(".letter-tab")
      .forEach((button, index) => button.classList.toggle("is-active", index === messageIndex));
  }

  messages.forEach((message, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "letter-tab";
    button.textContent = message.titulo;
    button.addEventListener("click", () => activateMessage(index));
    tabsContainer.append(button);
  });

  activateMessage(0);
}

function applyRevealStagger() {
  const groups = document.querySelectorAll(".hero, .section");
  groups.forEach((group) => {
    const revealItems = group.querySelectorAll(".reveal");
    revealItems.forEach((item, index) => {
      const current = item.style.getPropertyValue("--stagger");
      if (current && current.trim().length > 0) return;
      item.style.setProperty("--stagger", `${Math.min(index * 80, 520)}ms`);
    });
  });
}

function getMelancholicTrackController() {
  if (melancholicTrackController) return melancholicTrackController;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  const context = new AudioContextClass();
  const master = context.createGain();
  master.gain.value = 0.0001;
  master.connect(context.destination);

  const toneBus = context.createBiquadFilter();
  toneBus.type = "lowpass";
  toneBus.frequency.value = 980;
  toneBus.Q.value = 0.6;
  toneBus.connect(master);

  const progression = [
    [220.0, 261.63, 329.63], // Am
    [174.61, 220.0, 261.63], // F
    [196.0, 233.08, 293.66], // Gm
    [164.81, 207.65, 246.94], // Em
  ];
  const stepDuration = 4.8;
  let stepIndex = 0;
  let schedulerId = 0;
  let running = false;

  const scheduleChord = (startAt, frequencies, length) => {
    frequencies.forEach((frequency, voiceIndex) => {
      const osc = context.createOscillator();
      const voiceGain = context.createGain();
      const voiceFilter = context.createBiquadFilter();
      voiceFilter.type = "lowpass";
      voiceFilter.frequency.value = 820 + voiceIndex * 220;

      osc.type = voiceIndex === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(frequency, startAt);
      osc.detune.setValueAtTime((Math.random() - 0.5) * 7, startAt);

      const peak = voiceIndex === 0 ? 0.07 : 0.045;
      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.exponentialRampToValueAtTime(peak, startAt + 1.2);
      voiceGain.gain.exponentialRampToValueAtTime(peak * 0.55, startAt + length * 0.68);
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, startAt + length);

      osc.connect(voiceFilter).connect(voiceGain).connect(toneBus);
      osc.start(startAt);
      osc.stop(startAt + length + 0.14);
    });

    // nota alta discreta para dar sensação melancólica
    const top = context.createOscillator();
    const topGain = context.createGain();
    top.type = "sine";
    top.frequency.setValueAtTime(frequencies[2] * 2, startAt + length * 0.24);
    topGain.gain.setValueAtTime(0.0001, startAt + length * 0.2);
    topGain.gain.exponentialRampToValueAtTime(0.013, startAt + length * 0.34);
    topGain.gain.exponentialRampToValueAtTime(0.0001, startAt + length * 0.66);
    top.connect(topGain).connect(toneBus);
    top.start(startAt + length * 0.2);
    top.stop(startAt + length * 0.7);
  };

  const scheduleStep = () => {
    if (!running) return;
    const startAt = context.currentTime + 0.05;
    const chord = progression[stepIndex % progression.length];
    scheduleChord(startAt, chord, stepDuration);
    stepIndex += 1;
  };

  melancholicTrackController = {
    async start() {
      if (running) return true;

      if (context.state === "suspended") {
        try {
          await context.resume();
        } catch (error) {
          return false;
        }
      }

      running = true;
      stepIndex = 0;
      const now = context.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.exponentialRampToValueAtTime(0.14, now + 1.7);

      scheduleStep();
      schedulerId = window.setInterval(scheduleStep, 4200);
      return true;
    },
    stop() {
      if (!running) return;
      running = false;
      if (schedulerId) {
        window.clearInterval(schedulerId);
        schedulerId = 0;
      }

      const now = context.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    },
    isRunning() {
      return running;
    },
  };

  return melancholicTrackController;
}

function setupMusicControls() {
  const musicButton = document.getElementById("musicToggle");
  const bgMusic = document.getElementById("bgMusic");
  if (!musicButton || !bgMusic) return;

  bgMusic.volume = 0.18;
  const displayName =
    sanitizeText(pessoa.apelido) || sanitizeText(pessoa.nome) || "você";
  let usingGeneratedTrack = false;

  const setButtonState = (isPlaying, mode = "off") => {
    musicButton.setAttribute("aria-pressed", String(isPlaying));
    if (!isPlaying) {
      musicButton.textContent = "Ativar trilha";
    } else if (mode === "generated") {
      musicButton.textContent = "Pausar trilha";
    } else {
      musicButton.textContent = `Pausar trilha de ${displayName}`;
    }
    musicButton.classList.toggle("is-playing", isPlaying);
  };

  const stopAllMusic = () => {
    if (!bgMusic.paused) bgMusic.pause();
    const generated = getMelancholicTrackController();
    if (generated) generated.stop();
    usingGeneratedTrack = false;
    setButtonState(false);
  };

  const startGeneratedTrack = async () => {
    const generated = getMelancholicTrackController();
    if (!generated) return false;

    const started = await generated.start();
    if (!started) return false;

    usingGeneratedTrack = true;
    setButtonState(true, "generated");
    return true;
  };

  const tryPlayNativeTrack = async () => {
    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === "function") {
      await playPromise;
    }
    await new Promise((resolve) => window.setTimeout(resolve, 140));
    if (bgMusic.paused) throw new Error("native-track-unavailable");
  }

  setButtonState(false);

  musicButton.addEventListener("click", async () => {
    const isActive = musicButton.getAttribute("aria-pressed") === "true";
    if (isActive) {
      stopAllMusic();
      return;
    }

    try {
      await tryPlayNativeTrack();
      usingGeneratedTrack = false;
      setButtonState(true, "native");
    } catch (error) {
      const generatedOk = await startGeneratedTrack();
      if (!generatedOk) {
        musicButton.textContent = "Seu navegador bloqueou o áudio";
        musicButton.disabled = true;
        musicButton.classList.remove("is-playing");
      }
    }
  });

  bgMusic.addEventListener("error", async () => {
    const isActive = musicButton.getAttribute("aria-pressed") === "true";
    if (!isActive || usingGeneratedTrack) return;
    await startGeneratedTrack();
  });
}

function launchConfetti(options = {}) {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  if (!context) return;

  const profile = getPerformanceProfile();
  if (profile.reducedMotion) return;
  const ratio = getCappedPixelRatio(profile.canvasDprCap);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count =
    typeof options.count === "number" && Number.isFinite(options.count)
      ? Math.max(18, Math.min(320, Math.round(options.count * profile.confettiScale)))
      : Math.round(170 * profile.confettiScale);
  const spread =
    typeof options.spread === "number" && Number.isFinite(options.spread)
      ? Math.max(80, Math.min(420, options.spread))
      : 180;
  const gravity =
    typeof options.gravity === "number" && Number.isFinite(options.gravity)
      ? options.gravity
      : 0.12;
  const duration =
    typeof options.duration === "number" && Number.isFinite(options.duration)
      ? Math.max(700, Math.min(5000, options.duration * (profile.lowPower ? 0.9 : 1)))
      : Math.round(profile.lowPower ? 2400 : 3000);
  const burstX =
    typeof options.x === "number" && Number.isFinite(options.x) ? options.x : width * 0.5;
  const burstY =
    typeof options.y === "number" && Number.isFinite(options.y) ? options.y : -20;
  const fullWidth = options.fullWidth === true;

  const colors = ["#FFB5C5", "#FFD8E1", "#FF8FAB", "#FFEAF0", "#F06D95"];
  let pieces = Array.from({ length: count }, () => ({
    x: fullWidth ? Math.random() * width : burstX + (Math.random() - 0.5) * spread,
    y: fullWidth ? -20 - Math.random() * height * 0.32 : burstY - Math.random() * height * 0.35,
    vx: fullWidth ? (Math.random() - 0.5) * 2.8 : (Math.random() - 0.5) * 5.6,
    vy: fullWidth ? 1.2 + Math.random() * 2.2 : 2 + Math.random() * 2.7,
    size: 5 + Math.random() * 8,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
    opacity: 0.95,
    fade: 0.002 + Math.random() * 0.004,
  }));

  const drag = 0.992;
  const start = performance.now();

  function draw(now) {
    context.clearRect(0, 0, width, height);

    pieces.forEach((piece) => {
      piece.vy += gravity;
      piece.vx *= drag;
      piece.vy *= drag;
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.rotation += piece.spin;
      piece.opacity = Math.max(0, piece.opacity - piece.fade);

      context.save();
      context.translate(piece.x, piece.y);
      context.rotate(piece.rotation);
      context.globalAlpha = piece.opacity;
      context.fillStyle = piece.color;
      context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.66);
      context.restore();
    });

    pieces = pieces.filter((piece) => piece.y < height + 30 && piece.opacity > 0.02);

    const elapsed = now - start;
    if (pieces.length > 0 && elapsed < duration) {
      requestAnimationFrame(draw);
    } else {
      context.clearRect(0, 0, width, height);
    }
  }

  requestAnimationFrame(draw);
}

function setupSurprise() {
  const trigger = document.getElementById("secretTrigger");
  const message = document.getElementById("surpriseMessage");
  if (!trigger || !message) return;

  const surpriseAudio = new Audio("assets/audio/surpresa.mp3");
  surpriseAudio.volume = 0.22;
  let activated = false;

  trigger.addEventListener("click", async () => {
    const surpriseText =
      pessoa.surpresaMensagem ||
      "Surpresa: você é uma parte muito bonita da história de quem te ama.";
    message.hidden = false;
    message.textContent = surpriseText;

    launchConfetti();

    if (!activated) {
      activated = true;
      try {
        await surpriseAudio.play();
      } catch (error) {
        // Sem impacto funcional se o arquivo de audio nao existir.
      }
    }
  });
}

function boot() {
  applyRelationTheme();
  setupAmbientCanvas();
  setupGlitterCanvas();
  setupPageBalloons();
  setupBalloonPopping();
  renderHero();
  setupWelcomeOverlay();
  renderVideos();
  renderLetters();
  applyRevealStagger();
  setupScrollProgress();
  setupStoryNav();
  setupSpotlightCards();
  setupHeroAmbient();
  setupOrnamentParallax();
  setupTiltCards();
  setupInteractiveRipples();
  setupMusicControls();
  setupSurprise();
  setupRevealObserver();
}

document.addEventListener("DOMContentLoaded", boot);
