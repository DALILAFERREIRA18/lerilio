// Lerílio — pedir ajuda (UC05: RF11, RF12, RN02)
// © 2026 Dalila Cristina Ferreira. Todos os direitos reservados.
//
// Esta é a ÚNICA página que não carrega o aviso.js, de propósito: o aviso de
// remédio ocupa a tela inteira e não pode cobrir um pedido de ajuda. O remédio
// continua pendente e o aviso aparece quando a pessoa sair daqui.

import { contatoDeEmergencia, telefoneTexto } from './dados.js';
import { ligarOuvir, mostrarMensagemGuardada } from './ui.js';
import { parar } from './voz.js';

const SAMU = { nome: 'o SAMU', telefone: '192', samu: true };

const titulo = document.getElementById('titulo');
const detalhe = document.getElementById('detalhe');
const numero = document.getElementById('numero');
const acoes = document.getElementById('acoes');

const numeroNaTela = (quem) => (quem.samu ? '192' : telefoneTexto(quem.telefone));

// O navegador não informa se o aparelho faz ligações; celular é a melhor pista.
const pareceCelular = /Android|iPhone/i.test(navigator.userAgent);

// Troca o conteúdo da tela. O foco vai para o título, e o leitor de tela o anuncia.
function mostrar({ pergunta, texto = '', telefone = '', botoes }) {
  parar();
  titulo.textContent = pergunta;
  detalhe.textContent = texto;
  detalhe.hidden = !texto;
  numero.textContent = telefone;
  numero.hidden = !telefone;
  acoes.replaceChildren(...botoes.map(([rotulo, classe, aoTocar]) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = `botao ${classe}`;
    botao.textContent = rotulo;
    botao.addEventListener('click', aoTocar);
    return botao;
  }));
  titulo.focus();
}

const irParaInicio = () => { location.href = 'index.html'; };
const botaoSamu = ['Ligar para o SAMU (192)', 'botao-samu', () => perguntarSamu()];

// Tela principal: pergunta sobre o contato, ou avisa que ainda não há contato.
function inicio() {
  const contato = contatoDeEmergencia();
  if (!contato) {
    mostrar({
      pergunta: 'Você ainda não tem contato de emergência.',
      texto: 'Cadastre uma pessoa de confiança ou ligue para o SAMU.',
      botoes: [
        botaoSamu,
        ['Cadastrar agora', 'botao-contorno', () => { location.href = 'contato.html?de=emergencia'; }]
      ]
    });
    return;
  }
  mostrar({
    pergunta: `Quer que eu ligue para ${contato.nome}?`,
    texto: `Contato de emergência\n${numeroNaTela(contato)}`,
    botoes: [
      ['Ligar', 'botao-ligar', () => ligar(contato)],
      ['Cancelar', 'botao-contorno', irParaInicio],
      botaoSamu
    ]
  });
}

function perguntarSamu() {
  mostrar({
    pergunta: 'Quer ligar para o SAMU, 192?',
    texto: 'O SAMU atende emergências de saúde.',
    botoes: [
      ['Ligar', 'botao-ligar', () => ligar(SAMU)],
      ['Cancelar', 'botao-contorno', inicio]
    ]
  });
}

// Só é chamada pelo botão Ligar (RN02). O app abre o discador; quem liga é a pessoa.
function ligar(quem) {
  if (!pareceCelular) {
    mostrar({
      pergunta: `Ligue para ${quem.nome} de um telefone.`,
      texto: 'Este aparelho não faz ligações. O número é:',
      telefone: numeroNaTela(quem),
      botoes: [['Voltar', 'botao-contorno', inicio]]
    });
    return;
  }
  // Esta tela já fica pronta para quando a pessoa voltar do telefone.
  mostrar({
    pergunta: `Conseguiu falar com ${quem.nome}?`,
    texto: 'Se ninguém atendeu, você pode tentar de novo.',
    telefone: numeroNaTela(quem),
    botoes: [
      ['Tentar de novo', 'botao-ligar', quem.samu ? perguntarSamu : inicio],
      ...(quem.samu ? [] : [botaoSamu]),
      ['Consegui, voltar ao início', 'botao-contorno', irParaInicio]
    ]
  });
  location.href = quem.samu ? 'tel:192' : `tel:+55${quem.telefone}`;
}

inicio();
ligarOuvir();
mostrarMensagemGuardada();
