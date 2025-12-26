<template>
  <div :class="['login-page', dark ? 'dark' : '']">

    <div class="theme-switch" @click="toggleDark" title="Toggle theme">
      <span v-if="!dark">🌙</span>
      <span v-else>☀️</span>
    </div>

    <div class="login-card">

      <h2>Connexion</h2>
      <p class="subtitle">Accédez à votre espace sécurisé</p>

      <form @submit.prevent="login">

        <div class="form-group">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="Votre email" required />
        </div>

        <div class="form-group">
          <label>Mot de passe</label>
          <input
            v-model="password"
            type="password"
            placeholder="Votre mot de passe"
            required
          />
        </div>

        <button class="btn-login" :disabled="loading">
          <span v-if="!loading">Se connecter</span>
          <span v-else class="loader" aria-hidden="true"></span>
        </button>

        <div class="links">
          <router-link to="/register">Créer un compte</router-link>
          <a href="#" @click.prevent="showForgot = true">Mot de passe oublié ?</a>
        </div>

        <div v-if="error" class="error-msg" role="alert">{{ error }}</div>
      </form>
    </div>

    <!-- MODAL MOT DE PASSE OUBLIÉ -->
    <div v-if="showForgot" class="modal" @click.self="showForgot = false">
      <div class="modal-content">
        <h3>Réinitialiser le mot de passe</h3>
        <p>Entrez votre email pour recevoir un lien de réinitialisation.</p>

        <input v-model="forgotEmail" type="email" placeholder="Votre email" />

        <button class="btn-login" @click="sendResetEmail" :disabled="resetLoading">
          <span v-if="!resetLoading">Envoyer</span>
          <span v-else class="loader loader-small"></span>
        </button>

        <button class="btn-close" @click="showForgot = false">Fermer</button>

        <div v-if="resetMsg" class="success">{{ resetMsg }}</div>
      </div>
    </div>

  </div>
</template>

<script>
import api from "../services/api";
import router from "../router";   // 🔥 tu l'avais commenté !

export default {
  data() {
    return {
      email: "",
      password: "",
      loading: false,
      error: "",
      dark: false
    };
  },

  methods: {
    async login() {     // 🔥 la méthode doit s'appeler login, pas handleLogin
      this.error = "";
      this.loading = true;

      try {
        const res = await api.post("/auth/login", {
          email: this.email,
          password: this.password
        });

        // Stocker token + rôle
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        // Redirection selon rôle
        if (res.data.role === "ADMIN") {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }

      } catch (error) {
        console.error("Erreur Login.vue :", error);
        this.error = error.response?.data?.message || "Email ou mot de passe incorrect";
      }

      this.loading = false;
    }
  }
};
</script>

<style scoped>
/* (garde ton style existant — je n'ai pas modifié la mise en forme) */

/* 🌙 Mode sombre global */
.dark {
  background: #0d1b13 !important;
  color: white;
}

/* Bouton mode sombre */
.theme-switch {
  position: fixed;
  top: 20px;
  right: 25px;
  font-size: 26px;
  cursor: pointer;
  transition: 0.3s;
}

/* PAGE */
.login-page {
  height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: var(--kiki-bg);
  padding: 20px;
}

/* CARD */
.login-card {
  background: white;
  padding: 40px;
  width: 380px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.12);
  text-align: center;
  animation: fadeIn .4s ease;
}

.dark .login-card {
  background: #122218;
  box-shadow: 0 10px 30px rgba(255,255,255,0.08);
}

h2 { color: var(--kiki-green); }
.dark h2 { color: #8fe8b1; }

input {
  width: 100%;
  padding: 12px;
  margin-top: 6px;
  border-radius: 10px;
  border: 1px solid #ccc;
}

.dark input {
  background: #1c3127;
  color: white;
  border-color: #406f55;
}

/* BUTTON */
.btn-login {
  width: 100%;
  background: var(--kiki-green);
  color: white;
  padding: 12px;
  border-radius: 10px;
  margin-top: 10px;
  font-weight: 600;
}

.btn-login:disabled {
  opacity: .7;
}

/* Loader animation */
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

/* LINKS */
.links {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
}

.links a {
  font-size: 14px;
  text-decoration: underline;
  cursor: pointer;
}

/* ERROR */
.error-msg {
  margin-top: 15px;
  color: #d9534f;
  font-size: 14px;
}

/* MODAL RESET MDP */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background: white;
  padding: 30px;
  width: 350px;
  border-radius: 14px;
  text-align: center;
}

.dark .modal-content {
  background: #1c3127;
  color: white;
}

.success {
  margin-top: 10px;
  color: #18a75a;
}

.btn-close {
  background: transparent;
  color: var(--kiki-green);
  border: none;
  margin-top: 10px;
}
</style>
