<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Sponsor (Patrocinador)" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col cols="8">
          <form @submit.prevent="update">
            <div class="form-group">
              <input
                v-model="sponsor.name"
                type="text"
                class="form-control form-control-lg"
                id="txtName"
                placeholder="escreve nome"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="sponsor.email"
                type="text"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve o email"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="sponsor.phone"
                type="text"
                class="form-control form-control-lg"
                id="txtPhone"
                placeholder="escreve o telefone"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="sponsor.url"
                type="url"
                class="form-control form-control-lg"
                id="sltUrl"
                required
              />
            </div>
            <div class="form-group">
              <select id="sltNivel" class="form-control form-control-lg" v-model="sponsor.nivel">
                <option value>-- SELECIONA NÍVEL --</option>
                <option value="Básico">Básico</option>
                <option value="Médio">Médio</option>
                <option value="Premuim">Premuim</option>
              </select>
            </div>
            <div class="form-group">
              <select id="sltCategoria" class="form-control form-control-lg" v-model="sponsor.categoria">
                <option value>-- SELECIONA CATEGORIA --</option>
                <option value="Aves">Aves</option>
                <option value="Mamífero">Mamífero</option>
                <option value="Répteis">Répteis</option>
                <option value="Peixe">Peixe</option>              
              </select>
            </div>

            <div class="form-group">
              <textarea
                id="sltInformacoes"
                class="form-control form-control-lg"
                cols="30"
                rows="10"
                v-model="sponsor.informacoes"
                required
              ></textarea>
            </div>
            <div class="form-group">
              <input
                v-model="sponsor.urlfoto"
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
              :to="{name: 'listSponsors'}"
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
import { EDIT_SPONSOR } from "@/store/sponsors/sponsor.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditSponsor",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      sponsor: {}
    };
  },
  computed: {
    ...mapGetters("sponsor", ["getSponsorsById", "getMessage"])
  },
  methods: {
    update() {
      this.$store.dispatch(`sponsor/${EDIT_SPONSOR}`, this.$data.sponsor).then(
        () => {
          this.$alert(this.getMessage, "Sponsor (Patrocinador) atualizado!", "success");
          router.push({ name: "listSponsors" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  },
  created() {
    this.sponsor = this.getSponsorsById(this.$route.params.sponsorId);
  }
};
</script>

<style scoped>
.center_div {
  margin: 0 auto;
  width: 80%;
}
</style>