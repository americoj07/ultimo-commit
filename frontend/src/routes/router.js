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
  const view = routes[path] || routes["/home"];
 
  document.getElementById("app").innerHTML = view();
 
  // Actualiza el botón del navbar en cada navegación
  updateNavbar();
 
  if (path === "/login") {
    loginEvents();
    overlayEvents();
    record();
  }
 
  if (path === "/searchProduct") {
    initStores();
  }
}
 
/*
NAVBAR — muestra el nombre del usuario si hay sesión activa
*/
function updateNavbar() {
  const btn  = document.getElementById("nav-login-btn");
  if (!btn) return;
 
  const user = JSON.parse(localStorage.getItem("user"));
 
  if (user) {
    // Usuario logueado: mostrar nombre y deshabilitar el link
    btn.textContent = ` ${user.name}`;
    btn.removeAttribute("href");
    btn.removeAttribute("data-link");
    btn.style.cursor  = "default";
    btn.style.opacity = "0.85";
  } else {
    // Sin sesión: restaurar el botón de Login
    btn.textContent = "Login";
    btn.setAttribute("href", "/login");
    btn.setAttribute("data-link", "");
    btn.style.cursor  = "pointer";
    btn.style.opacity = "1";
  }
}
 
window.addEventListener("popstate", router);
router();