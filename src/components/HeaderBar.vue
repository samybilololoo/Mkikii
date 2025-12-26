<template>
  <header class="header">
    <div class="container header-content">

      <div class="logo">
        <img src="/logo.svg" alt="Logo Commune de KIKII" class="logo-img" />
        <h1>Commune de KIKII</h1>
      </div>

      <nav class="nav">
        <router-link to="/">Accueil</router-link>

        <!-- MENU AVEC DROPDOWN -->
        <div class="dropdown">
          <span class="nav-link">Activités ▾</span>

          <div class="dropdown-menu">
            <router-link to="/activites/agriculture">Agriculture</router-link>
            <router-link to="/activites/sante">Santé</router-link>
            <router-link to="/activites/transport">Transport</router-link>
            <router-link to="/activites/environnement">Environnement</router-link>
            <router-link to="/activites/education">Éducation</router-link>
            <router-link to="/activites/admin">Administration</router-link>
            <router-link to="/activites/eau">Eau-Assainissement</router-link>
          </div>
        </div>

        <router-link to="/projets">Projets</router-link>
        <router-link to="/ressources">Ressources</router-link>
        <router-link to="/login" class="login-btn">Connexion</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: #0b4f28;
  color: white;
  padding: 18px 0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

.container {
  width: 90%;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

nav a,
.nav-link {
  color: white;
  margin-left: 20px;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
}

nav a:hover,
.nav-link:hover {
  color: #cbe8d4;
}

/* DROPDOWN */
.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-menu {
  position: absolute;
  left: 0;
  top: 120%;
  background: white;
  min-width: 200px;
  border-radius: 6px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.20);
  opacity: 0;
  visibility: hidden;
  transition: all 0.25s ease;
  padding: 10px 0;
  z-index: 99;
}

.dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  top: 100%;
}

.dropdown-menu a {
  display: block;
  padding: 10px 15px;
  color: #0b4f28;
  font-weight: 600;
}

.dropdown-menu a:hover {
  background: #e8f3ed;
  color: #0b4f28;
}

/* Bouton Login */
.login-btn {
  background: white;
  color: #0b4f28;
  padding: 8px 14px;
  border-radius: 5px;
}

.login-btn:hover {
  background: #cbe8d4;
}
</style>
