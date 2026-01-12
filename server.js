const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bcrypt = require('bcrypt'); // Importante para segurança
const app = express();

app.use(cors());
app.use(express.json());

// Conecta ao banco (ou cria se não existir)
const db = new sqlite3.Database('./seu_arquivo.db');

// Cria a tabela de usuários se ela não existir
db.run(`CREATE TABLE IF NOT EXISTS usuarios_login (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    senha TEXT
)`);

// Rota de Cadastro
app.post('/cadastro', async (req, res) => {
    const { email, senha } = req.body;
    
    // Criptografa a senha antes de salvar
    const hashSenha = await bcrypt.hash(senha, 10);

    db.run("INSERT INTO usuarios_login (email, senha) VALUES (?, ?)", [email, hashSenha], (err) => {
        if (err) {
            return res.status(400).json({ erro: "E-mail já cadastrado ou erro no banco." });
        }
        res.json({ mensagem: "Usuário criado com sucesso!" });
    });
});

// Rota de Login
app.post('/login', (req, res) => {
    const { email, senha } = req.body;

    db.get("SELECT * FROM usuarios_login WHERE email = ?", [email], async (err, user) => {
        if (err || !user) {
            return res.status(400).json({ erro: "Usuário não encontrado." });
        }

        // Verifica se a senha bate com a criptografia
        const senhaValida = await bcrypt.compare(senha, user.senha);
        
        if (senhaValida) {
            res.json({ mensagem: "Login autorizado!", token: "sim_pode_entrar" });
        } else {
            res.status(401).json({ erro: "Senha incorreta." });
        }
    });
});

// Rota de Consulta (A mesma de antes)
app.get('/consulta/:cpf', (req, res) => {
    const cpf = req.params.cpf;
    db.get("SELECT * FROM usuarios WHERE cpf = ?", [cpf], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(row || { message: "Não encontrado" });
    });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
