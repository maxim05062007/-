// ===============================
// ПРОСТОЙ И ПОНЯТНЫЙ SCRIPT.JS
// ===============================


// ===== ПОЛУЧЕНИЕ ДАННЫХ =====
function getComponent(id) {
  const value = document.getElementById(id).value.split(",");

  return {
    price: Number(value[0]),
    power: Number(value[1])
  };
}


// ===== ПРОВЕРКА ВЫБОРА =====
function allSelected(parts) {
  return parts.every(p => p.price > 0);
}


// ===== РАСЧЕТ ПК =====
function calculateConfig() {

  const cpu = getComponent("cpu");
  const gpu = getComponent("gpu");
  const ram = getComponent("ram");
  const ssd = getComponent("ssd");

  const parts = [cpu, gpu, ram, ssd];

  // если не всё выбрано
  if (!allSelected(parts)) {
    document.getElementById("result").innerHTML =
      "<span style='color:red'>Выберите все компоненты</span>";
    return;
  }

  const totalPrice = parts.reduce((sum, p) => sum + p.price, 0);
  const totalPower = parts.reduce((sum, p) => sum + p.power, 0);

  const psu = Math.ceil(totalPower * 1.25);

  let level = "";
  if (totalPrice > 25000) level = "🔥 Игровой ПК";
  else if (totalPrice > 15000) level = "👍 Средний ПК";
  else level = "💻 Бюджетный ПК";

  document.getElementById("result").innerHTML = `
    <h3>Результат:</h3>
    <p><b>Стоимость:</b> ${totalPrice} лей</p>
    <p><b>Потребление:</b> ${totalPower} Вт</p>
    <p><b>Рекомендуемый БП:</b> ${psu} Вт</p>
    <p><b>Тип:</b> ${level}</p>
  `;
}


// ===== СБРОС =====
function resetConfig() {

  ["cpu","gpu","ram","ssd"].forEach(id => {
    document.getElementById(id).selectedIndex = 0;
  });

  document.getElementById("result").innerHTML = "";
}


// ===== АВТОРАСЧЕТ ПРИ ВЫБОРЕ =====
function autoCalculate() {
  const selects = document.querySelectorAll("select");

  selects.forEach(s => {
    s.addEventListener("change", calculateConfig);
  });
}


// ===============================
// КОММЕНТАРИИ
// ===============================


// ===== ЗАЩИТА =====
function safe(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}


// ===== ДОБАВИТЬ =====
function addComment() {

  const name = document.getElementById("name").value.trim();
  const text = document.getElementById("text").value.trim();

  if (name === "" || text === "") {
    alert("Заполните все поля");
    return;
  }

  const comment = {
    name,
    text,
    date: new Date().toLocaleString()
  };

  let comments = JSON.parse(localStorage.getItem("comments") || "[]");

  comments.unshift(comment);

  localStorage.setItem("comments", JSON.stringify(comments));

  document.getElementById("name").value = "";
  document.getElementById("text").value = "";

  renderComments();
}


// ===== ПОКАЗАТЬ =====
function renderComments() {

  const list = document.getElementById("list");
  let comments = JSON.parse(localStorage.getItem("comments") || "[]");

  if (comments.length === 0) {
    list.innerHTML = "<p>Комментариев пока нет</p>";
    return;
  }

  list.innerHTML = comments.map((c, i) => `
    <div class="comment">
      <b>${safe(c.name)}</b>
      <small>${c.date}</small>
      <button onclick="deleteComment(${i})">❌</button>
      <p>${safe(c.text)}</p>
    </div>
  `).join("");
}


// ===== УДАЛИТЬ =====
function deleteComment(index) {

  let comments = JSON.parse(localStorage.getItem("comments") || "[]");

  comments.splice(index, 1);

  localStorage.setItem("comments", JSON.stringify(comments));

  renderComments();
}


// ===== ЗАГРУЗКА =====
window.addEventListener("DOMContentLoaded", () => {
  autoCalculate();
  renderComments();
});