<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Docentes" />

      <!-- Portfolio Grid Items -->
      <b-row>
        <!--FILTRO-->

        <div class="form-group mb-5">
          <input
            class="form-control form-control-lg"
            type="text"
            placeholder="procura pelo nome..."
            v-model="filterName"
          />
        </div>
        <div class="form-group mx-sm-3 mb-5">
          <select class="form-control form-control-lg" v-model="filterGroup">
            <option value="todos">todos os grupos</option>
            <option value="anfíbio">anfíbios</option>
            <option value="ave">aves</option>
            <option value="mamífero">mamíferos</option>
            <option value="peixe">peixes</option>
            <option value="réptil">répteis</option>
          </select>
        </div>
        <div class="form-group mx-sm-3 mb-5">
          <select class="form-control form-control-lg" v-model="filterLevel">
            <option value="todos">todos os níveis</option>
            <option value="1">nível 1</option>
            <option value="2">nível 2</option>
            <option value="3">nível 3</option>
            <option value="4">nível 4</option>
            <option value="5">nível 5</option>
          </select>
        </div>
        <div class="form-group mb-5">
          <button class="btn btn-success btn-lg" @click="sortDocentes">
            <i :class="classSorter"></i> ordenar
          </button>
        </div>
      </b-row>
      <div class="row">
        <Docente v-for="a in filteredDocentes" :key="a.id" :docente="a"></Docente>
      </div>
    </b-container>
  </section>
</template>

<script>
import Docente from "@/components/Docente.vue";
import HeaderPage from "@/components/HeaderPage.vue";
import { FETCH_DOCENTES } from "@/store/docentes/docente.constants";

import { mapGetters } from "vuex";

export default {
  name: "Docentes",
  components: {
    HeaderPage,
    Docente
  },
  data: function() {
    return {
      filterName: "",
      filterGroup: "todos",
      filterLevel: "todos",
      reverse: false,
      docentes: [],
      userLevel:0
    };
  },
  computed: {
    ...mapGetters(["getUserLevelByPoints"]),
    ...mapGetters('auth', ["getProfile"]),
    ...mapGetters("docente", ["getDocentes","getMessage"]),
    classSorter() {
      return {
        "fas fa-sort-alpha-up": !this.reverse,
        "fas fa-sort-alpha-down": this.reverse
      };
    },
    filteredDocentes() {
      return this.docentes.filter(docente => {
        let filterNameResult = true,
          filterGroupResult = true,
          filterLevelResult = true;
        if (this.filterName != "") {
          filterNameResult = docente.name.includes(this.filterName);
        }
        if (this.filterName != "") {
          filterNameResult = docente.name.includes(this.filterName);
        }
        if (this.filterGroup != "todos") {
          filterGroupResult = docente.group == this.filterGroup;
        }
        if (this.filterLevel != "todos") {
          filterLevelResult = docente.level == this.filterLevel;
        }
        return filterNameResult && filterGroupResult && filterLevelResult;
      });
    }
  },
  methods: {
    compareDocenteNames(docente1, docente2) {
      if (!this.reverse) {
        if (docente1.name > docente2.name) return 1;
        if (docente1.name < docente2.name) return -1;
      } else {
        if (docente1.name < docente2.name) return 1;
        if (docente1.name > docente2.name) return -1;
      }
      return 0;
    },
    sortDocentes() {
      this.docentes.sort(this.compareDocenteNames);
      this.reverse = !this.reverse;
    }
  },
  created() {
    this.$store
      .dispatch(`docente/${FETCH_DOCENTES}`)
      .then(
        () => {
          this.docentes = this.getDocentes.filter(
            docente => docente.level <= this.getUserLevelByPoints(this.getProfile.gamification.points).level
          )
        },
        err => this.$alert(`${err.message}`, "Erro", "error")
      );
  }
};
</script>
