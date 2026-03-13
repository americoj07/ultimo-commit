import { Home } from "../pages/Home/Home.js";
import { Guide } from "../pages/Guide/Guide.js";
import { Offers } from "../pages/Offers/Offers.js";
import { Login, loginEvents, overlayEvents, record } from "../pages/Login/Login.js";
import { Stores, initStores } from "../pages/Stores/Stores.js";

export const routes = {
  "/home"         : Home,
  "/guide"        : Guide,
  "/offers"       : Offers,
  "/login"        : Login,
  "/searchProduct": Stores
};

const protectedRoutes = ["/offers"];

document.body.addEventListener("click", (e) => {
  const link = e.target.closest("[data-link]");
  if (link) {
    e.preventDefault();
    navigate(link.getAttribute("href"));
  }
});

function navigate(route) {
  window.history.pushState({}, "", route);
  router();
}

window.navigateTo = navigate;

export function router() {
  const path = window.location.pathname;
  const user = JSON.parse(localStorage.getItem("user"));

  // Ruta protegida sin sesión → redirigir al login
  if (protectedRoutes.includes(path) && !user) {
    window.history.replaceState({}, "", "/login");
    document.getElementById("app").innerHTML = Login();
    updateNavbar();
    updateNavLinks();
    loginEvents();
    overlayEvents();
    record();
    return;
  }

  const view = routes[path] || routes["/home"];
  document.getElementById("app").innerHTML = view();

  updateNavbar();
  updateNavLinks();

  if (path === "/login") {
    loginEvents();
    overlayEvents();
    record();
  }

  if (path === "/searchProduct") {
    initStores();
  }
}

function updateNavbar() {
  const btn = document.getElementById("nav-login-btn");
  if (!btn) return;

  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    const inicial = user.name.charAt(0).toUpperCase();
    btn.outerHTML = `
      <div class="nav-user" id="nav-login-btn">
        <div class="nav-chip">
          <div class="nav-avatar">${inicial}</div>
          <span class="nav-username">${user.name}</span>
        </div>
        <button class="nav-logout" id="logout-btn">Salir</button>
      </div>
    `;
    document.getElementById("logout-btn").addEventListener("click", () => {
      localStorage.removeItem("user");
      navigate("/login");
    });
  } else {
    btn.outerHTML = `
      <a href="/login" class="nav-login" id="nav-login-btn" data-link>Login</a>
    `;
  }
}

function updateNavLinks() {
  const user = JSON.parse(localStorage.getItem("user"));
  const offerLink = document.querySelector('.nav-links a[href="/offers"]');
  if (!offerLink) return;
  offerLink.style.display = user ? "inline" : "none";
}

window.addEventListener("popstate", router);
router();