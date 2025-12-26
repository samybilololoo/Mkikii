<template>
  <div>
    <h1>{{ projet?.titre }}</h1>

    <p>{{ projet?.description }}</p>

    <p><strong>Secteur :</strong> {{ projet?.secteur }}</p>
    <p><strong>Statut :</strong> {{ projet?.statut }}</p>
    <p><strong>Coût estimé :</strong> {{ projet?.coutEstime }} FCFA</p>

    <router-link to="/">← Retour</router-link>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      projet: null,
    };
  },
  async mounted() {
    const id = this.$route.params.id;

    const res = await api.get(`/projets/${id}`);
    this.projet = res.data;
  },
};
</script>
