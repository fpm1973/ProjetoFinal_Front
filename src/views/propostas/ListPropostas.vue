<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Gestão dos Propostas" />
      <!--MENU TOPO-->
      <b-row class="mb-4">
        <b-col cols="1"></b-col>
        <b-col>
          <router-link
            :to="{name:'addProposta'}"
            tag="button"
            title="Adicionar nova proposta"
            class="btn btn-outline-success btn-sm mr-2 mt-2"
          >
            <i class="fas fa-plus-square"></i> 
          </router-link>
          <router-link :to="{name:'admin'}" tag="button" title="Voltar ao menu principal" class="btn btn-outline-info btn-sm mr-2 mt-2">
            <i class="fas fa-bars"></i>
          </router-link>
        </b-col>
        <b-col cols="2"></b-col>
      </b-row>

      <!--TABLE-->
      <b-row>
        <b-col cols="1"></b-col>
        <b-col>
          <table class="table table-striped">
            <thead class="thead-dark">
              <tr>
                <th scope="col">
                  TITULO
                  <i class="fas fa-arrow-up" v-if="sortType===1" @click="sort()"></i>
                  <i class="fas fa-arrow-down" v-else @click="sort()"></i>
                </th>
                <th scope="col">DOCENTE</th>
                <th scope="col">ALUNO</th>
                <th scope="col"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="proposta of propostas" :key="proposta._id">
                <td class="pt-4">{{proposta.titulo}}</td>
                <td class="pt-4">{{ proposta.id_docente ? proposta.id_docente.nome : 'Sem Docente' }}</td>
                <td class="pt-4">{{ proposta.id_aluno ? proposta.id_aluno.nome : 'Sem Aluno' }}</td>
                <td>
                  <router-link
                    :to="{name:'editProposta', params:{propostaId: proposta._id}}"
                    tag="button"
                    title="Editar proposta"
                    class="btn btn-outline-success btn-sm mr-2 mt-2"
                  >
                    <i class="fas fa-edit"></i> 
                  </router-link>
                  <button
                    @click="viewProposta(proposta._id)"
                    type="button"
                    title="Ver proposta" 
                    class="btn btn-outline-success btn-sm mr-2 mt-2"
                  >
                    <i class="fas fa-search"></i> 
                  </button>
                  <button
                    @click="removeProposta(proposta._id)"
                    type="button"
                    title="Remover proposta"
                    class="btn btn-outline-danger btn-sm mr-2 mt-2"
                  >
                    <i class="fas fa-trash-alt"></i> 
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </b-col>
        <b-col cols="2"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { FETCH_PROPOSTAS, REMOVE_PROPOSTA } from "@/store/propostas/proposta.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

export default {
  nome: "ManagePropostas",
  components: {
    HeaderPage
  },
  data: function() {
    return {
      propostas: [],
      sortType: 1
    };
  },
  computed: {
    ...mapGetters("proposta", ["getPropostas", "getMessage"])
  },
  methods: {
    fetchPropostas() {
      this.$store.dispatch(`proposta/${FETCH_PROPOSTAS}`).then(
        () => {
          this.propostas = this.getPropostas;
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    },
    sort() {
      this.propostas.sort(this.compareNames);
      this.sortType *= -1;
    },
    compareNames(u1, u2) {
      if (u1.titulo > u2.titulo) return 1 * this.sortType;
      else if (u1.titulo < u2.titulo) return -1 * this.sortType;
      else return 0;
    },

    viewProposta(id) {
      const proposta = this.propostas.find(proposta => proposta._id === id);

      this.$fire({
        title: proposta.titulo,
        html: this.generateTemplate(proposta)
      });
    },

    generateTemplate(proposta) {
        // Verificamos se o id_docente existe e se tem a propriedade nome
  const nomeDocente = (proposta.id_docente && proposta.id_docente.nome) 
                      ? proposta.id_docente.nome 
                      : "Não atribuído";
  const nomeAluno = (proposta.id_aluno && proposta.id_aluno.nome) 
                      ? proposta.id_aluno.nome 
                      : "Não atribuído";                      

      let response = `
          <p><b>DESCRITIVO:</b> ${proposta.descritivo}</p>
          <p><b>DOCENTE:</b> ${nomeDocente}</p>
          <p><b>ALUNO:</b> ${nomeAluno}</p>
          `
      return response;
    },
    removeProposta(id) {
      this.$confirm(
        "Se sim, clique em OK",
        "Deseja mesmo remover a proposta?",
        "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      ).then(
        () => {
          this.$store.dispatch(`proposta/${REMOVE_PROPOSTA}`, id).then(() => {
            this.$alert(this.getMessage, "Proposta removida!", "success");
            this.fetchPropostas();
          });
        },
        () => {
          this.$alert("Remoção cancelada!", "Informação", "info");
        }
      );
    }
  },
  created() {
    this.fetchPropostas();
  }
};
</script>