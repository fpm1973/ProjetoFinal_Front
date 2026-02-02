<template>
  <!-- Portfolio Section -->
  <section class="page-section">
    <b-container>
      <HeaderPage title="Adicionar Proposta" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col>
          <form @submit.prevent="add">
            <div class="form-group">
              <input
                v-model="titulo"
                type="text"
                class="form-control form-control-lg"
                id="txtTitulo"
                placeholder="escreve título"
                required
              />
            </div>
            <div class="form-group">
              <textarea
                v-model="descritivo"
                type="text"
                cols="30"
                rows="5"
                class="form-control form-control-lg"
                id="txtDescritivo"
                placeholder="escreve o descritivo"
                required
              />
            </div>
            <div class="form-group">
              <textarea
                v-model="objetivo"
                type="text"
                cols="30"
                rows="5"
                class="form-control form-control-lg"
                id="txtObjetivo"
                placeholder="escreve o objetivo"
                required
              />
            </div>
            <div class="form-group">
              <select id="sltDocente" class="form-control form-control-lg" v-model="id_docente" required>
                <option value>-- SELECIONA DOCENTE --</option>
                <option v-for="docente in getDocentes" :key="docente._id" :value="docente._id">
                    {{ docente.nome }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <select id="sltAluno" class="form-control form-control-lg" v-model="id_aluno" required>
                <option value>-- SELECIONA ALUNO --</option>
                <option v-for="aluno in getAlunos" :key="aluno._id" :value="aluno._id">
                    {{ aluno.nome }}
                </option>
              </select>
            </div>

            <button type="submit" title="Adicionar nova proposta" class="btn btn-outline-success btn-sm mr-2">
              <i class="fas fa-plus-square"></i>  </button>
            <router-link
              :to="{name: 'propostas'}"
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
import { ADD_PROPOSTA } from "@/store/propostas/proposta.constants";
import { FETCH_DOCENTES } from "@/store/docentes/docente.constants"; 
import { FETCH_ALUNOS } from "@/store/alunos/aluno.constants"; 
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "AddProposta",
  components: { HeaderPage },
  data: () => ({
      titulo: "",
      descritivo: "",
      objetivo: "",
      id_docente: "",
      id_aluno: "",
      docentes: [],
      alunos: [] 
  }),
  computed: {
    ...mapGetters("proposta", ["getMessage"]),
    ...mapGetters("docente", ["getDocentes"]),
    ...mapGetters("aluno", ["getAlunos"])
  },
  methods: {
    fetchDocentes() {
      this.$store.dispatch(`docente/${FETCH_DOCENTES}`);
    },
    fetchAlunos() {
      this.$store.dispatch(`aluno/${FETCH_ALUNOS}`);
    },


add() {
  if (this.id_docente == '') {
    return this.$alert("Deve escolher um docente", "Erro", "error");
  } 
  
  if (this.id_aluno == '') {
    return this.$alert("Deve escolher um aluno", "Erro", "error");
  } 

  const novaProposta = {
    titulo: this.titulo,
    descritivo: this.descritivo,
    objetivo: this.objetivo,
    id_docente: this.id_docente,
    id_aluno: this.id_aluno
  };

  this.$store.dispatch(`proposta/${ADD_PROPOSTA}`, novaProposta).then(
    () => {
      this.$alert("Proposta adicionada!", "Sucesso", "success");
      router.push({ name: 'propostas' });
    },
    err => {
      this.$alert(`${err.message}`, "Erro", "error");
    }
  );
}

  },
  created() {
    this.fetchDocentes();
    this.fetchAlunos();
  }
};
</script>
