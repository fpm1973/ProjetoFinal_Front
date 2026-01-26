import docenteService from "@/api/docente.service";
import {
  // Actions
  FETCH_DOCENTES,
  ADD_DOCENTE,
  EDIT_DOCENTE,
  REMOVE_DOCENTE,
  // Mutations
  SET_DOCENTES,
  SET_MESSAGE,
  UPDATE_LIKES
} from "./docente.constants";

const state = {
  docentes: []
};

const getters = {
  getDocentes: state => state.docentes,
  getDocentesById: state => id => state.docentes.find(docente => docente._id === id),
  getMessage: state => state.message,

};

const actions = {
  [FETCH_DOCENTES]: ({ commit, rootState }) => {
    return new Promise((resolve, reject) => {
      docenteService.getDocentes(rootState.auth.token)
        .then(
          res => {
            commit(SET_DOCENTES, res.body);
            resolve(res)
          },
          err => {
            commit(SET_MESSAGE, err.message)
            reject(err)
          });
    })
  },
  [ADD_DOCENTE]: ({ commit, rootState }, payload) => {
    return new Promise((resolve, reject) => {
      docenteService.addDocente(rootState.auth.token, payload)
        .then(
          res => {
            commit(SET_MESSAGE, `O docente ${res.body.nome} foi adicionado com sucesso!`);
            resolve(res)
          }, err => {
            commit(SET_MESSAGE, err.message)
            reject(err)
          });
    });
  },
  [EDIT_DOCENTE]: ({ commit, rootState }, payload) => {
    return new Promise((resolve, reject) => {
      docenteService.editDocente(rootState.auth.token, payload)
        .then(
          res => {
            commit(SET_MESSAGE, `O docente ${res.body.nome} foi atualizado com sucesso!`);
            resolve(res)
          }, err => {
            commit(SET_MESSAGE, err)
            reject(err)
          });
    });
  },
  [REMOVE_DOCENTE]: ({ commit, rootState }, id) => {
    return new Promise((resolve, reject) => {
      docenteService.removeDocente(rootState.auth.token, id)
        .then(res => {
          commit(SET_MESSAGE, `O docente foi removido com sucesso!`);
          resolve(res)
        }, err => {
          commit(SET_MESSAGE, err.message)
          reject(err)
        });
    });
  }
};

export const mutations = {
  [SET_DOCENTES]: (state, docentes) => {
    state.docentes = docentes;
  },
  [SET_MESSAGE]: (state, message) => {
    state.message = message;
  },
  [UPDATE_LIKES]: (state, payload) => {
    state.docentes.forEach(docente => {
      if (docente._id === payload.docenteId) {
        docente.evaluation.push(payload.userId)
      }
    });
  }
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
}