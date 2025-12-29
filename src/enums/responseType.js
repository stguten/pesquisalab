const responseEnum = Object.freeze({
    USER_CREATED: { status: 201, message: 'Usuario criado com sucesso.' },
    USER_UPDATED: { status: 200, message: 'Usuario atualizado com sucesso.' },
    USER_DELETED: { status: 200, message: 'Usuario deletado com sucesso.' },
    ACCESS_FORBIDDEN: { status: 403, message: 'Acesso negado.' },
    USER_NOT_FOUND: { status: 404, message: 'Usuario nao encontrado.' },
    USER_CONFLICT: { status: 409, message: 'Conflito ao criar usuario.' },   
    SERVER_ERROR: { status: 500, message: 'Erro interno do servidor.' }
});