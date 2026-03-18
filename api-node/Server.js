const express = require('express');
const AuthController = require('./AuthController');

const app = express();
app.use(express.json());

// Rota Pública
app.post('/login', (req, res) => AuthController.login(req, res));

// Rota Protegida: Apenas Gerente
app.get('/gerente/dashboard', 
    AuthController.verificarToken, 
    AuthController.autorizar(['Gerente']), 
    (req, res) => res.json({ message: "Bem-vindo ao painel do Gerente." })
);

// Rota Protegida: Apenas Caixa
app.get('/caixa/vendas', 
    AuthController.verificarToken, 
    AuthController.autorizar(['Caixa']), 
    (req, res) => res.json({ message: "Bem-vindo ao sistema de Caixa." })
);

// Rota Protegida: Ambos
app.get('/estoque', 
    AuthController.verificarToken, 
    AuthController.autorizar(['Gerente', 'Caixa']), 
    (req, res) => res.json({ message: "Consulta de estoque liberada." })
);

app.listen(3000, '0.0.0.0', () => {
    console.log("Servidor rodando com controle de perfil na porta 3000");
});