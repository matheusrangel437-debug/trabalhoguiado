-- Cria o banco de dados
CREATE DATABASE IF NOT EXISTS banco_login
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
USE banco_login;
-- Cria a tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
id INT AUTO_INCREMENT PRIMARY KEY,
login VARCHAR(50) NOT NULL UNIQUE,
senha VARCHAR(255) NOT NULL, -- hash bcrypt (60 caracteres)
criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);