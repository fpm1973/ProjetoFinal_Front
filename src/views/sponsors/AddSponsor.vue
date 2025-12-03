<template>
  <!-- Portfolio Section -->
  <section class="page-section">
    <b-container>
      <HeaderPage title="Adicionar Sponsor (Patrocinador)" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col>
          <form @submit.prevent="add">
            <div class="form-group">
              <input
                v-model="name"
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
              <input
                v-model="phone"
                type="text"
                class="form-control form-control-lg"
                id="txtName"
                placeholder="escreve o telefone"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="url"
                type="url"
                class="form-control form-control-lg"
                id="txtUrl"
                placeholder="escreve o url do site"
                required
              />
            </div>
            <div class="form-group">
              <select id="sltNivel" class="form-control form-control-lg" v-model="nivel" required>
                <option value>-- SELECIONA NÍVEL --</option>
                <option value="Básico">Básico</option>
                <option value="Médio">Médio</option>
                <option value="Premuim">Premuim</option>
              </select>
            </div>
            <div class="form-group">
              <select id="sltCategoria" class="form-control form-control-lg" v-model="categoria" required>
                <option value>-- SELECIONA CATEGORIA --</option>
                <option value="Aves">Aves</option>
                <option value="Mamífero">Mamífero</option>
                <option value="Répteis">Répteis</option>
                <option value="Peixe">Peixe</option>              
              </select>
            </div>
            <div class="form-group">
              <textarea
                id="txtInformacoes"
                class="form-control form-control-lg"
                placeholder="escreve informaçoes"
                cols="30"
                rows="10"
                v-model="informacoes"
                required
              ></textarea>
            </div>
            <div class="form-group">
              <input
                v-model="urlfoto"
                type="url"
                class="form-control form-control-lg"
                id="txtPhoto"
                placeholder="escreve link para foto"
                required
              />
            </div>

            <button type="submit" class="btn btn-outline-success btn-lg mr-2">
              <i class="fas fa-plus-square"></i>  ADICIONAR</button>
            <router-link
              :to="{name: 'listSponsors'}"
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
import { ADD_SPONSOR } from "@/store/sponsors/sponsor.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "AddSponsor",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      name: "",
      email: "",
      phone: "",
      url : "",
      nivel: "",
      categoria: "",
      informacoes: "",
      urlfoto : ""
    };
  },
  computed: {
    ...mapGetters("sponsor", ["getMessage"])
  },
  methods: {
    add() {
      this.$store.dispatch(`sponsor/${ADD_SPONSOR}`, this.$data).then(
        () => {
          this.$alert(this.getMessage, "Sponsor (Patrocinador) adicionado!", "success");
          router.push({ name: "listSponsors" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  }
};
</script>
