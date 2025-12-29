import PropostasService from '../services/Propostas.service.js';

class PropostasController {
    constructor() {
        this.propostasService = new PropostasService();
    }

    async criarProposta(req, res) {
        const { autorId, tipo_proposta, titulo, descricao, requerimentos, area_pesquisa } = req.body;
        //console.log(req.body);

        if(!autorId || !tipo_proposta || !titulo || !descricao || !requerimentos || !area_pesquisa){
            return res.status(400).json({ error: 'Missing required fields' });
        }

        try {
            const novaProposta = await this.propostasService.criarProposta(autorId, tipo_proposta, titulo, descricao, requerimentos, area_pesquisa);
            return res.status(201).json(novaProposta);
        } catch (error) {
            console.log(error);
            
            return res.status(500).send(error);
        }

    }

    async listarPropostas(req, res) {
        try {
            const propostas = await this.propostasService.listarPropostas();
            res.status(200).json(propostas);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    }

    async obterPropostaPorId(req, res) {
        const { id } = req.params;
        try {
            const proposta = await this.propostasService.obterPropostaPorId(id);
            res.status(200).json(proposta);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    async obterPropostasPorAutorId(req, res) {
        const { autorId } = req.params;

        try {
            const propostas = await this.propostasService.obterPropostasPorAutorId(autorId);
            res.status(200).json(propostas);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

   /*  async atualizarProposta(req, res) {
        const { id } = req.params;
        const { titulo, descricao } = req.body;
        try {
            const propostaAtualizada = await this.propostasService.atualizarProposta(id, { titulo, descricao });
            res.status(200).json(propostaAtualizada);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    } */

    async deletarProposta(req, res) {
        const { id } = req.params;
        try {
            await this.propostasService.deletarProposta(id);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    }
}

export default PropostasController;