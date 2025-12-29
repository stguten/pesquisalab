import { Router } from 'express';
import UsuariosController from '../controllers/Usuarios.controller.js';

const usuariosRouter = Router();
const usuariosController = new UsuariosController();

usuariosRouter.post('/', (req,res) => usuariosController.createUsuario(req,res));
usuariosRouter.get('/', (req,res) => usuariosController.getAllUsuarios(req,res));
usuariosRouter.get('/:id', (req,res) => usuariosController.getUsuarioById(req,res));
usuariosRouter.get('/email/:email', (req,res) => usuariosController.getUsuarioByEmail(req,res));
usuariosRouter.put('/:id', (req,res) => usuariosController.updateUsuario(req,res));
usuariosRouter.delete('/:id', (req,res) => usuariosController.deleteUsuario(req,res));

export default usuariosRouter;