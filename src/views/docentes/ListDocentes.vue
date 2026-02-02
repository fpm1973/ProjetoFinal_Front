<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Gestão dos Docentes" />
      <!--MENU TOPO-->
      <b-row class="mb-4">
        <b-col cols="1"></b-col>
        <b-col>
          <router-link
            :to="{name:'addDocente'}"
            tag="button"
            title="Adicionar novo docente"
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
                  NOME
                  <i class="fas fa-arrow-up" v-if="sortType===1" @click="sort()"></i>
                  <i class="fas fa-arrow-down" v-else @click="sort()"></i>
                </th>
                <th scope="col">CURSO</th>
                <th scope="col"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="docente of docentes" :key="docente._id">
                <td class="pt-4">{{docente.nome}}</td>
                <td class="pt-4">{{docente.curso}}</td>
                <td>
                  <router-link
                    :to="{name:'editDocente', params:{docenteId: docente._id}}"
                    tag="button"
                    title="Editar docente"
                    class="btn btn-outline-success btn-sm mr-2 mt-2"
                  >
                    <i class="fas fa-edit"></i> 
                  </router-link>
                  <button
                    @click="viewDocente(docente._id)"
                    type="button"
                    title="Ver docente" 
                    class="btn btn-outline-success btn-sm mr-2 mt-2"
                  >
                    <i class="fas fa-search"></i> 
                  </button>
                  <button
                    @click="removeDocente(docente._id)"
                    type="button"
                    title="Remover docente"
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
import { FETCH_DOCENTES, REMOVE_DOCENTE } from "@/store/docentes/docente.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

export default {
  nome: "ManageDocentes",
  components: {
    HeaderPage
  },
  data: function() {
    return {
      docentes: [],
      sortType: 1
    };
  },
  computed: {
    ...mapGetters("docente", ["getDocentes", "getMessage"])
  },
  methods: {
    fetchDocentes() {
      this.$store.dispatch(`docente/${FETCH_DOCENTES}`).then(
        () => {
          this.docentes = this.getDocentes;
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    },
    sort() {
      this.docentes.sort(this.compareNames);
      this.sortType *= -1;
    },
    compareNames(u1, u2) {
      if (u1.nome > u2.nome) return 1 * this.sortType;
      else if (u1.nome < u2.nome) return -1 * this.sortType;
      else return 0;
    },

    viewDocente(id) {
      const docente = this.docentes.find(docente => docente._id === id);

      this.$fire({
        title: docente.nome,
        html: this.generateTemplate(docente)
      });
    },

    generateTemplate(docente) {
      let response = `
          <p><b>EMAIL:</b> ${docente.email}</p>
          <p><b>CURSO:</b> ${docente.curso}</p>`
      return response;
    },
    removeDocente(id) {
      this.$confirm(
        "Se sim, clique em OK",
        "Deseja mesmo remover o docente?",
        "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      ).then(
        () => {
          this.$store.dispatch(`docente/${REMOVE_DOCENTE}`, id).then(() => {
            this.$alert(this.getMessage, "Docente removido!", "success");
            this.fetchDocentes();
          });
        },
        () => {
          this.$alert("Remoção cancelada!", "Informação", "info");
        }
      );
    }
  },
  created() {
    this.fetchDocentes();
  }
};
</script>