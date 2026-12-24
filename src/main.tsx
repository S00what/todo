import { createRoot } from "react-dom/client";
import App from "./App.js";
import "./assets/scss/main.scss";
import './i18n.js';
import './practice.ts'

let root = document.getElementById("root")
if (root) {
    createRoot(root).render(<App />);
}

