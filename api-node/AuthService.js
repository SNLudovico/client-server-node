const UsuarioRepository = require('./UsuarioRepository');

class AuthService {
    validarUsuario(login, senha) {
        const usuario = UsuarioRepository.buscarPorLogin(login);
        
        // Verifica se usuário existe e se a senha coincide
        if (usuario && usuario.senha === senha) {
            return usuario;
        }
        return null;
    }
}

module.exports = new AuthService();