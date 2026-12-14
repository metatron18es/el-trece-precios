const DEFAULT_DATA = {
  left: [
    ["CAFÈ", [
      ["Café solo / cortado", "1,55 €"],
      ["Café con leche", "1,65 €"],
      ["Café con leche mediano", "1,85 €"],
      ["Café con leche grande", "2,40 €"],
      ["Café capuccino", "1,85 €"],
      ["Café doble", "2,00 €"],
      ["Café americano", "1,85 €"],
      ["Café bombón / vienés", "1,85 €"],
      ["Cola Cao", "2,00 €"],
      ["Café macchiato", "1,55 €"],
      ["Café nata", "2,15 €"],
      ["Vaso de leche", "1,65 €"]
    ]],
    ["ZUMOS", [
      ["Pequeño", "1,85 €"],
      ["Mediano", "2,85 €"],
      ["Grande", "4,05 €"]
    ]],
    ["CHOCOLATE", [
      ["Chocolate pequeño", "1,90 €"],
      ["Chocolate", "2,35 €"],
      ["Chocolate suizo", "2,45 €"],
      ["Churros (unidad)", "0,80 €"]
    ]],
    ["CREPS", [
      ["Nutella", "3,80 €"],
      ["Nutella Oreo", "4,30 €"],
      ["Nutella jamón, queso y huevo", "5,10 €"]
    ]],
    ["INFUSIONES", [
      ["Distintas variedades", "2,00 €"],
      ["Infusión con leche", "2,90 €"]
    ]],
    ["REFRESCOS", [
      ["Coca-Cola / Aquarius", "2,45 €"],
      ["Pepsi Cola", "2,45 €"],
      ["Kas naranja / limón", "2,45 €"],
      ["Bitter Kas", "2,45 €"],
      ["Zumos Pascual", "2,05 €"],
      ["Batidos", "1,70 €"],
      ["Batidos Cola Cao", "1,60 €"],
      ["Mosto", "1,55 €"],
      ["Botellín agua 33 cl", "1,00 €"],
      ["Botellín agua con gas", "1,90 €"],
      ["Botella agua 1,5 L", "1,90 €"]
    ]],
    ["CERVEZAS", [
      ["Mahou 5★ tercio", "2,55 €"],
      ["Mahou 5★ botellín", "1,65 €"],
      ["Mahou tostada botellín", "1,65 €"],
      ["Mahou Radler tercio", "2,55 €"],
      ["Mahou Maestro tercio", "2,85 €"]
    ]],
    ["VINOS", [
      ["Rueda / Verdejo", "1,60 €"],
      ["Rosado", "1,60 €"],
      ["Tinto del año", "1,60 €"],
      ["Vino especial", "2,25 €"],
      ["Txakolí", "1,85 €"],
      ["Sidra", "1,05 €"],
      ["Chardonnay", "2,00 €"],
      ["Kalimotxo", "4,00 €"],
      ["Marianito", "1,80 €"],
      ["Baileys", "2,00 €"]
    ]]
  ],
  right: [
    ["BOLLERÍA", [
      ["Cookies", "1,75 €"],
      ["Curásan vienés", "1,75 €"],
      ["Curásan multicereales", "1,80 €"],
      ["Napolitana cacao pequeña", "0,90 €"],
      ["Napolitana cacao", "1,75 €"],
      ["Tarta de manzana", "2,15 €"],
      ["Mini redondo azúcar", "1,05 €"],
      ["Mini redondo bombón", "1,05 €"],
      ["Bizcocho", "1,20 €"],
      ["Magdalena", "1,20 €"],
      ["Guembita", "0,70 €"],
      ["Palmerita", "0,90 €"],
      ["Argentino", "1,30 €"],
      ["Mini magdalena", "0,30 €"]
    ]],
    ["PAN", [
      ["4 Puntas", "1,70 €"],
      ["Origen", "1,40 €"],
      ["Espiga", "1,50 €"],
      ["Terra", "1,40 €"]
    ]],
    ["PINCHOS", [
      ["Tortilla de patatas", "2,60 €"],
      ["Tortilla con txaka", "2,95 €"],
      ["Sándwich jamón y queso", "2,15 €"],
      ["Sándwich vegetal", "2,90 €"],
      ["Curásan jamón y queso", "2,95 €"],
      ["Empanadilla", "1,65 €"]
    ]],
    ["BOCADILLOS", [
      ["Bocadillo tortilla pincho", "3,75 €"],
      ["Bocata (tortilla, lomo...)", "6,10 €"],
      ["Montadito jamón, txaka, atún", "1,95 €"],
      ["Bocadillo lomo queso", "2,60 €"],
      ["Bocadillo de jamón", "4,55 €"],
      ["Bocata tortilla rellena", "2,60 €"]
    ]],
    ["TOSTADAS", [
      ["Aceite / mermelada / mantequilla", "1,95 €"],
      ["Aceite y tomate", "2,40 €"],
      ["Aceite, tomate y jamón", "3,95 €"],
      ["Aguacate", "4,25 €"],
      ["Aguacate y tomate", "4,45 €"],
      ["Aguacate, tomate y jamón", "5,40 €"],
      ["Curásan con mermelada", "2,35 €"],
      ["Tostada tortilla francesa", "3,95 €"],
      ["Tostada tomate y huevo", "3,95 €"]
    ]],
    ["BATIDOS Y FRAPÉS", [
      ["Batidos naturales / cookies", "5,00 €"],
      ["Lattes fríos", "5,00 €"],
      ["Batido frutas con leche", "5,20 €"]
    ]],
    ["TAPAS", [
      ["Gilda", "1,30 €"],
      ["Txaka", "1,95 €"],
      ["Atún", "1,95 €"]
    ]]
  ]
};

