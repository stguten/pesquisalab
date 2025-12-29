import UsuariosService from "../services/Usuarios.service.js";

class UsuariosController {
    constructor() {
        this.usuariosService = new UsuariosService();
    }

    async createUsuario(req, res) {
        try {
            const { nome, email, senha, cargo, lattesUrl } = req.body;
            if(!nome || !email || !senha || !cargo || !lattesUrl) {
                return res.status(400).json({ error: 'Erro: Todos os campos são obrigatórios.' });
            }

            const newUsuario = await this.usuariosService.criarUsuario({ nome, email, senha, cargo, lattesUrl });
            return res.status(201).json(newUsuario);
        } catch (error) {
            console.log(error);
            
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    async getAllUsuarios(req, res) {
        try {
            const usuarios = await this.usuariosService.listarUsuarios();
            res.status(200).json(usuarios);
        } catch (error) {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    async getUsuarioById(req, res) {
        try {
            const { id } = req.params;
            const usuario = await this.usuariosService.obterUsuarioPorId(id);
            if (usuario) {
                res.status(200).json(usuario);
            } else {
                res.status(404).json({ error: 'Usuario not found' });
            }
        } catch (error) {
            if(error.message === 'Usuario nao encontrado.') {
                return res.status(404).json(error.message);
            }           
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    async getUsuarioByEmail(req, res) {
        try {
            const { email } = req.params;
            const usuario = await this.usuariosService.obterUsuarioPorEmail(email);
            if (usuario) {
                res.status(200).json(usuario);
            }
            else {
                res.status(404).json({ error: 'Usuario not found' });
            }
        } catch (error) {          
            if(error.message === 'Usuario nao encontrado.') {
                return res.status(404).json(error.message);
            }
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    async updateUsuario(req, res) {
        try {
            const { id } = req.params;
            const usuarioData = req.body;
            const updatedUsuario = await this.usuariosService.atualizarUsuario(id, usuarioData);
            if (updatedUsuario) {
                res.status(200).json(updatedUsuario);
            } else {
                res.status(404).json({ error: 'Usuario not found' });
            }
        } catch (error) {
            console.log(error);
            
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    async deleteUsuario(req, res) {
        try {
            const { id } = req.params;
            const deleted = await this.usuariosService.deletarUsuario(id);
            if (deleted) {
                res.status(200).json({ message: 'Usuario deleted successfully' });
            } else {
                res.status(404).json({ error: 'Usuario not found' });
            }
        } catch (error) {
            console.log(error);
            
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
}

export default UsuariosController;