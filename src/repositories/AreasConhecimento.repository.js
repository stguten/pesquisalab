import pool from "../configs/pg.config.js";

class AreasConhecimento {
    constructor() {
        this.pool = pool;
    }

    async listarAreas() {
        const query = `SELECT * FROM pd_pesquisa.areas_conhecimento ORDER BY nome ASC`;
        const { rows } = await this.pool.query(query);
        return rows;
    }

    async listarPornNome(nome) {
        const query = `SELECT * FROM pd_pesquisa.areas_conhecimento WHERE nome ILIKE $1`;
        const values = [`%${nome}%`];
        const { rows } = await this.pool.query(query, values);
        return rows;
    }

    async listarPorSlug(slug) {
        const query = `SELECT * FROM pd_pesquisa.areas_conhecimento WHERE slug = $1`;
        const values = [slug];
        const { rows } = await this.pool.query(query, values);
        return rows.length ? rows[0] : null;
    }

}

export default AreasConhecimento;