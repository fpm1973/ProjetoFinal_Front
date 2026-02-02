import API_URL from './config.js'

export const propostaService = {
    async getPropostas(token) {
        const response = await fetch(`${API_URL}/propostas`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            }
        });
        if (response.ok) {
            return await response.json();
        } else {
            throw Error(handleResponses(response.status));
        }
    },

    async addProposta(token, payload) {
        const response = await fetch(`${API_URL}/propostas`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            },
            body: JSON.stringify(payload)
        })
        if (response.ok) {
            return await response.json();
        } else {
            throw Error(handleResponses(response.status));
        }
    },

    async editProposta(token, payload) {
        const response = await fetch(`${API_URL}/propostas/${payload._id}`, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            },
            body: JSON.stringify(payload)
        });
        if (response.ok) {
            return await response.json();
        } else {
            throw Error(handleResponses(response.status));
        }
    },

    async removeProposta(token, id) {
        const response = await fetch(`${API_URL}/propostas/${id}`, {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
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
        case 401:
            message = "Não está autorizado a executar esta ação!"
            break;
        case 406:
            message = "Ação não aceitável. Verifique se preencheu bem todos os campos!"
            break;
        case 409:
            message = "Já existe uma proposta com este título!"
            break;
        default:
            message = "Mensagem desconhecida"
            break;
    }
    return message
}

export default propostaService;
