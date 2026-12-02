// URL da API (o backend serve o frontend na mesma porta)
const API_URL = 'http://localhost:3000/api';
const form = document.getElementById('formLogin');
const mensagem = document.getElementById('mensagem');
const btnEntrar = document.getElementById('btnEntrar');
form.addEventListener('submit', async (evento) => {
evento.preventDefault();
const login = document.getElementById('login').value.trim();
const senha = document.getElementById('senha').value;
mensagem.textContent = '';
mensagem.className = 'mensagem';
btnEntrar.disabled = true;
btnEntrar.textContent = 'Entrando...';
try {
const resposta = await fetch(`${API_URL}/login`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ login, senha })
});
const dados = await resposta.json();
if (dados.sucesso) {
// Guarda os dados apenas durante a sessão do navegador
sessionStorage.setItem('usuario', JSON.stringify(dados.usuario));
sessionStorage.setItem('senhaDigitada', senha);
window.location.href = 'bemvindo.html';
} else {
mensagem.textContent = 'Login e senha inválidos!';
mensagem.classList.add('erro');
}
} catch (erro) {
mensagem.textContent = 'Não foi possível conectar ao servidor.';
mensagem.classList.add('erro');
} finally {
btnEntrar.disabled = false;
btnEntrar.textContent = 'Entrar';
}
});