<template>
  <div>
    <h1>Ajouter un projet</h1>

    <form class="admin-form" @submit.prevent="save">

      <div class="form-group">
        <label>Titre du projet</label>
        <input v-model="form.titre" required />
      </div>

      <div class="form-group">
        <label>Description</label>
        <textarea v-model="form.description" required></textarea>
      </div>

      <div class="form-group">
        <label>Village bénéficiaire</label>
        <select v-model="form.villagebeneficiaire" required>
          <option v-for="v in villages" :key="v" :value="v">{{ v }}</option>
        </select>
      </div>

      <div class="form-group">
        <label>Secteur</label>
        <select v-model="form.secteur" required>
          <option v-for="s in secteurs" :key="s" :value="s">{{ s }}</option>
        </select>
      </div>

      <div class="form-group">
        <label>Statut</label>
        <select v-model="form.statut">
          <option v-for="st in statuts" :key="st" :value="st">{{ st }}</option>
        </select>
      </div>

      <div class="form-group">
        <label>Coût estimé</label>
        <input type="number" v-model="form.coutEstime" />
      </div>

      <div class="form-group">
        <label>Durée (jours)</label>
        <input type="number" v-model="form.duree" />
      </div>

      <div class="form-group">
        <label>Type de partenariat</label>
        <input v-model="form.typePartenariat" />
      </div>

      <div class="form-group">
        <label>Date probable début</label>
        <input type="date" v-model="form.dateprobabledebut" />
      </div>

      <div class="form-group">
        <label>Date probable fin</label>
        <input type="date" v-model="form.dateprobablefin" />
      </div>

      <div class="form-group">
        <label>Latitude</label>
        <input type="number" step="0.000001" v-model="form.latitude" />
      </div>

      <div class="form-group">
        <label>Longitude</label>
        <input type="number" step="0.000001" v-model="form.longitude" />
      </div>

      <button class="btn-primary">Enregistrer</button>

    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../../../services/api";

const router = useRouter();

const villages = [
  "BITANG","KEK","RIBANG","KPWO","MBOUGNI_A_MBANG","MBOUGNI_A_MFINE",
  "NDIEMI1","NDIEMI2","MOUKEN","BIAMESSE","KADANG","YAKAN","GBWARAM",
  "ROUM","MOUKO","BEP","KIKII"
];

const secteurs = [
  "EDUCATION","SANTE","AGRICULTURE","TOURISME","ROUTES","ENVIRONNEMENT",
  "ADMINISTRATION","EAU_ASSAINISSEMENT","AUTRE"
];

const statuts = ["IDEE","RECHERCHE_FINANCEMENT","EN_COURS","REALISE"];

const form = ref({
  titre: "",
  description: "",
  villagebeneficiaire: "",
  secteur: "",
  statut: "IDEE",
  coutEstime: null,
  duree: null,
  typePartenariat: "",
  dateprobabledebut: "",
  dateprobablefin: "",
  latitude: null,
  longitude: null
});

const save = async () => {
  try {
    const data = { ...form.value };

    await api.post("/projets", data);

    router.push("/admin/projets");
  } catch (err) {
    alert("Erreur lors de la création du projet");
    console.error(err);
  }
};
</script>

<style scoped>
.admin-page {
  max-width: 900px;
  margin: 20px auto;
  padding: 18px;
}
.admin-form {
  background: white;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #e6e6e6;
}
.row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.form-group {
  margin-bottom: 14px;
  display: flex;
  flex-direction: column;
}
label { font-weight: 600; margin-bottom: 6px; }
input, textarea, select {
  padding: 10px;
  border: 1px solid #dcdcdc;
  border-radius: 8px;
  font-size: 14px;
}
textarea { resize: vertical; min-height: 90px; }

.actions {
  margin-top: 14px;
  display: flex;
  gap: 10px;
  align-items: center;
}
.btn-primary {
  background: #0a4f26;
  color: white;
  padding: 10px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
}
.btn-cancel {
  padding: 10px 14px;
  color: #0a4f26;
  text-decoration: none;
}

.loader {
  width: 16px;
  height: 16px;
  border: 3px solid white;
  border-top-color: transparent;
  border-radius: 50%;
  display: inline-block;
  animation: spin .8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.error-msg { color: #c62828; margin-top: 10px; }
.success-msg { color: #188f37; margin-top: 10px; }
</style>
