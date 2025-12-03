<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Expert" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col cols="8">
          <form @submit.prevent="update">
            <div class="form-group">
              <input
                v-model="expert.nome"
                type="text"
                class="form-control form-control-lg"
                id="txtNome"
                placeholder="escreve nome"
                required
              />
            </div>
            <div class="form-group">
              <select id="sltEspecialidade" class="form-control form-control-lg" v-model="expert.especialidade">
                <option value>-- SELECIONA ESPECIALIDADE --</option>
                <option value="Aves">Aves</option>
                <option value="Mamífero">Mamífero</option>
                <option value="Répteis">Répteis</option>
                <option value="Peixe">Peixe</option>              
              </select>
            </div>
            <div class="form-group">
              <select id="sltTituloacademico" class="form-control form-control-lg" v-model="expert.tituloacademico">
                <option value>-- SELECIONA TITULO --</option>
                <option value="Doutor">Doutor</option>
                <option value="Professor">Professor</option>
                <option value="Médico">Médico</option>
                <option value="Veterinário">Veterinário</option>
                <option value="Outro">Outro</option>
              </select>
            </div>

            <div class="form-group">
              <textarea
                id="sltBiografia"
                class="form-control form-control-lg"
                cols="30"
                rows="10"
                v-model="expert.biografia"
                required
              ></textarea>
            </div>
            <div class="form-group">
              <input
                v-model="expert.urlfoto"
                type="url"
                class="form-control form-control-lg"
                id="sltPhoto"
                required
              />
            </div>



            <button type="submit" class="btn btn-outline-success btn-lg mr-2">
              <i class="fas fa-edit"></i> ATUALIZAR
            </button>
            <router-link
              :to="{name: 'listExperts'}"
              tag="button"
              class="btn btn-outline-danger btn-lg"
            >
              <i class="fas fa-window-close"></i> CANCELAR
            </router-link>
          </form>
        </b-col>
        <b-col cols="2"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { EDIT_EXPERT } from "@/store/experts/expert.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditExpert",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      expert: {}
    };
  },
  computed: {
    ...mapGetters("expert", ["getExpertsById", "getMessage"])
  },
  methods: {
    update() {
      this.$store.dispatch(`expert/${EDIT_EXPERT}`, this.$data.expert).then(
        () => {
          this.$alert(this.getMessage, "Expert atualizado!", "success");
          router.push({ name: "listExperts" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  },
  created() {
    this.expert = this.getExpertsById(this.$route.params.expertId);
  }
};
</script>

<style scoped>
.center_div {
  margin: 0 auto;
  width: 80%;
}
</style>