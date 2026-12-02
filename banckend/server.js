// Servidor Express com rotas de login e cadastro
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const path = require('path');
require('dotenv').config();

const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;

app.use(cors());
app.use(express.json());

// Serve o frontend (pasta ../frontend) em http://localhost:3000
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ---------- ROTA DE LOGIN ----------
app.post('/api/login', async (req, res) => {
  const login = req.body.login?.trim();
  const { senha } = req.body;

  if (!login || !senha) {
    return res.status(400).json({ sucesso: false, mensagem: 'Informe login e senha.' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT id, login, senha, criado_em FROM usuarios WHERE login = ?',
      [login]
    );

    if (rows.length === 0) {
      return res.status(401).json({ sucesso: false, mensagem: 'Login ou senha inválidos.' });
    }

    const usuario = rows[0];
    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

    if (!senhaCorreta) {
      return res.status(401).json({ sucesso: false, mensagem: 'Login ou senha inválidos.' });
    }

    return res.json({
      sucesso: true,
      mensagem: 'Login realizado com sucesso!',
      usuario: {
        id: usuario.id,
        login: usuario.login,
        senhaHash: usuario.senha,
        criado_em: usuario.criado_em
      }
    });
  } catch (erro) {
    console.error('Erro no login:', erro);
    return res.status(500).json({ sucesso: false, mensagem: 'Erro no servidor.' });
  }
});

// ---------- ROTA DE CADASTRO ----------
app.post('/api/cadastrar', async (req, res) => {
  const login = req.body.login?.trim();
  const { senha } = req.body;

  if (!login || !senha) {
    return res.status(400).json({ sucesso: false, mensagem: 'Informe login e senha.' });
  }

  if (senha.length < 6) {
    return res.status(400).json({ sucesso: false, mensagem: 'A senha deve ter pelo menos 6 caracteres.' });
  }

  try {
    const hash = await bcrypt.hash(senha, SALT_ROUNDS);
    const [resultado] = await pool.query(
      'INSERT INTO usuarios (login, senha) VALUES (?, ?)',
      [login, hash]
    );

    return res.status(201).json({
      sucesso: true,
      id: resultado.insertId,
      mensagem: 'Usuário cadastrado!'
    });
  } catch (erro) {
    if (erro.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ sucesso: false, mensagem: 'Esse login já existe.' });
    }
    console.error('Erro no cadastro:', erro);
    return res.status(500).json({ sucesso: false, mensagem: 'Erro no servidor.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
