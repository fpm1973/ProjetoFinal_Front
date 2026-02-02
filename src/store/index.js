import Vue from "vue";
import Vuex from "vuex";

import moduleBase from "./module";
import moduleAuth from "./auth/auth.module";

import moduleDocente from "./docentes/docente.module";
import moduleDocentelista from "./docentes/docentelista.module";

import moduleProposta from "./propostas/proposta.module";

import moduleAluno from "./alunos/aluno.module";

Vue.use(Vuex);

export default new Vuex.Store({
  getters: moduleBase.getters,
  mutations: moduleBase.mutations,
  state: moduleBase.state,
  actions: moduleBase.actions,
  modules: {
    auth: moduleAuth,
    docente: moduleDocente,
    docentelista: moduleDocentelista,
    proposta: moduleProposta,
    aluno: moduleAluno
  }
});
