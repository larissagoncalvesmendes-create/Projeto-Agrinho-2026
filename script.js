
// 1. Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('ativo');
});

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('ativo');
  });
});

// 2. Header muda ao rolar
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// 3. Animação dos cards
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visivel');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card').forEach(card => {
  observer.observe(card);
});

// 4. Contador regressivo
const dataFinal = new Date('2026-08-30T23:59:59').getTime();
const spanDias = document.getElementById('dias');

function atualizarContador() {
  const agora = new Date().getTime();
  const distancia = dataFinal - agora;
  const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
  spanDias.textContent = dias > 0? dias : 0;
}
atualizarContador();
setInterval(atualizarContador, 1000 * 60 * 60);

// 5. Botão voltar ao topo
const btnTopo = document.getElementById('btnTopo');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    btnTopo.style.display = 'block';
  } else {
    btnTopo.style.display = 'none';
  }
});

btnTopo.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 6. Galeria com zoom
document.querySelectorAll('.grid-galeria img').forEach(img => {
  img.addEventListener('click', () => {
    window.open(img.src, '_blank');
  });
});

// 7. Ativar link do menu conforme seção
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('ativo');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('ativo');
    }
  });
});

// 8. Efeito de digitação
const tituloHero = document.getElementById('tituloHero');
const textoOriginal = tituloHero.textContent;
tituloHero.textContent = '';
let i = 0;
function digitar() {
  if (i < textoOriginal.length) {
    tituloHero.textContent += textoOriginal.charAt(i);
    i++;
    setTimeout(digitar, 80);
  }
}
setTimeout(digitar, 500);

// 9. QUIZ AGRINHO
const perguntas = [
  {
    pergunta: "Qual tecnologia ajuda o produtor a economizar água na lavoura?",
    opcoes: ["Trator comum", "Agricultura de precisão", "Arado manual", "Queimadas"],
    correta: 1
  },
  {
    pergunta: "O que significa ILPF?",
    opcoes: ["Instituto de Lavoura e Pecuária Familiar", "Integração Lavoura-Pecuária-Floresta", "Indústria de Leite e Produtos do Campo", "Irrigação Local Para Fazendas"],
    correta: 1
  },
  {
    pergunta: "Quanto da vegetação nativa do Brasil é preservada dentro de fazendas?",
    opcoes: ["5%", "10%", "20%", "50%"],
    correta: 2
  },
  {
    pergunta: "Qual prática NÃO é sustentável no agro?",
    opcoes: ["Energia solar na fazenda", "Plantio direto", "Desmatamento ilegal", "Biogás de dejetos"],
    correta: 2
  },
  {
    pergunta: "O programa Agrinho é promovido por qual instituição?",
    opcoes: ["MEC", "SENAR-PR/FAEP", "IBAMA", "EMBRAPA"],
    correta: 1
  }
];

let perguntaAtual = 0;
let pontuacao = 0;
let respondeu = false;

const perguntaTexto = document.getElementById('pergunta-texto');
const opcoesDiv = document.getElementById('opcoes');
const numeroPergunta = document.getElementById('numero-pergunta');
const perguntaContainer = document.getElementById('pergunta-container');
const resultadoContainer = document.getElementById('resultado-container');
const resultadoTitulo = document.getElementById('resultado-titulo');
const resultadoTexto = document.getElementById('resultado-texto');
const pontuacaoFinal = document.getElementById('pontuacao-final');
const btnReiniciar = document.getElementById('btn-reiniciar');

function carregarPergunta() {
  respondeu = false;
  const p = perguntas[perguntaAtual];
  numeroPergunta.textContent = `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;
  perguntaTexto.textContent = p.pergunta;
  opcoesDiv.innerHTML = '';

  p.opcoes.forEach((opcao, index) => {
    const div = document.createElement('div');
    div.classList.add('opcao');
    div.textContent = opcao;
    div.addEventListener('click', () => selecionarOpcao(index));
    opcoesDiv.appendChild(div);
  });
}

function selecionarOpcao(index) {
  if (respondeu) return;
  respondeu = true;

  const opcoes = document.querySelectorAll('.opcao');
  const correta = perguntas[perguntaAtual].correta;

  opcoes[correta].classList.add('correta');

  if (index === correta) {
    pontuacao++;
  } else {
    opcoes[index].classList.add('errada');
  }

  setTimeout(() => {
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
      carregarPergunta();
    } else {
      mostrarResultado();
    }
  }, 1500);
}

function mostrarResultado() {
  perguntaContainer.classList.add('escondido');
  resultadoContainer.classList.remove('escondido');

  const porcentagem = (pontuacao / perguntas.length) * 100;

  if (porcentagem === 100) {
    resultadoTitulo.textContent = "Parabéns! Você é um expert em Agro Sustentável! 🌾";
    resultadoTexto.textContent = "Você acertou todas! Já pode defender o agro brasileiro.";
  } else if (porcentagem >= 60) {
    resultadoTitulo.textContent = "Muito bem! Você manja de agro! 🚜";
    resultadoTexto.textContent = "Você entende que produção e preservação andam juntas.";
  } else {
    resultadoTitulo.textContent = "Quase lá! Continue estudando 🌱";
    resultadoTexto.textContent = "O Agrinho é pra isso: aprender mais sobre o campo.";
  }

  pontuacaoFinal.textContent = `Sua pontuação: ${pontuacao} de ${perguntas.length}`;
}

btnReiniciar.addEventListener('click', () => {
  perguntaAtual = 0;
  pontuacao = 0;
  resultadoContainer.classList.add('escondido');
  perguntaContainer.classList.remove('escondido');
  carregarPergunta();
});

// Inicia o quiz
carregarPergunta();