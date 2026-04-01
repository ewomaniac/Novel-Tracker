let data = {
  "Want to Read": {
    "BL": [],
    "Manhwa": [],
    "Danmei": [],
    "Novels": []
  },
  "Have Read": {
    "BL": [],
    "Manhwa": [],
    "Danmei": [],
    "Novels": []
  }
};

let path = [];
const app = document.getElementById("app");

function renderHome() {
  app.innerHTML = `
    <div class="container">
      <h1>My Library</h1>
      <div class="grid">
        ${Object.keys(data).map(name => `
          <div class="card" onclick="enterShelf('${name}')">${name}</div>
        `).join("")}
        <div class="card" onclick="addShelf()">＋ Add Shelf</div>
      </div>
    </div>
  `;
}

function enterShelf(name) {
  path = [name];
  renderLevel();
}

function renderLevel() {
  let ref = getCurrent();

  app.innerHTML = `
    <div class="container">
      <h2 onclick="goBack()">← Back</h2>
      <h1>${path.join(" / ")}</h1>
      <div class="grid">
        ${Object.keys(ref).map(key => {
          if (Array.isArray(ref[key])) {
            return ref[key].map(item => `
              <div class="card">
                <img src="${item.img}">
                <div class="overlay">${item.name}</div>
              </div>
            `).join("");
          } else {
            return `<div class="card" onclick="enter('${key}')">${key}</div>`;
          }
        }).join("")}
      </div>
      <button onclick="addCategory()">+ Add Category</button>
    </div>
  `;
}

function getCurrent() {
  let ref = data;
  for (let p of path) ref = ref[p];
  return ref;
}

function enter(name) {
  path.push(name);
  renderLevel();
}

function goBack() {
  path.pop();
  if (path.length === 0) renderHome();
  else renderLevel();
}

function addShelf() {
  let name = prompt("Shelf name?");
  if (!name) return;
  data[name] = {};
  renderHome();
}

function addCategory() {
  let ref = getCurrent();

  if (Array.isArray(ref)) {
    alert("Cannot add category inside items");
    return;
  }

  let name = prompt("Category name?");
  if (!name) return;

  ref[name] = [];
  renderLevel();
}

function openModal() {
  let ref = getCurrent();

  if (!Array.isArray(ref)) {
    alert("Go inside a category first");
    return;
  }

  document.getElementById("modal").style.display = "flex";
}

function addItem() {
  let file = document.getElementById("imageInput").files[0];
  let name = document.getElementById("nameInput").value;

  if (!file || !name) return alert("Add both image and name");

  let reader = new FileReader();
  reader.onload = function(e) {
    let ref = getCurrent();
    ref.push({ name, img: e.target.result });
    renderLevel();
  };

  reader.readAsDataURL(file);
  document.getElementById("modal").style.display = "none";
}

renderHome();
