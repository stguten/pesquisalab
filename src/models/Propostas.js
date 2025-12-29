import propostaType from '../enums/propostaType.js';
import statusType from '../enums/statusType.js';

class Prosposta {
    constructor({ id, id_autor, tipo_proposta, titulo, descricao, requerimentos, area_pesquisa, status, criado_em, atualizado_em }) {
        this.id = id;
        this.idAutor = id_autor;
        this.tipo = this.#validarTipoProposta(tipo_proposta);
        this.titulo = titulo;
        this.descricao = descricao;
        this.requerimentos = requerimentos;
        this.area = area_pesquisa;
        this.status = status || statusType.ABERTO;
        this.dataCriacao = criado_em;
        this.dataAtualizacao = atualizado_em;
    }

    #validarTipoProposta(type) {
        const tiposValidos = Object.values(propostaType);
        if (!tiposValidos.includes(type)) {
            throw new Error(`Invalid Proposal Type: ${type}`);
        }
        return type;
    }
}

export default Prosposta;