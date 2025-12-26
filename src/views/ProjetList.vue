<template>
  <div>
    <h1>Liste des Projets</h1>

    <div v-if="loading">Chargement...</div>

    <div v-for="projet in projets" :key="projet.id" class="card">
      <h3>{{ projet.titre }}</h3>
      <p>{{ projet.description }}</p>

      <router-link :to="'/projet/' + projet.id">
        Voir détail →
      </router-link>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      projets: [],
      loading: true,
    };
  },
  async mounted() {
    try {
      const res = await api.get("/projets");
      this.projets = res.data;
    } catch (error) {
      console.error(error);
    } finally {
      this.loading = false;
    }
  },
};
</script>
