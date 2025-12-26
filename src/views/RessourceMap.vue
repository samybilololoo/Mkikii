<template>
  <div id="map" style="height: 600px;"></div>
</template>

<script>
import L from "leaflet";
import api from "../services/api";

export default {
  async mounted() {
    const map = L.map("map").setView([9.3, 2.4], 12); // coords de la commune ?

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

    const res = await api.get("/ressources");

    res.data.forEach((r) => {
      if (!r.localisation) return;

      const { coordinates } = r.localisation; // postgis geometry

      L.marker([coordinates[1], coordinates[0]])
        .addTo(map)
        .bindPopup(`<strong>${r.nom}</strong><br>${r.description}`);
    });
  },
};
</script>