// Rellena esto una sola vez tras desplegar en Vercel (ver README.md).
const API_URL = "https://el-trece-precios.vercel.app/api/precios";
const VERIFY_PIN_URL = "https://el-trece-precios.vercel.app/api/verify-pin";

const STORAGE_KEY = "elTrecePrecios";

function loadLocalData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function cacheLocally() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

let state = loadLocalData();
let statusTimer = null;
let saveTimer = null;

function setStatus(text, kind) {
  const el = document.getElementById("sync-status");
  if (!el) return;
  el.textContent = text;
  el.className = "sync-status " + (kind || "");
  clearTimeout(statusTimer);
  if (text) statusTimer = setTimeout(() => setStatus(""), 2500);
}

function render() {
  renderColumn("col-left", state.left);
  renderColumn("col-right", state.right);
}

function saveData() {
  cacheLocally();
  render();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(pushToServer, 600);
}

function serverConfigured() {
  return !API_URL.includes("TU-PROYECTO");
}

async function pushToServer() {
  if (!serverConfigured()) return;
  setStatus("Guardando…", "saving");
  try {
    const r = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-edit-pin": localStorage.getItem(UNLOCK_KEY) || "" },
      body: JSON.stringify(state),
    });
    setStatus(r.ok ? "Guardado ✓" : "No se pudo guardar", r.ok ? "ok" : "error");
  } catch (e) {
    setStatus("Sin conexión: se guardará al reconectar", "warn");
  }
}

async function fetchFromServer() {
  if (!serverConfigured()) return;
  try {
    const r = await fetch(API_URL, { cache: "no-store" });
    if (!r.ok) return;
    const data = await r.json();
    if (data && data.left && data.right) {
      state = data;
      cacheLocally();
      render();
    }
  } catch (e) {}
}

