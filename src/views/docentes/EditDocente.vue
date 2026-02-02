<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Docente" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col cols="8">
          <form @submit.prevent="update">
            <div class="form-group">
              <input
                v-model="docente.nome"
                type="text"
                class="form-control form-control-lg"
                id="txtNome"
                placeholder="escreve nome"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="docente.email"
                type="text"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve email"
                required
              />
            </div>
            <div class="form-group">
              <select id="sltCurso" class="form-control form-control-lg" v-model="docente.curso">
                <option value>-- SELECIONA CURSO --</option>
                <option value="Informática">Informática</option>
                <option value="Gestão">Gestão</option>
                <option value="Economia">Economia</option>
                <option value="Mecânica">Mecânica</option>              
              </select>
            </div>
 
            <div class="form-group">
              <input
                v-model="docente.auth.username"
                type="text"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve username"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="docente.auth.password"
                type="password"
                class="form-control form-control-lg"
                id="txtPassword"
                placeholder="escreve password"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="docente.auth.password"
                type="password"
                class="form-control form-control-lg"
                id="txtConfirmPassword"
                placeholder="confirma password"
              />
            </div>


            <button type="submit" title="Atualizar o docente" class="btn btn-outline-success btn-sm mr-2">
              <i class="fas fa-edit"></i> 
            </button>
            <router-link
              :to="{name: 'docentes'}"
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
import { EDIT_DOCENTE } from "@/store/docentes/docente.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditDocente",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      docente: {}
    };
  },
  computed: {
    ...mapGetters("docente", ["getDocentesById", "getMessage"])
  },
  methods: {
    update() {
      this.$store.dispatch(`docente/${EDIT_DOCENTE}`, this.$data.docente).then(
        () => {
          this.$alert(this.getMessage, "Docente atualizado!", "success");
          router.push({ name: "docentes" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  },
  created() {
    this.docente = this.getDocentesById(this.$route.params.docenteId);
  }
};
</script>

<style scoped>
.center_div {
  margin: 0 auto;
  width: 80%;
}
</style>