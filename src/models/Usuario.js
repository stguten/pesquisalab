import cargosEnum from '../enums/cargos.js';

class Usuario {
    constructor({ id, nome, email, senha, cargo, lattesUrl }) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.senha = senha; 
        this.cargo = this.#validarCargo(cargo);
        this.lattesUrl = lattesUrl;
    }

    #validarCargo(cargo) {
        const cargosValidos = Object.values(cargosEnum);
        if (!cargosValidos.includes(cargo)) {
            throw new Error(`Invalid User Role: ${cargo}`);
        }
        return cargo;
    }
}

export default Usuario;