<template>
  <div class="projet-edit">
    <h1>{{ isEdit ? "Modifier un projet" : "Ajouter un projet" }}</h1>

    <form class="admin-form" @submit.prevent="save">

      <!-- TITRE -->
      <div class="form-group">
        <label>Titre du projet</label>
        <input v-model="form.titre" required />
      </div>

      <!-- DESCRIPTION -->
      <div class="form-group">
        <label>Description</label>
        <textarea v-model="form.description"></textarea>
      </div>

      <!-- VILLAGE -->
      <div class="form-group">
        <label>Village bénéficiaire</label>
        <select v-model="form.villagebeneficiaire" required>
          <option v-for="v in villages" :key="v">{{ v }}</option>
        </select>
      </div>

      <!-- SECTEUR -->
      <div class="form-group">
        <label>Secteur</label>
        <select v-model="form.secteur" required>
          <option v-for="s in secteurs" :key="s">{{ s }}</option>
        </select>
      </div>

      <!-- STATUT -->
      <div class="form-group">
        <label>Statut du projet</label>
        <select v-model="form.statut" required>
          <option v-for="s in statuts" :key="s">{{ s }}</option>
        </select>
      </div>

      <!-- COUT -->
      <div class="form-group">
        <label>Coût estimé</label>
        <input v-model.number="form.coutEstime" type="number" min="0" />
      </div>

      <!-- DUREE -->
      <div class="form-group">
        <label>Durée (en mois)</label>
        <input v-model.number="form.duree" type="number" min="1" />
      </div>

      <!-- TYPE PARTENARIAT -->
      <div class="form-group">
        <label>Type de partenariat</label>
        <input v-model="form.typePartenariat" placeholder="Ex : Public-privé" />
      </div>

      <!-- DATES -->
      <div class="form-group">
        <label>Date probable de début</label>
        <input type="date" v-model="form.dateprobabledebut" />
      </div>

      <div class="form-group">
        <label>Date probable de fin</label>
        <input type="date" v-model="form.dateprobablefin" />
      </div>

      <!-- COORDONNEES -->
      <div class="form-group">
        <label>Latitude</label>
        <input v-model.number="form.latitude" type="number" step="0.000001" />
      </div>

      <div class="form-group">
        <label>Longitude</label>
        <input v-model.number="form.longitude" type="number" step="0.000001" />
      </div>

      <button class="btn-primary">
        {{ isEdit ? "Enregistrer les modifications" : "Créer le projet" }}
      </button>

    </form>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import api from "../../../services/api";

const villages = [
  "BITANG","KEK","RIBANG","KPWO","MBOUGNI A MBANG","MBOUGNI A MFINE",
  "NDIEMI1","NDIEMI2","MOUKEN","BIAMESSE","KADANG","YAKAN",
  "GBWARAM","ROUM","MOUKO","BEP","KIKII"
];

const secteurs = [
  "EDUCATION","SANTE","AGRICULTURE","TOURISME","ROUTES","ENVIRONNEMENT",
  "ADMINISTRATION","EAU_ASSAINISSEMENT","AUTRE"
];

const statuts = ["IDEE","RECHERCHE_FINANCEMENT","EN_COURS","REALISE"];

const router = useRouter();
const route = useRoute();

const form = ref({
  titre: "",
  description: "",
  villagebeneficiaire: "BITANG",
  secteur: "EDUCATION",
  statut: "IDEE",
  coutEstime: null,
  duree: null,
  typePartenariat: "",
  dateprobabledebut: "",
  dateprobablefin: "",
  latitude: null,
  longitude: null,
});

const isEdit = computed(() => !!route.params.id);

onMounted(async () => {
  if (isEdit.value) {
    const res = await api.get(`/projets/${route.params.id}`);
    form.value = { ...res.data };
  }
});

const save = async () => {
  if (isEdit.value) {
    await api.put(`/projets/${route.params.id}`, form.value);
  } else {
    await api.post("/projets", form.value);
  }
  router.push("/admin/projets");
};
</script>

<style scoped>
.projet-edit {
  width: 500px;
}
.admin-form {
  background: white;
  padding: 25px;
  border-radius: 10px;
  border: 1px solid #ddd;
}
.form-group {
  margin-bottom: 15px;
}
</style>
