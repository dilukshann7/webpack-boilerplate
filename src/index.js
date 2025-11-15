import "./index.css";
import { Header } from "./header.js";
import { Home } from "./home.js";

export function App() {
  const app = document.querySelector(".app");
  app.innerHTML = `
    ${Header()}
    ${Home()}
  `;
  return app;
}

App();
