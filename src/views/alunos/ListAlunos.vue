<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Gestão dos Alunos" />
      <!--MENU TOPO-->
      <b-row class="mb-4">
        <b-col cols="1"></b-col>
        <b-col>
          <router-link
            :to="{name:'addAluno'}"
            tag="button"
            title="Adicionar novo aluno"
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
              <tr v-for="aluno of alunos" :key="aluno._id">
                <td class="pt-4">{{aluno.nome}}</td>
                <td class="pt-4">{{aluno.curso}}</td>
                <td>
                  <router-link
                    :to="{name:'editAluno', params:{alunoId: aluno._id}}"
                    tag="button"
                    title="Editar aluno"
                    class="btn btn-outline-success btn-sm mr-2 mt-2"
                  >
                    <i class="fas fa-edit"></i> 
                  </router-link>
                  <button
                    @click="viewAluno(aluno._id)"
                    type="button"  
                    title="Ver aluno"                 
                    class="btn btn-outline-success btn-sm mr-2 mt-2"
                  >
                    <i class="fas fa-search"></i> 
                  </button>
                  <button
                    @click="removeAluno(aluno._id)"
                    type="button"
                    title="Remover aluno"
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
import { FETCH_ALUNOS, REMOVE_ALUNO } from "@/store/alunos/aluno.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

export default {
  name: "ManageAlunos",
  components: {
    HeaderPage
  },
  data: function() {
    return {
      alunos: [],
      sortType: 1
    };
  },
  computed: {
    ...mapGetters("aluno", ["getAlunos", "getMessage"])
  },
  methods: {
    fetchAlunos() {
      this.$store.dispatch(`aluno/${FETCH_ALUNOS}`).then(
        () => {
          this.alunos = this.getAlunos;
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    },
    sort() {
      this.alunos.sort(this.compareNames);
      this.sortType *= -1;
    },
    compareNames(u1, u2) {
      if (u1.name > u2.name) return 1 * this.sortType;
      else if (u1.name < u2.name) return -1 * this.sortType;
      else return 0;
    },

    viewAluno(id) {
      const aluno = this.alunos.find(aluno => aluno._id === id);

      this.$fire({
        title: aluno.nome,
        html: this.generateTemplate(aluno)
      });
    },

    generateTemplate(aluno) {
      let response = `
          <p><b>EMAIL:</b> ${aluno.email}</p>
          <p><b>CURSO:</b> ${aluno.curso}</p>`
      return response;
    },
    removeAluno(id) {
      this.$confirm(
        "Se sim, clique em OK",
        "Deseja mesmo remover o aluno?",
        "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      ).then(
        () => {
          this.$store.dispatch(`aluno/${REMOVE_ALUNO}`, id).then(() => {  
            this.$alert(this.getMessage, "Aluno removido!", "success");
            this.fetchAlunos();
          });
        },
        () => {
          this.$alert("Remoção cancelada!", "Informação", "info");
        }
      );
    }
  },
  created() {
    this.fetchAlunos();
  }
};
</script>