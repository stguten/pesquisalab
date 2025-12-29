import pool from '../configs/pg.config.js';
import Usuario from '../models/Usuario.js';

class UsuarioRepository {
    constructor() {
        this.pool = pool;
    }

    async criarUsuario(usuarioData) {
        const query = `
            INSERT INTO pd_pesquisa.usuarios (nome, email, senha, cargo, lattes_url)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
        `;
        const values = [usuarioData.nome, usuarioData.email, usuarioData.senha, usuarioData.cargo, usuarioData.lattesUrl];
        const result = await pool.query(query, values);
        return new Usuario({
            id: result.rows[0].id,
            nome: result.rows[0].nome,
            email: result.rows[0].email,
            senha: result.rows[0].senha,
            cargo: result.rows[0].cargo,
            lattesUrl: result.rows[0].lattes_url
        });
    }

    async listarUsuarios() {
        const query = `SELECT * FROM pd_pesquisa.usuarios`;
        const result = await pool.query(query);
        return result.rows.map(row => new Usuario(row));
    }

    async obterUsuarioPorId(id) {
        const query = ` SELECT * FROM pd_pesquisa.usuarios WHERE id = $1`;
        const values = [id];
        const result = await pool.query(query, values);
        if (result.rows.length === 0) {
            return null;
        }
        return new Usuario(result.rows[0]);
    }

    async obterUsuarioPorEmail(email) {
        const query = ` SELECT * FROM pd_pesquisa.usuarios WHERE email = $1`;
        const values = [email];
        const result = await pool.query(query, values);
        if (result.rows.length === 0) {
            return null;
        }
        return new Usuario(result.rows[0]);
    }

    //TO-DO: Refatorar esse método para aceitar atualização parcial
    async atualizarUsuario(id, partialData) {        
        const fields = [];
        const values = [];
        let index = 1;

        if (partialData.name) {
            fields.push(`name = $${index++}`);
            values.push(partialData.name);
        }
        if (partialData.lattesUrl) {
            fields.push(`lattes_url = $${index++}`);
            values.push(partialData.lattesUrl);
        }

        if (fields.length === 0) return null;

        values.push(id);

        const query = `
            UPDATE usuarios 
            SET ${fields.join(', ')} 
            WHERE id = $${index}
            RETURNING *
        `;

        const { rows } = await pool.query(query, values);
        return rows[0] ? new Usuario(rows[0]) : null;
    }

    async deletarUsuario(id) {
        const query = `DELETE FROM pd_pesquisa.usuarios WHERE id = $1`;
        const values = [id];
        await pool.query(query, values);
        return true;
    }

}

export default UsuarioRepository;