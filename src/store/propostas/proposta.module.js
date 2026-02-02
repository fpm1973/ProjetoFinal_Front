import propostaService from "@/api/proposta.service";
import {
    // Actions
    FETCH_PROPOSTAS,
    ADD_PROPOSTA,
    EDIT_PROPOSTA,
    REMOVE_PROPOSTA,
    // Mutations
    SET_PROPOSTAS,
    SET_MESSAGE
} from "./proposta.constants";

const state = {
    propostas: []
};

const getters = {
    getPropostas: state => state.propostas,
    getPropostasById: state => id => state.propostas.find(proposta => proposta._id === id),
    getMessage: state => state.message,

};

const actions = {
    [FETCH_PROPOSTAS]: ({ commit, rootState }) => {
        return new Promise((resolve, reject) => {
            propostaService.getPropostas(rootState.auth.token)
                .then(
                    res => {
                        commit(SET_PROPOSTAS, res.body);
                        resolve(res)
                    },
                    err => {
                        commit(SET_MESSAGE, err.message)
                        reject(err)
                    });
        })
    },
    [ADD_PROPOSTA]: ({ commit, rootState }, payload) => {
        return new Promise((resolve, reject) => {
            propostaService.addProposta(rootState.auth.token, payload)
                .then(
                    res => {
                        commit(SET_MESSAGE, `A proposta ${res.body.titulo} foi adicionada com sucesso!`);
                        resolve(res)
                    }, err => {
                        commit(SET_MESSAGE, err.message)
                        reject(err)
                    });
        });
    },
    [EDIT_PROPOSTA]: ({ commit, rootState }, payload) => {
        return new Promise((resolve, reject) => {
            propostaService.editProposta(rootState.auth.token, payload)
                .then(
                    res => {
                        commit(SET_MESSAGE, `A proposta ${res.body.titulo} foi atualizada com sucesso!`);
                        resolve(res)
                    }, err => {
                        commit(SET_MESSAGE, err)
                        reject(err)
                    });
        });
    },
    [REMOVE_PROPOSTA]: ({ commit, rootState }, id) => {
        return new Promise((resolve, reject) => {
            propostaService.removeProposta(rootState.auth.token, id)
                .then(res => {
                    commit(SET_MESSAGE, `A proposta foi removida com sucesso!`);
                    resolve(res)
                }, err => {
                    commit(SET_MESSAGE, err.message)
                    reject(err)
                });
        });
    }
};

export const mutations = {
    [SET_PROPOSTAS]: (state, propostas) => {
        state.propostas = propostas;
    },
    [SET_MESSAGE]: (state, message) => {
        state.message = message;
    }
};

export default {
    namespaced: true,
    state,
    getters,
    actions,
    mutations
}