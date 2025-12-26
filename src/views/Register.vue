<template>
  <div class="register-page">
    <div class="register-card">
      <h2>Créer un compte</h2>
      <p class="subtitle">Votre compte devra être validé par un administrateur</p>

      <form @submit.prevent="register">

        <div class="form-group">
          <label>Nom</label>
          <input v-model="nom" type="text" required />
        </div>

        <div class="form-group">
          <label>Prénom</label>
          <input v-model="prenom" type="text" required />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input v-model="email" type="email" required />
        </div>

        <div class="form-group">
          <label>Mot de passe</label>
          <input v-model="password" type="password" required />
        </div>

        <div class="form-group">
          <label>Rôle</label>
          <select v-model="role">
            <option value="STAFF">STAFF</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>

        <button class="btn-register" :disabled="loading">
          <span v-if="!loading">Créer un compte</span>
          <span v-else class="loader"></span>
        </button>

        <router-link class="login-link" to="/login">
          Déjà un compte ? Connexion
        </router-link>

        <div v-if="error" class="error-msg">{{ error }}</div>
        <div v-if="success" class="success-msg">{{ success }}</div>
      </form>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      nom: "",
      prenom: "",
      email: "",
      password: "",
      role: "STAFF",   // 🔥 nouveau champ
      loading: false,
      error: null,
      success: null,
    };
  },

  methods: {
    async register() {
      this.error = null;
      this.success = null;
      this.loading = true;

      try {
        const res = await api.post("/auth/register", {
          nom: this.nom,
          prenom: this.prenom,
          email: this.email,
          password: this.password,
          role: this.role,
        });

        this.success = res.data.message;

        this.nom = "";
        this.prenom = "";
        this.email = "";
        this.password = "";
        this.role = "STAFF";

      } catch (err) {
        console.error("❌ Erreur Register.vue :", err.response?.data || err);
        this.error = err.response?.data?.message || "Erreur lors de l'inscription";
      }

      this.loading = false;
    },
  },
};
</script>

<style scoped>
.register-page {
  height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: var(--kiki-bg);
  padding: 20px;
}

.register-card {
  background: #ffffff;
  padding: 40px;
  width: 400px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.12);
  text-align: center;
}

h2 {
  color: var(--kiki-green);
  margin-bottom: 10px;
}

select, input {
  width: 100%;
  padding: 12px;
  margin-top: 6px;
  border-radius: 10px;
  border: 1px solid #ccc;
}

.btn-register {
  width: 100%;
  background: var(--kiki-green);
  color: --kiki-green;
  padding: 12px;
  border-radius: 10px;
  margin-top: 15px;
  font-weight: 600;
}

.error-msg {
  color: #d9534f;
  margin-top: 10px;
}

.success-msg {
  color: #18a75a;
  margin-top: 10px;
}

.login-link {
  margin-top: 10px;
  display: block;
  font-size: 14px;
  text-decoration: underline;
}

.loader {
  height: 18px;
  width: 18px;
  border: 3px solid white;
  border-top-color: transparent;
  border-radius: 50%;
  display: inline-block;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
