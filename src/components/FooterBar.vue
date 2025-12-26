<template>
  <footer class="footer">
    <div class="container footer-grid">

      <div>
        <h3>Commune de KIKII</h3>
        <p>Développement local, gouvernance et projets communautaires.</p>
        
        <div class="social-links">
          <a href="URL_FACEBOOK" target="_blank" aria-label="Facebook"><font-awesome-icon :icon="['fab', 'facebook']" /></a>
          <a href="URL_INSTAGRAM" target="_blank" aria-label="Instagram"><font-awesome-icon :icon="['fab', 'instagram']" /></a>
          <a href="URL_TWITTER" target="_blank" aria-label="Twitter"><font-awesome-icon :icon="['fab', 'twitter']" /></a>
          <a href="URL_WHATSAPP" target="_blank" aria-label="WhatsApp"><font-awesome-icon :icon="['fab', 'whatsapp']" /></a>
        </div>
        </div>

      <div>
        <h4>Liens rapides</h4>
        <ul>
          <li><router-link to="/">Accueil</router-link></li>
          <li><router-link to="/projets">Projets</router-link></li>
          <li><router-link to="/ressources">Ressources</router-link></li>
          <li><router-link to="/login">Connexion</router-link></li>
        </ul>
      </div>

      <div>
        <h4>Contact</h4>
        <p>Email : mairie@kikii.bj</p>
        <p>Téléphone : +237 695200002</p>
        <p>Adresse : Hôtel de Ville, KIKII, Cameroun</p>
        
        <a href="https://wa.me/237695200002" target="_blank" class="chat-link">
            <font-awesome-icon :icon="['fab', 'whatsapp']" /> Démarrer le Chat
        </a>
      </div>

    </div>

    <div class="copyright">
      © {{ new Date().getFullYear() }} Commune de KIKII – Tous droits réservés.
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #083a1d;
  color: white;
  padding: 40px 0 10px;
}

.container {
  width: 90%;
  margin: auto;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 30px;
}

h3, h4 {
  margin-bottom: 12px;
  color: #82c89b;
}

ul {
  padding: 0;
  list-style: none;
}

ul li {
  margin-bottom: 8px;
}

ul a {
  color: #cfe8d8;
  text-decoration: none;
}

ul a:hover {
  color: white;
}

copyright {
  text-align: center;
  margin-top: 25px;
  padding-top: 12px;
  border-top: 1px solid #1b5a33;
}
<style scoped>
/* Styles existants... */

.social-links {
  margin-top: 20px;
  display: flex; /* Aligner les icônes horizontalement */
  gap: 15px; /* Espace entre les icônes */
}

.social-links a {
  color: white; /* Couleur par défaut */
  font-size: 24px;
  transition: color 0.3s;
}

.social-links a:hover {
  color: #82c89b; /* Couleur au survol */
}

/* Style pour le lien de chat (bouton) */
.chat-link {
    display: inline-flex;
    align-items: center;
    margin-top: 15px;
    padding: 8px 15px;
    background-color: #25D366; /* Couleur de WhatsApp */
    color: white !important;
    text-decoration: none;
    border-radius: 5px;
    font-weight: bold;
    transition: background-color 0.3s;
}

.chat-link:hover {
    background-color: #128C7E;
}

.chat-link svg {
    margin-right: 8px;
}

/* N'oubliez pas de mettre à jour la classe copyright, car il manquait le point ! */
.copyright { /* CORRECTION DE LA SÉLECTION ICI */
  text-align: center;
  margin-top: 25px;
  padding-top: 12px;
  border-top: 1px solid #1b5a33;
}

</style>
