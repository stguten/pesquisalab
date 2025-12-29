import PropostaRepository from '../repositories/Propostas.repository.js';
import AreasConhecimento from '../repositories/AreasConhecimento.repository.js';
import UsuarioRepository from '../repositories/Usuario.repository.js';

import ProposalType from '../enums/propostaType.js';
import StatusType from '../enums/statusType.js';

class PropostasService {
    constructor() {
        this.propostaRepository = new PropostaRepository();
        this.areas = new AreasConhecimento();
        this.usuario = new UsuarioRepository();
    }

    async criarProposta(autorId, tipo_proposta, titulo, descricao, requerimentos, area_pesquisa) {
        if (!Object.values(ProposalType).includes(tipo_proposta)) throw new Error('INVALID_PROPOSAL_TYPE');
        if (!await this.areas.listarPorSlug(area_pesquisa)) throw new Error('AREA_PESQUISA_NOT_FOUND');
        if (!await this.usuario.obterUsuarioPorId(autorId)) throw new Error('AUTOR_NOT_FOUND');


        return await this.propostaRepository.criarProposta(autorId, tipo_proposta, titulo, descricao, requerimentos, area_pesquisa);
    }

    async listarPropostas() {
        return await this.propostaRepository.listarPropostas();
    }

    async obterPropostaPorId(id) {
        const proposta = await this.propostaRepository.obterPropostaPorId(id);
        if (!proposta) {
            throw new Error('Proposta nao encontrada.');
        }
        return proposta;
    }

    async obterPropostasPorAutorId(autorId) {        
        if (!await this.usuario.obterUsuarioPorId(autorId)) throw new Error('AUTOR_NOT_FOUND');
        
        const proposta = await this.propostaRepository.obterPropostasPorAutorId(autorId);
        if (!proposta) {
            throw new Error('Proposta nao encontrada.');
        }
        return proposta;
    }

    /* async atualizarProposta(id, { titulo, descricao }) {
        const existingProposal = await this.propostaRepository.obterPropostaPorId(id);
        if (!existingProposal) {
            throw new Error('PROPOSAL_NOT_FOUND');
        }

        // Validações opcionais de Enum se vierem no update
        if (data.status && !Object.values(StatusType).includes(data.status)) {
            throw new Error('INVALID_STATUS_TYPE');
        }
        if (data.type && !Object.values(ProposalType).includes(data.type)) {
            throw new Error('INVALID_PROPOSAL_TYPE');
        }

        return await this.propostaRepository.atualizarProposta(id, { titulo, descricao });
    } */

    async deletarProposta(id) {
        const existingProposal = await this.propostaRepository.obterPropostaPorId(id);
        if (!existingProposal) {
            throw new Error('PROPOSAL_NOT_FOUND');
        }
        return await this.propostaRepository.deletarProposta(id);
    }
}

export default PropostasService;