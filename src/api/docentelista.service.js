import API_URL from './config.js'

export const docentelistaService = {
    async getDocenteslista() {
        const response = await fetch(`${API_URL}/docenteslista`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json'
                // O cabeçalho Authorization foi removido para acesso público
            }
        });
        if (response.ok) {
            return await response.json();
        } else {
            throw Error(handleResponses(response.status));
        }
    }
};

function handleResponses(code) {
    let message = ""
    switch (code) {
        case 401: message = "Acesso negado: O servidor ainda exige autenticação!"; break;
        case 404: message = "Recurso não encontrado no servidor."; break;
        default: message = "Erro ao carregar a lista de docentes."; break;
    }
    return message
}

export default docentelistaService;