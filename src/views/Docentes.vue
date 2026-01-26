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
          <!--router-link :to="{name: 'docente', params: {docenteId: data.item._id}}"-->
            {{ data.value }}
          <!--/router-link-->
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
import { FETCH_DOCENTES } from "@/store/docentes/docente.constants";
import { mapGetters } from "vuex";

export default {
  name: "DocentesList",
  components: { HeaderPage },
  data() {
    return {
      filterName: "",
      filterCurso: "todos",
      reverse: false,
      // Definição das colunas da tabela
      fields: [
        { key: "nome", label: "Nome do Docente", sortable: true },
        { key: "curso", label: "Curso", sortable: true },
        { key: "email", label: "E-Mail", sortable: true }
      ],
      docentes: []
    };
  },
  computed: {
    ...mapGetters("docente", ["getDocentes"]),
    classSorter() {
      return {
        "fas fa-sort-alpha-up": !this.reverse,
        "fas fa-sort-alpha-down": this.reverse
      };
    },
    filteredDocentes() {
      // Lógica de filtragem aplicada antes de exibir na tabela
      let list = this.docentes.filter(docente => {
        const matchNome = docente.nome.toLowerCase().includes(this.filterName.toLowerCase());
        const matchCurso = this.filterCurso === "todos" || docente.curso === this.filterCurso;
        return matchNome && matchCurso;
      });

      // Ordenação por nome
      return list.sort((a, b) => {
        let modifier = this.reverse ? -1 : 1;
        if (a.nome < b.nome) return -1 * modifier;
        if (a.nome > b.nome) return 1 * modifier;
        return 0;
      });
    }
  },
  created() {
    this.$store.dispatch(`docente/${FETCH_DOCENTES}`)
      .then(() => {
        this.docentes = [...this.getDocentes]; 
      })
      .catch(err => {
        this.$alert(err.message, "Erro de Acesso....", "error");
      });
  }
};
</script>