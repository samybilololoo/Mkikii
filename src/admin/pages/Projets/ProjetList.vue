<template>
  <div class="projets-page">
    <h1 class="page-title">Gestion des Projets</h1>

    <router-link to="/admin/projets/add" class="btn-primary">
      + Ajouter un projet
    </router-link>

    <table class="admin-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Titre</th>
          <th>Village</th>
          <th>Secteur</th>
          <th>Coût</th>
          <th>Statut</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="p in projets" :key="p.id">
          <td>{{ p.id }}</td>
          <td>{{ p.titre }}</td>
          <td>{{ p.villagebeneficiaire }}</td>
          <td>{{ p.secteur }}</td>
          <td>{{ p.coutEstime ?? "-" }}</td>
          <td>{{ p.statut }}</td>

          <td class="td-actions">
            <router-link
              :to="`/admin/projets/${p.id}/edit`"
              class="btn-edit"
            >
              Modifier
            </router-link>

            <button
              class="btn-delete"
              @click="deleteProjet(p.id)"
            >
              Supprimer
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../../../services/api";

const projets = ref([]);

const loadProjets = async () => {
  try {
    const { data } = await api.get("/projets");
    projets.value = data;
  } catch (e) {
    console.error("Erreur chargement projets :", e);
  }
};

const deleteProjet = async (id) => {
  if (!confirm("Supprimer ce projet ?")) return;

  try {
    await api.delete(`/projets/${id}`);
    loadProjets();
  } catch (e) {
    console.error("Erreur suppression projet :", e);
  }
};

onMounted(loadProjets);
</script>

<style scoped>
.page-title {
  margin-bottom: 20px;
  font-size: 28px;
}

.admin-table {
  width: 100%;
  background: white;
  border-radius: 10px;
  border: 1px solid #ddd;
  overflow: hidden;
  border-collapse: collapse;
}

.admin-table th,
.admin-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.td-actions {
  white-space: nowrap;
}

.btn-primary {
  display: inline-block;
  padding: 10px 20px;
  background: #0a4f26;
  color: white;
  border-radius: 6px;
  margin-bottom: 20px;
}

.btn-edit {
  background: #1976d2;
  color: white;
  padding: 5px 10px;
  border-radius: 4px;
  margin-right: 10px;
}

.btn-delete {
  background: #c62828;
  color: white;
  padding: 5px 10px;
  border-radius: 4px;
}
</style>
