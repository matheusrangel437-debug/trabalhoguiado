// Cria um usuário de teste com a senha criptografada pelo bcrypt
// Uso: npm run seed -> cria admin / 123456
// node criarUsuario.js joao minhasenha
const bcrypt = require('bcrypt');
require('dotenv').config();
const pool = require('./db');
const login = process.argv[2] || 'admin';
const senha = process.argv[3] || '123456';
const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;
(async () => {
try {
const hash = await bcrypt.hash(senha, SALT_ROUNDS);
await pool.query(
'INSERT INTO usuarios (login, senha) VALUES (?, ?) ON DUPLICATE KEY UPDATE senha =VALUES(senha)',[login, hash]
);
console.log(`Usuário "${login}" criado/atualizado com sucesso.`);
console.log(`Hash salvo no banco: ${hash}`);
} catch (erro) {
console.error('Erro ao criar usuário:', erro.message);
} finally {
await pool.end();
}
})();