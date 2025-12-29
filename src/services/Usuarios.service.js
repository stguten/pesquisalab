import UsuarioRepository from '../repositories/Usuario.repository.js';
import cargos from '../enums/cargos.js';
import bcrypt from 'bcrypt';

class UsuariosService {
    constructor() {
        this.usuarioRepository = new UsuarioRepository();
    }

    async criarUsuario(usuarioData) {
        if (!Object.values(cargos).includes(usuarioData.cargo)) throw new Error('Cargo invalido.');

        const existeUsuario = await this.usuarioRepository.obterUsuarioPorEmail(usuarioData.email);
        if (existeUsuario) throw new Error('Usuario ja cadastrado com esse email.');

        const passwordHash = await bcrypt.hash(usuarioData.senha, 10);
        usuarioData.senha = passwordHash;

        return this.usuarioRepository.criarUsuario(usuarioData);
    }

    async listarUsuarios() {
        return this.usuarioRepository.listarUsuarios();
    }

    async obterUsuarioPorId(id) {
        const usuario = await this.usuarioRepository.obterUsuarioPorId(id);
        if (!usuario) throw new Error('Usuario nao encontrado.');

        return usuario;
    }

    async obterUsuarioPorEmail(email) {
        const usuario = await this.usuarioRepository.obterUsuarioPorEmail(email);
        if (!usuario) throw new Error('Usuario nao encontrado.');

        return usuario;
    }

    async atualizarUsuario(id, usuarioData) {
        return this.usuarioRepository.atualizarUsuario(id, usuarioData);
    }

    async deletarUsuario(id) {
        const existeUsuario = await this.usuarioRepository.obterUsuarioPorId(id);
        if (!existeUsuario) throw new Error('Usuario nao encontrado.');

        return this.usuarioRepository.deletarUsuario(id);
    }
}

export default UsuariosService;