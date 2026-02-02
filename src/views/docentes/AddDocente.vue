<template>
  <!-- Portfolio Section -->
  <section class="page-section">
    <b-container>
      <HeaderPage title="Adicionar Docente" />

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
                id="txtNome"
                placeholder="escreve nome"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="email"
                type="text"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve o seu email"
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

            <div class="form-group">
              <input
                v-model="auth.username"
                type="text"
                value="ricardo.queiros@gmail.com"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve username"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="auth.password"
                type="password"
                class="form-control form-control-lg"
                id="txtPassword"
                placeholder="escreve password"
                required
              />
            </div>
            <div class="form-group">
              <input
                type="password"
                class="form-control form-control-lg"
                id="txtConfirmPassword"
                placeholder="confirma password"
                required
              />
            </div>

            <button type="submit" title="Adicionar novo docente" class="btn btn-outline-success btn-sm mr-2">
              <i class="fas fa-plus-square"></i>  </button>
            <router-link
              :to="{name: 'docentes'}"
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
import { ADD_DOCENTE } from "@/store/docentes/docente.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "AddDocente",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      nome: "",
      email: "",
      curso: "",
      confirmPassword: "", // Campo para comparar
      auth: { username: "", password: "" }
    };
  },
  computed: {
    ...mapGetters("docente", ["getMessage"])
  },
  methods: {
    add() {
      if (
        document.querySelector("#txtPassword").value !==
        document.querySelector("#txtConfirmPassword").value
      ) {
        this.$alert(
          "Campos password não coincidem",
          "Erro de validação do formulário",
          "error"
        );
      } else {
        this.$store.dispatch(`docente/${ADD_DOCENTE}`, this.$data).then(
          () => {
            this.$alert(
              this.getMessage,
              "Docente adicionado!",
              "success"
            );
            router.push({name: 'docentes'});
          },
          err => {
            this.$alert(`${err.message}`, "Erro", "error");
          }
        );
      }
    }
  }
};
</script>
