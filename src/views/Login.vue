<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Login docentes" />

      <!--FORM-->
      <b-row>
        <b-col cols="4"></b-col>
        <b-col cols="4">
          <form @submit.prevent="login">
            <div class="form-group">
              <input
                type="text"
                v-model="username"
                class="form-control form-control-lg"
                id="exampleInputEmail1"
                placeholder="escreve o teu username"
                autocomplete="off"
                required
              />
            </div>
            <div class="form-group">
              <input
                type="password"
                v-model="password"
                class="form-control form-control-lg"
                id="exampleInputPassword1"
                placeholder="escreve a tua password"
                required
              />
            </div>
            <button type="submit" class="btn btn-success mr-2">
              <i class="fas fa-sign-in-alt"></i> ENTRAR
            </button>
          </form>
        </b-col>
        <b-col cols="4"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { MODULE_BASE, AUTH_LOGIN } from "@/store/auth/auth.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";
export default {
  name: "Login",
  components: {
    HeaderPage
  },
  data: function() {
    return {
      username: "",
      password: ""
    };
  },
  computed: {
    ...mapGetters("auth", ["getMessage"])
  },
  methods: {
    login() {
      this.$store
        .dispatch(`${MODULE_BASE}/${AUTH_LOGIN}`, this.$data)
        .then(() => {
          this.$alert(this.getMessage, "Login", "success");
          router.push({ name: "admin" });
        })
        .catch(err => {
          this.$alert(`${err.message}`, "Erro", "error");
        });
    }
  }
};
</script>

<style scoped>

/* 1. Container Principal com Gradiente Suave */
.page-section {
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
}

/* 2. Card de Login (Efeito de Elevação) */
.login-container {
  background: rgba(255, 255, 255, 0.95);
  padding: 40px;
  border-radius: 24px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 400px;
  transition: transform 0.3s ease;
}

/* 3. Estilização dos Inputs */
.form-group {
  margin-bottom: 20px;
}

.form-control {
  border: 2px solid #edf2f7;
  border-radius: 12px;
  padding: 15px 20px;
  height: auto;
  font-size: 1rem;
  background-color: #f8fafc;
  transition: all 0.3s ease;
}

.form-control:focus {
  background-color: #fff;
  border-color: #48bb78; /* Verde moderno */
  box-shadow: 0 0 0 4px rgba(72, 187, 120, 0.15);
  outline: none;
}

/* 4. Botão de Ação Principal */
.btn-success {
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  background: #2f855a; /* Verde floresta fechado */
  border: none;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.btn-success:hover {
  background: #276749;
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(47, 133, 90, 0.2);
}

.btn-success:active {
  transform: translateY(0);
}

/* 5. Ajuste no Título (HeaderPage) */
::v-deep h1, ::v-deep h2 {
  color: #2d3748;
  font-weight: 800;
  margin-bottom: 30px;
  text-align: center;
}
</style>