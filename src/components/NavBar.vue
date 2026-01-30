<template>
  <div>
    <b-navbar toggleable="lg" type="dark" variant="dark">
      <b-navbar-brand href="#" class="ml-5">
        <router-link
          :to="{ name: 'home' }"
          tag="img"
          :src="require('@/assets/projeto_line.png')"
          style="width:180px; height:70px"
          title="Página principal do Projeto"
        />
      </b-navbar-brand>

      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

      <b-collapse id="nav-collapse" is-nav>
        <!-- Right aligned nav items -->
        <b-navbar-nav class="ml-auto mr-5">
          <!--b-nav-item :to="{ name: 'docentes' }">
            <h5 class="text-uppercase font-weight-light btn-link kbd kbd text-white">LISTA1 DOCENTES</h5>
          </b-nav-item-->

          <div v-if="isUserLoggedIn">
            <div v-if="getUserType === 'user'">
             </div>
            <div v-else>
              <b-nav-item :to="{ name: 'docentes' }"><h5 class="text-uppercase font-weight-light btn-link kbd kbd text-white">LISTA DOCENTES</h5></b-nav-item>
            </div>
          </div>
          <div v-else>
          </div>

          <div v-if="isUserLoggedIn">
            <div v-if="getUserType === 'user'">
             </div>
            <div v-else>
              <b-nav-item :to="{ name: 'admin' }"><h5 class="text-uppercase font-weight-light btn-link kbd kbd text-white">GESTÃO DE PROPOSTAS</h5></b-nav-item>
            </div>
          </div>
          <div v-else>
            <b-nav-item :to="{ name: 'login' }"><h5 class="text-uppercase font-weight-light btn-link kbd kbd text-white">LOGIN</h5></b-nav-item>
          </div>

          <div v-if="isUserLoggedIn">
            <div v-if="getUserType === 'user'">
             </div>
            <div v-else>
              <b-nav-item @click="logout">
                <h5 class="text-uppercase font-weight-light btn-link kbd text-white">SAIR</h5>
              </b-nav-item>
            </div>
          </div>
          <div v-else>
          </div>

        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  computed: {
    ...mapGetters("auth", [
      "isUserLoggedIn",
      "getProfileName",
      "getUserType",
      "getProfile"
    ])
  },
  methods: {
    logout() {
      // 1. Chama a action de logout que criamos no passo anterior
      this.$store.dispatch("auth/logout");
      
      // 2. Redireciona para a home ou login após sair
      if (this.$route.name !== 'home') {
        this.$router.push({ name: 'home' });
      }
    }
  }
};
</script>
