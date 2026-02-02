import alunoService from "@/api/aluno.service";
import {
  // Actions
  FETCH_ALUNOS,
  ADD_ALUNO,
  EDIT_ALUNO,
  REMOVE_ALUNO,
  // Mutations
  SET_ALUNOS,
  SET_MESSAGE,
  UPDATE_LIKES
} from "./aluno.constants";

const state = {
  alunos: []
};

const getters = {
  getAlunos: state => state.alunos,
  getAlunosById: state => id => state.alunos.find(aluno => aluno._id === id),
  getMessage: state => state.message,

};

const actions = {
  [FETCH_ALUNOS]: ({ commit, rootState }) => {
    return new Promise((resolve, reject) => {
      alunoService.getAlunos(rootState.auth.token)
        .then(
          res => {
            commit(SET_ALUNOS, res.body);
            resolve(res)
          },
          err => {
            commit(SET_MESSAGE, err.message)
            reject(err)
          });
    })
  },
  [ADD_ALUNO]: ({ commit, rootState }, payload) => {
    return new Promise((resolve, reject) => {
      alunoService.addAluno(rootState.auth.token, payload)
        .then(
          res => {
            commit(SET_MESSAGE, `O aluno ${res.body.nome} foi adicionado com sucesso!`);
            resolve(res)
          }, err => {
            commit(SET_MESSAGE, err.message)
            reject(err)
          });
    });
  },
  [EDIT_ALUNO]: ({ commit, rootState }, payload) => {
    return new Promise((resolve, reject) => {
      alunoService.editAluno(rootState.auth.token, payload)
        .then(
          res => {
            commit(SET_MESSAGE, `O aluno ${res.body.nome} foi atualizado com sucesso!`);
            resolve(res)
          }, err => {
            commit(SET_MESSAGE, err)
            reject(err)
          });
    });
  },
  [REMOVE_ALUNO]: ({ commit, rootState }, id) => {
    return new Promise((resolve, reject) => {
      alunoService.removeAluno(rootState.auth.token, id)
        .then(res => {
          commit(SET_MESSAGE, `O aluno foi removido com sucesso!`);
          resolve(res)
        }, err => {
          commit(SET_MESSAGE, err.message)
          reject(err)
        });
    });
  }
};

export const mutations = {
  [SET_ALUNOS]: (state, alunos) => {
    state.alunos = alunos;
  },
  [SET_MESSAGE]: (state, message) => {
    state.message = message;
  },
  [UPDATE_LIKES]: (state, payload) => {
    state.alunos.forEach(aluno => {
      if (aluno._id === payload.alunotId) {
        aluno.evaluation.push(payload.userId)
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