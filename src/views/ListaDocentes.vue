<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Lista de Docentes" />

      <b-row class="mb-4">
        <b-col md="5">
          <input
            class="form-control"
            type="text"
            placeholder="Filtrar por nome..."
            v-model="filterName"
          />
        </b-col>
        <b-col md="4">
          <select class="form-control" v-model="filterCurso">
            <option value="todos">Todos os cursos</option>
            <option value="Informática">Informática</option>
            <option value="Gestão">Gestão</option>
            <option value="Economia">Economia</option>
            <option value="Mecânica">Mecânica</option>              
          </select>
        </b-col>
        <b-col md="3">
          <button class="btn btn-outline-success w-100" @click="reverse = !reverse">
            <i :class="classSorter"></i> Ordem
          </button>
        </b-col>
      </b-row>

      <b-table
        striped
        hover
        :items="filteredDocentes"
        :fields="fields"
        :sort-desc.sync="reverse"
        no-local-sorting
      >
        <template #cell(nome)="data">
          {{ data.value }}
        </template>
      </b-table>

      <div v-if="filteredDocentes.length === 0" class="text-center mt-3">
        <p>Nenhum docente encontrado.</p>
      </div>
    </b-container>
  </section>
</template>

<script>
import HeaderPage from "@/components/HeaderPage.vue";
import { FETCH_DOCENTES_LISTA } from "@/store/docentes/docentelista.constants";
import { mapGetters } from "vuex";

export default {
  name: "DocentesLista",
  components: { HeaderPage },
  data() {
    return {
      filterName: "",
      filterCurso: "todos",
      reverse: false,
      fields: [
        { key: "nome", label: "Nome do Docente", sortable: true },
        { key: "curso", label: "Curso", sortable: true },
        { key: "email", label: "E-Mail", sortable: true }
      ]
    };
  },
  computed: {
    ...mapGetters("docentelista", ["getDocentesLista"]),
    
    filteredDocentes() {
      const source = this.getDocentesLista || [];
      let list = source.filter(docente => {
        const nome = docente.nome ? docente.nome.toLowerCase() : "";
        const matchNome = nome.includes(this.filterName.toLowerCase());
        const matchCurso = this.filterCurso === "todos" || docente.curso === this.filterCurso;
        return matchNome && matchCurso;
      });

      return list.sort((a, b) => {
        let modifier = this.reverse ? -1 : 1;
        if (a.nome < b.nome) return -1 * modifier;
        if (a.nome > b.nome) return 1 * modifier;
        return 0;
      });
    },
    classSorter() {
      return { "fas fa-sort-alpha-up": !this.reverse, "fas fa-sort-alpha-down": this.reverse };
    }
  },
  created() {
    this.$store.dispatch(`docentelista/${FETCH_DOCENTES_LISTA}`)
      .catch(err => {
        this.$alert(err.message, "Erro", "error");
      });
  }
};
</script>
