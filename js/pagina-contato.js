// Lerílio — cadastrar, mudar e excluir o contato de emergência (UC07: RF10)
// © 2026 Dalila Cristina Ferreira. Todos os direitos reservados.

import './aviso.js';
import { contatoDeEmergencia, salvarContato, excluirContato, limparTelefone, telefoneTexto } from './dados.js';
import { ligarOuvir, confirmar, mostrarMensagem, mensagemNaProximaPagina } from './ui.js';

// Volta para a tela de onde a pessoa veio.
const veioDaEmergencia = new URLSearchParams(location.search).get('de') === 'emergencia';
const destino = veioDaEmergencia ? 'emergencia.html' : 'ajustes.html';

const existente = contatoDeEmergencia();
const campoNome = document.getElementById('nome');
const campoTelefone = document.getElementById('telefone');
const formulario = document.getElementById('formulario');
let alterado = false;

document.getElementById('voltar').href = destino;
if (existente) {
  campoNome.value = existente.nome;
  campoTelefone.value = telefoneTexto(existente.telefone);
  document.getElementById('excluir').hidden = false;
}

formulario.addEventListener('input', () => { alterado = true; });

function marcarErro(campo, idErro, texto) {
  document.getElementById(idErro).textContent = texto;
  campo.setAttribute('aria-invalid', texto ? 'true' : 'false');
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const nome = campoNome.value.trim();
  const telefone = limparTelefone(campoTelefone.value);
  marcarErro(campoNome, 'erro-nome', nome ? '' : 'Digite o nome da pessoa.');
  marcarErro(campoTelefone, 'erro-telefone', telefone ? '' : 'Confira o número: use DDD e telefone, só números.');
  if (!nome) return campoNome.focus();
  if (!telefone) return campoTelefone.focus();

  if (!salvarContato({ nome, telefone })) {
    mostrarMensagem('Não foi possível salvar neste celular.');
    return;
  }
  mensagemNaProximaPagina(`Contato salvo: ${nome}, ${telefoneTexto(telefone)}.`);
  location.href = destino;
});

async function sair(evento) {
  evento.preventDefault();
  if (alterado) {
    const sim = await confirmar('Quer sair sem salvar?', 'O que você digitou nesta tela será perdido.', 'Sair sem salvar', 'Continuar editando');
    if (!sim) return;
  }
  location.href = destino;
}
document.getElementById('voltar').addEventListener('click', sair);
document.getElementById('cancelar').addEventListener('click', sair);

document.getElementById('excluir').addEventListener('click', async () => {
  const sim = await confirmar(`Quer mesmo excluir ${existente.nome}?`, 'Você fica sem contato de emergência até cadastrar outro.', 'Excluir', 'Cancelar');
  if (!sim) return;
  excluirContato();
  mensagemNaProximaPagina('Contato excluído.');
  location.href = destino;
});

ligarOuvir();
