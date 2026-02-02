import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/Home.vue")
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/Login.vue")
  },
  {
    path: "/admin",
    name: "admin",
    component: () => import("@/views/Admin.vue")
  },
  {
    path: "/admin/docentes",
    name: "docentes",
    component: () => import("@/views/docentes/ListDocentes.vue")
  },
  {
    path: "/admin/docentes/add",
    name: "addDocente",
    component: () => import("@/views/docentes/AddDocente.vue")
  },
  {
    path: "/admin/docentes/:docenteId",
    name: "editDocente",
    component: () => import("@/views/docentes/EditDocente.vue")
  },


  {
    path: "/Listadocentes",
    name: "Listadocentes",
    component: () => import("@/views/ListaDocentes.vue")
  },


  {
    path: "/admin/propostas",
    name: "propostas",
    component: () => import("@/views/propostas/ListPropostas.vue")
  },
  {
    path: "/admin/propostas/add",
    name: "addProposta",
    component: () => import("@/views/propostas/AddProposta.vue")
  },
  {
    path: "/admin/propostas/:propostaId",
    name: "editProposta",
    component: () => import("@/views/propostas/EditProposta.vue")
  },


  {
    path: "/admin/alunos",
    name: "alunos",
    component: () => import("@/views/alunos/ListAlunos.vue")
  },
  {
    path: "/admin/alunos/add",
    name: "addAluno",
    component: () => import("@/views/alunos/AddAluno.vue")
  },
  {
    path: "/admin/alunos/:propostaId",
    name: "editAluno",
    component: () => import("@/views/alunos/EditAluno.vue")
  },


  // Redirect to 404 page, if no match found
  {
    path: "*",
    component: () => import("@/views/Error404.vue")
  }
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes
});

export default router;
