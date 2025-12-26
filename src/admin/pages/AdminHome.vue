<template>
  <div class="admin-home">
    <h1 class="title">Tableau de Bord</h1>

    <div class="stats-grid">
      <div class="stat-card">
        <h2>{{ stats.projets }}</h2>
        <p>Projets enregistrés</p>
      </div>

      <div class="stat-card">
        <h2>{{ stats.ressources }}</h2>
        <p>Ressources actives</p>
      </div>

      <div class="stat-card">
        <h2>{{ stats.users }}</h2>
        <p>Utilisateurs</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AdminHome",
  data() {
    return {
      stats: {
        projets: 12,
        ressources: 8,
        users: 3,
      },
    };
  },
};
</script>

<style scoped>
.admin-home {
  padding: 30px;
}

.title {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 30px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.stat-card {
  background: white;
  padding: 25px;
  border-radius: 14px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.06);
  text-align: center;
}

.stat-card h2 {
  font-size: 40px;
  color: #2b8a3e;
  margin: 0;
}

.stat-card p {
  margin-top: 8px;
  font-size: 15px;
  color: #555;
}
</style>
