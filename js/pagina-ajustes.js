// Lerílio — Ajustes (UC07). Por enquanto, só o contato de emergência.
// © 2026 Dalila Cristina Ferreira. Todos os direitos reservados.

import './aviso.js';
import { contatoDeEmergencia, telefoneTexto } from './dados.js';
import { ligarOuvir, mostrarMensagemGuardada } from './ui.js';

const contato = contatoDeEmergencia();
document.getElementById('contato').textContent = contato
  ? `${contato.nome}, ${telefoneTexto(contato.telefone)}`
  : 'Nenhum contato cadastrado.';
document.getElementById('mudar-contato').textContent = contato ? 'Mudar contato' : 'Cadastrar contato';

ligarOuvir();
mostrarMensagemGuardada();
