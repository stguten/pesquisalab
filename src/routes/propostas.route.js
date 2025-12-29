import {Router} from 'express';
import PropostasController from '../controllers/Propostas.controller.js';

const propostasRouter = Router();
const propostasController = new PropostasController();

propostasRouter.post('/', (req, res) => propostasController.criarProposta(req, res));
propostasRouter.get('/', (req, res) => propostasController.listarPropostas(req, res));
propostasRouter.get('/:id', (req, res) => propostasController.obterPropostaPorId(req, res));
propostasRouter.get('/autor/:autorId', (req, res) => propostasController.obterPropostasPorAutorId(req, res));
//propostasRouter.put('/:id', (req, res) => propostasController.atualizarProposta(req, res));
propostasRouter.delete('/:id', (req, res) => propostasController.deletarProposta(req, res));

export default propostasRouter;