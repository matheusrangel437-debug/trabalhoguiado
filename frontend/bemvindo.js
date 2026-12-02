// Lê os dados salvos no login
const usuario = JSON.parse(sessionStorage.getItem('usuario'));
const senhaDigitada = sessionStorage.getItem('senhaDigitada');

// Se não estiver logado, volta para a tela de login
if (!usuario) {
window.location.href = 'index.html';
} else {
document.getElementById('titulo').textContent = `Bem-vindo, ${usuario.login}!`;
document.getElementById('infoId').textContent = usuario.id;
document.getElementById('infoLogin').textContent = usuario.login;
document.getElementById('infoSenha').textContent = senhaDigitada;
document.getElementById('infoHash').textContent = usuario.senhaHash;
document.getElementById('infoData').textContent =
new Date(usuario.criado_em).toLocaleString('pt-BR');
}
// Botão sair: limpa a sessão e volta ao login
document.getElementById('btnSair').addEventListener('click', () => {
sessionStorage.clear();
window.location.href = 'index.html';
});