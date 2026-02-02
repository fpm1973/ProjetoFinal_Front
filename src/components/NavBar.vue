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
        <b-navbar-nav class="ml-auto mr-5 align-items-center">

          <template v-if="isUserLoggedIn">
            <b-nav-item :to="{ name: 'Listadocentes' }">
              <h5 class="nav-link-custom">DOCENTES</h5>
            </b-nav-item>
            <b-nav-item :to="{ name: 'admin' }">
              <h5 class="nav-link-custom">GESTÃO DE PROPOSTAS</h5>
            </b-nav-item>
            <b-nav-item @click="logout">
              <h5 class="nav-link-custom">SAIR</h5>
            </b-nav-item>
            <span class="text-white ml-2 font-weight-bold">Olá, {{ getProfileName }}</span>
          </template>
         <template v-else>
            <b-nav-item :to="{ name: 'Listadocentes' }">
              <h5 class="nav-link-custom">LISTA DOCENTES</h5>
            </b-nav-item>
            <b-nav-item :to="{ name: 'login' }">
              <h5 class="nav-link-custom">LOGIN</h5>
            </b-nav-item>
          </template>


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
