import express from './configs/express.config.js';
import usuariosRouter from './routes/usuarios.route.js';
import propostasRouter from './routes/propostas.route.js';

express.use('/usuarios', usuariosRouter);
express.use('/propostas', propostasRouter);

export default express;