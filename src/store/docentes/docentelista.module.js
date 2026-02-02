import docentelistaService from "@/api/docentelista.service";
import { FETCH_DOCENTES_LISTA, SET_DOCENTES_LISTA, SET_MESSAGE } from "./docentelista.constants";

export default {
    namespaced: true,
    state: {
        docenteslista: [],
        message: ""
    },
    getters: {
        getDocentesLista: state => state.docenteslista,
        getMessage: state => state.message,
    },
    actions: {
        [FETCH_DOCENTES_LISTA]: ({ commit }) => {
            return new Promise((resolve, reject) => {
                docentelistaService.getDocenteslista()
                    .then(res => {
                        // O seu controller envia a lista dentro da propriedade 'body'
                        const data = res.body ? res.body : res;
                        commit(SET_DOCENTES_LISTA, data);
                        resolve(res);
                    })
                    .catch(err => {
                        commit(SET_MESSAGE, err.message);
                        reject(err);
                    });
            });
        }
    },
    mutations: {
        [SET_DOCENTES_LISTA]: (state, docenteslista) => {
            state.docenteslista = docenteslista;
        },
        [SET_MESSAGE]: (state, message) => {
            state.message = message;
        }
    }
};
