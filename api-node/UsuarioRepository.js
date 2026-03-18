const Usuario = require('./Usuario');

class UsuarioRepository {
    constructor() {
        this.usuarios = [
            new Usuario(1, "admin", "1234", "Gerente"),
            new Usuario(2, "user1", "1234", "Caixa")
        ];
    }

    buscarPorLogin(login) {
        return this.usuarios.find(u => u.login === login);
    }
}

module.exports = new UsuarioRepository();