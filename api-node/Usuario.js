class Usuario {
    constructor(id, login, senha, perfil) {
        this.id = id;
        this.login = login; // Ajustado de 'this.usuario' para 'this.login'
        this.senha = senha;
        this.perfil = perfil;
    }
}

module.exports = Usuario;