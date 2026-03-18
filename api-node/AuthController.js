const AuthService = require('./AuthService');
const jwt = require('jsonwebtoken');

const SECRET = '7f9e8b1d4c2a5f6e30b9d8c7a1f2e3d4b5a6c7d8e9f0a1b2c3d4e5f6g7h8i9j';

class AuthController {
    login(req, res) {
        const { login, senha } = req.body;
        const usuario = AuthService.validarUsuario(login, senha);

        if (usuario) {
            // O token agora carrega explicitamente o perfil
            const token = jwt.sign(
                { id: usuario.id, perfil: usuario.perfil }, 
                SECRET, 
                { expiresIn: '1h' }
            );

            return res.status(200).json({
                status: "Funcionou!",
                login: usuario.login,
                perfil: usuario.perfil,
                token: token
            });
        }

        return res.status(401).json({ message: "Usuário ou senha inválidos" });
    }

    // Middleware de Validação de Token
    verificarToken(req, res, next) {
        const token = req.headers['x-access-token'];

        if (!token) return res.status(403).json({ message: 'Nenhum token fornecido.' });

        jwt.verify(token, SECRET, (err, decoded) => {
            if (err) return res.status(500).json({ message: 'Falha ao autenticar o token.' });
            
            req.usuario = decoded; // Salva o id e perfil para o próximo middleware
            next();
        });
    }

    // Middleware de Verificação de Perfil (Novo)
    autorizar(perfisPermitidos) {
        return (req, res, next) => {
            if (!req.usuario || !perfisPermitidos.includes(req.usuario.perfil)) {
                return res.status(403).json({ 
                    message: "Acesso Negado: Perfil sem permissão para esta rota." 
                });
            }
            next();
        };
    }
}

module.exports = new AuthController();