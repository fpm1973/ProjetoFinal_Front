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
                v-model="password"
                type="text"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve a sua palavra-passe"
                required
              />
            </div>

            <button type="submit" class="btn btn-outline-success btn-lg mr-2">
              <i class="fas fa-plus-square"></i>  ADICIONAR</button>
            <router-link
              :to="{name: 'listDocentes'}"
              tag="button"
              class="btn btn-outline-danger btn-lg"
            ><i class="fas fa-window-close"></i>  CANCELAR</router-link>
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
      password: ""
    };
  },
  computed: {
    ...mapGetters("docente", ["getMessage"])
  },
  methods: {
    add() {
      this.$store.dispatch(`docente/${ADD_DOCENTE}`, this.$data).then(
        () => {
          this.$alert(this.getMessage, "Docente adicionado!", "success");
          router.push({ name: "listDocentes" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  }
};
</script>
