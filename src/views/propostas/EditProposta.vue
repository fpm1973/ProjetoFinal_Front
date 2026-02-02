<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Proposta" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col cols="8">
          <form @submit.prevent="update">
            <div class="form-group">
              <input
                v-model="proposta.titulo"
                type="text"
                class="form-control form-control-lg"
                id="txtNome"
                placeholder="escreve título"
                required
              />
            </div>
            <div class="form-group">
              <textarea
                v-model="proposta.descritivo"
                type="text"
                cols="30"
                rows="5"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve descritivo"
                required
              />
            </div>
            <div class="form-group">
              <textarea
                v-model="proposta.objetivo"
                type="text"
                cols="30"
                rows="5"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve objetivo"
                required
              />
            </div>
            <div class="form-group">
              <select id="sltDocente" class="form-control form-control-lg" v-model="proposta.id_docente">
                <option value>-- SELECIONA DOCENTE --</option>
                <option v-for="docente in docentes" :key="docente._id" :value="docente._id">
                    {{ docente.nome }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <select id="sltDAluno" class="form-control form-control-lg" v-model="proposta.id_aluno">
                <option value>-- SELECIONA ALUNO --</option>
                <option v-for="aluno in alunos" :key="aluno._id" :value="aluno._id">
                    {{ aluno.nome }}
                </option>
              </select>
            </div> 
            <button type="submit" title="Atualizar a proposta" class="btn btn-outline-success btn-sm mr-2">
              <i class="fas fa-edit"></i> 
            </button>
            <router-link
              :to="{name: 'propostas'}"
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
import { EDIT_PROPOSTA } from "@/store/propostas/proposta.constants";
import { FETCH_DOCENTES } from "@/store/docentes/docente.constants"; 
import { FETCH_ALUNOS } from "@/store/alunos/aluno.constants"; 
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditProposta",
  components: { HeaderPage },
  data: () => {
    return {
      proposta: {}, // Objeto que vai receber os dados da proposta a editar
      docentes: [],  // Lista para o select de docentes
      alunos: []  // Lista para o select de alunos
    };
  },
  computed: {
    ...mapGetters("proposta", ["getPropostasById", "getMessage"]),
    ...mapGetters("docente", ["getDocentes"]),
    ...mapGetters("aluno", ["getAlunos"])
  },
  methods: {
    fetchDocentes() {
      this.$store.dispatch(`docente/${FETCH_DOCENTES}`).then(
        () => { this.docentes = this.getDocentes; },
        err => { this.$alert(`${err.message}`, "Erro", "error"); }
      );
    },
    fetchAlunos() {
      this.$store.dispatch(`aluno/${FETCH_ALUNOS}`).then(
        () => { this.alunos = this.getAlunos; },
        err => { this.$alert(`${err.message}`, "Erro", "error"); }
      );
    },    
    update() {
      // Aqui enviamos o objeto 'proposta' que já contém o ID e os campos editados
      this.$store.dispatch(`proposta/${EDIT_PROPOSTA}`, this.proposta).then(
        () => {
          this.$alert(this.getMessage, "Proposta atualizada!", "success");
          router.push({ name: "propostas" });
        },
        err => { this.$alert(`${err.message}`, "Erro", "error"); }
      );
    }
  },
created() {
  this.fetchDocentes(); // Carrega lista para o dropdown
  this.fetchAlunos(); // Carrega lista para o dropdown
  
  const id = this.$route.params.propostaId;
  const data = this.getPropostasById(id);
  
  if (data) {
    // IMPORTANTE: Criar uma cópia isolada para este ecrã
    // Se id_docente vier como objeto do backend, guardamos apenas o ID para o v-model do select
    this.proposta = Object.assign({}, data);
    if (typeof data.id_docente === 'object') {
        this.proposta.id_docente = data.id_docente._id;
    }
    if (typeof data.id_aluno === 'object') {
        this.proposta.id_aluno = data.id_aluno._id;
    }
  }
    }
};
</script>
