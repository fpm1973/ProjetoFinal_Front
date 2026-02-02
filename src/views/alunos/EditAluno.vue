<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Aluno" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col cols="8">
          <form @submit.prevent="update">
            <div class="form-group">
              <input
                v-model="aluno.nome"
                type="text"
                class="form-control form-control-lg"
                id="txtName"
                placeholder="escreve nome"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="aluno.email"
                type="text"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve o email"
                required
              />
            </div>
            <div class="form-group">
              <select id="sltCurso" class="form-control form-control-lg" v-model="aluno.curso">
                <option value>-- SELECIONA CURSO --</option>
                <option value="Informática">Informática</option>
                <option value="Gestão">Gestão</option>
                <option value="Economia">Economia</option>
                <option value="Mecânica">Mecânica</option>              
              </select>
            </div>


            <button type="submit" title="Atualizar o aluno" class="btn btn-outline-success btn-sm mr-2">
              <i class="fas fa-edit"></i> 
            </button>
            <router-link
              :to="{name: 'alunos'}"
              tag="button"
              title="Cancelar"
              class="btn btn-outline-danger btn-sm"
            >
              <i class="fas fa-window-close"></i> 
            </router-link>
          </form>
        </b-col>
        <b-col cols="2"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { EDIT_ALUNO } from "@/store/alunos/aluno.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditAluno",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      aluno: {}
    };
  },
  computed: {
    ...mapGetters("aluno", ["getAlunosById", "getMessage"])
  },
  methods: {
    update() {
      this.$store.dispatch(`aluno/${EDIT_ALUNO}`, this.$data.aluno).then(
        () => {
          this.$alert(this.getMessage, "Aluno atualizado!", "success");
          router.push({ name: "alunos" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  },
  created() {
    this.aluno = this.getAlunosById(this.$route.params.alunoId);
  }
};
</script>

<style scoped>
.center_div {
  margin: 0 auto;
  width: 80%;
}
</style>