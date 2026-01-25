<template>
  <b-container fluid>
    <!-- Header -->
        <header class="masthead bg-secondary text-white text-center">
    <b-row>
      <b-col>
    
          <h4 class="text-uppercase mb-4">Arquitetura da aplicação Web</h4>

          <p class="masthead-subheading font-weight-light">
            Sistema de registo de propostas de trabalhos
          </p>
      </b-col>
    </b-row>      
        </header>
      

    <!-- Footer -->
    <footer class="footer text-center">
      <div class="container">
        <div class="row">


          <!-- Footer About Text -->
          <div class="col-lg-12">
            <p class="lead mb-0">
              <b>Front-end</b> Desenvolvido com tecnologias Vue.js para criar interfaces interativas.<br>
              <b>Back-end:</b> Implementado em Node.js, com APIs RESTful para interagir com os dados da Base de Dados.<br>
              <b>Base de Dados</b> MongoDB.<br>
            </p>
          </div>
        </div>
      </div>
    </footer>

    <!-- Copyright Section -->
    <section class="copyright py-4 text-center text-white">
      <div class="container">
        <small>Copyright &copy; Fernando Monteiro - 1004116</small>
      </div>
    </section>

    <!-- Scroll to Top Button (Only visible on small and extra-small screen sizes) -->
    <div class="scroll-to-top d-lg-none position-fixed">
      <a
        class="js-scroll-trigger d-block text-center text-white rounded"
        href="#page-top"
      >
        <i class="fa fa-chevron-up"></i>
      </a>
    </div>
  </b-container>
</template>

<script>
import { FETCH_USERS } from "@/store/users/user.constants";
import { SEND_EMAIL } from "@/store/constants";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "Home",
  data: function() {
    return {
      name: "ricardo",
      email: "ricardo.queiros@gmail.com",
      subject: "teste",
      message: "isto é um teste!"
    };
  },
  computed: {
    ...mapGetters(["getMessage", "auth/isUserLoggedIn"])
  },
  methods: {
    showRanking() {
      router.push({ name: "ranking" });
    },
    send() {
      this.$store
        .dispatch(`${SEND_EMAIL}`, this.$data)
        .then(
          () => this.$alert(this.getMessage, "E-mail enviado!", "success"),
          err => this.$alert(`${err.message}`, "Erro", "error")
        );
    }
  },
  created() {
    if (this.isUserLoggedIn) {
      this.$store.dispatch(`user/${FETCH_USERS}`);
    }
  }
};
</script>
