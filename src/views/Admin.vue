<template>
  <section class="page-section">
    <b-container fluid>
      <HeaderPage title="Gestão de propostas académicas"/>

      <b-row>
        <b-col cols="4"></b-col>
        <b-col cols="4">
          

          <b-card-group deck class="mt-3">
            <AdminOptionBox routeName="listDocentes" iconName="user-tie"  title="Docente"/>
          
          </b-card-group>
        </b-col>
        <b-col cols="4"></b-col>
      </b-row>
    </b-container>
  </section>
</template>
<script>
import HeaderPage from "@/components/HeaderPage.vue";
import AdminOptionBox from "@/components/AdminOptionBox.vue";

export default {
  components: {
    HeaderPage,
    AdminOptionBox
  }
};
</script>