function renderColumn(elId, categories) {
  const side = elId === "col-left" ? "left" : "right";
  const el = document.getElementById(elId);
  el.innerHTML = "";
  categories.forEach((cat, catIdx) => {
    const [name, items] = cat;
    const bar = document.createElement("div");
    bar.className = "cat-bar";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = name;
    nameSpan.contentEditable = String(unlocked);
    nameSpan.style.outline = "none";
    nameSpan.addEventListener("blur", () => {
      state[elId === "col-left" ? "left" : "right"][catIdx][0] = nameSpan.textContent.trim();
      saveData();
    });

    const catDelBtn = document.createElement("button");
    catDelBtn.className = "cat-del";
    catDelBtn.textContent = "✕";
    catDelBtn.title = "Eliminar toda esta sección";
    catDelBtn.addEventListener("click", () => {
      if (!confirm(`¿Eliminar toda la sección "${name}" y sus productos? No se puede deshacer.`)) return;
      state[side].splice(catIdx, 1);
      saveData();
    });

    bar.appendChild(nameSpan);
    bar.appendChild(catDelBtn);
    el.appendChild(bar);

    const itemsDiv = document.createElement("div");
    itemsDiv.className = "items";

    items.forEach((item, itemIdx) => {
      const row = document.createElement("div");
      row.className = "item-row";

      const nameEl = document.createElement("span");
      nameEl.className = "item-name";
      nameEl.contentEditable = String(unlocked);
      nameEl.textContent = item[0];
      nameEl.addEventListener("blur", () => {
        state[elId === "col-left" ? "left" : "right"][catIdx][1][itemIdx][0] = nameEl.textContent.trim();
        saveData();
      });

      const priceEl = document.createElement("span");
      priceEl.className = "item-price";
      priceEl.contentEditable = String(unlocked);
      priceEl.textContent = item[1];
      priceEl.addEventListener("blur", () => {
        state[elId === "col-left" ? "left" : "right"][catIdx][1][itemIdx][1] = priceEl.textContent.trim();
        saveData();
      });

      const delBtn = document.createElement("button");
      delBtn.className = "row-del";
      delBtn.textContent = "✕";
      delBtn.title = "Eliminar esta línea";
      delBtn.addEventListener("click", () => {
        state[elId === "col-left" ? "left" : "right"][catIdx][1].splice(itemIdx, 1);
        saveData();
      });

      row.appendChild(nameEl);
      row.appendChild(priceEl);
      row.appendChild(delBtn);
      itemsDiv.appendChild(row);
    });

    const addBtn = document.createElement("div");
    addBtn.className = "row-add";
    addBtn.textContent = "+ añadir línea";
    addBtn.addEventListener("click", () => {
      state[elId === "col-left" ? "left" : "right"][catIdx][1].push(["Nuevo producto", "0,00 €"]);
      saveData();
    });
    itemsDiv.appendChild(addBtn);

    el.appendChild(itemsDiv);
  });

  const addCatBtn = document.createElement("div");
  addCatBtn.className = "cat-add";
  addCatBtn.textContent = "+ añadir sección";
  addCatBtn.addEventListener("click", () => {
    const name = prompt("Nombre de la nueva sección (ej. POSTRES):");
    if (!name || !name.trim()) return;
    state[side].push([name.trim().toUpperCase(), [["Nuevo producto", "0,00 €"]]]);
    saveData();
  });
  el.appendChild(addCatBtn);
}

function resetDefaults() {
  if (!confirm("Esto borra tus cambios y vuelve a los precios originales. ¿Seguro?")) return;
  state = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveData();
}

const UNLOCK_KEY = "elTreceUnlocked";

// La contraseña correcta nunca vive en este archivo: solo se comprueba en el
// servidor (variable de entorno EDIT_PIN en Vercel, ver api/verify-pin.js).
let pinRequired = false;
let unlocked = false;

async function checkPin(pinToTry) {
  if (!serverConfigured()) return { required: false, ok: true };
  try {
    const r = await fetch(VERIFY_PIN_URL, {
      headers: { "x-edit-pin": pinToTry || "" },
      cache: "no-store",
    });
    return await r.json();
  } catch (e) {
    return { required: true, ok: false };
  }
}

async function refreshLockState() {
  const saved = localStorage.getItem(UNLOCK_KEY) || "";
  const result = await checkPin(saved);
  pinRequired = result.required;
  unlocked = result.ok;
  if (pinRequired && !unlocked) localStorage.removeItem(UNLOCK_KEY);
  renderLockUI();
}

function renderLockUI() {
  document.body.classList.toggle("unlocked", unlocked);
  render();
  const el = document.getElementById("lock-controls");
  el.innerHTML = "";

  if (unlocked) {
    if (pinRequired) {
      const lockBtn = document.createElement("button");
      lockBtn.className = "secondary";
      lockBtn.textContent = "🔒 Bloquear edición";
      lockBtn.onclick = () => {
        localStorage.removeItem(UNLOCK_KEY);
        unlocked = false;
        renderLockUI();
      };
      el.appendChild(lockBtn);
    }
    const resetBtn = document.createElement("button");
    resetBtn.className = "danger";
    resetBtn.textContent = "↺ Precios originales";
    resetBtn.onclick = resetDefaults;
    el.appendChild(resetBtn);
  } else {
    const unlockBtn = document.createElement("button");
    unlockBtn.className = "secondary";
    unlockBtn.textContent = "🔓 Desbloquear edición";
    unlockBtn.onclick = async () => {
      const pin = prompt("Contraseña para editar los precios:") || "";
      if (!pin) return;
      const result = await checkPin(pin);
      if (result.ok) {
        localStorage.setItem(UNLOCK_KEY, pin);
        unlocked = true;
        renderLockUI();
      } else {
        alert("Contraseña incorrecta.");
      }
    };
    el.appendChild(unlockBtn);
  }
}

render();
refreshLockState();
fetchFromServer();
