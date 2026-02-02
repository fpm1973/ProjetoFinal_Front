<template>
  <!-- Portfolio Section -->
  <section class="page-section">
    <b-container>
      <HeaderPage title="Adicionar Aluno" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col>
          <form @submit.prevent="add">
            <div class="form-group">
              <input
                v-model="nome"
                type="text"
                class="form-control form-control-lg"
                id="txtName"
                placeholder="escreve nome"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="email"
                type="text"
                class="form-control form-control-lg"
                id="txtName"
                placeholder="escreve o email"
                required
              />
            </div>
            <div class="form-group">
              <select id="sltCurso" class="form-control form-control-lg" v-model="curso" required>
                <option value>-- SELECIONA CURSO --</option>
                <option value="Informática">Informática</option>
                <option value="Gestão">Gestão</option>
                <option value="Economia">Economia</option>
                <option value="Mecânica">Mecânica</option>              
              </select>
            </div>

            <button type="submit" title="Adicionar nova proposta" class="btn btn-outline-success btn-sm mr-2">
              <i class="fas fa-plus-square"></i>  </button>
            <router-link
              :to="{name: 'alunos'}"
              tag="button"
              title="Cancelar"
              class="btn btn-outline-danger btn-sm"
            ><i class="fas fa-window-close"></i>  </router-link>
          </form>
        </b-col>
        <b-col cols="2"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { ADD_ALUNO } from "@/store/alunos/aluno.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "AddAluno",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      nome: "",
      email: "",
      curso: ""
    };
  },
  computed: {
    ...mapGetters("aluno", ["getMessage"])
  },
  methods: {
    add() {
      this.$store.dispatch(`aluno/${ADD_ALUNO}`, this.$data).then(
        () => {
          this.$alert(this.getMessage, "Aluno adicionado!", "success");
          router.push({ name: "alunos" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  }
};
</script>
