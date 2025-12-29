import pool from '../configs/pg.config.js';
import Proposta from '../models/Propostas.js';

class PropostaRepository {
    constructor() {
        this.pool = pool;
    }

    async criarProposta(autorId, tipo_proposta, titulo, descricao, requerimentos, area_pesquisa) {
        const client = await pool.connect();
        try {
            const query = 
                `INSERT INTO 
                    pd_pesquisa.propostas (id_autor, tipo_proposta, titulo, descricao, requerimentos, area_pesquisa)
                VALUES 
                    ($1, $2, $3, $4, $5, $6)
                RETURNING *`;
            const values = [autorId, tipo_proposta, titulo, descricao, requerimentos, area_pesquisa];

            const { rows } = await client.query(query, values);
            
            await client.query('COMMIT');


            return new Proposta(rows[0]);
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    }

    async listarPropostas() {
        const query = `SELECT * FROM pd_pesquisa.propostas ORDER BY criado_em DESC`;
        const { rows } = await pool.query(query);
        return rows.map(row => new Proposta(row));
    }

    async obterPropostaPorId(id) {
        const query = `SELECT * FROM pd_pesquisa.propostas WHERE id = $1`;
        const { rows } = await pool.query(query, [id]);
        return rows.length ? new Proposta(rows[0]) : null;
    }

    async obterPropostasPorAutorId(autorId) {
        const query = `SELECT * FROM pd_pesquisa.propostas WHERE id_autor = $1 ORDER BY criado_em DESC`;
        const { rows } = await pool.query(query, [autorId]);
        return rows.map(row => new Proposta(row));
    }

    /* async atualizarProposta(id, partialData) {
        const query = `
            UPDATE pd_pesquisa.propostas 
            SET ${fields.join(', ')} 
            WHERE id = $${index}
            RETURNING *
        `;

        const { rows } = await pool.query(query, values);
        return rows.length ? new Proposta(rows[0]) : null;
    } */

    async deletarProposta(id) {
        const query = `DELETE FROM pd_pesquisa.propostas WHERE id = $1 RETURNING id`;
        const { rows } = await pool.query(query, [id]);
        return rows.length > 0;
    }
}
export default PropostaRepository;