const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user || user.role_id !== 2) window.location.href = "index.html";

const sidebar = document.querySelector(".sidebar");
const toggleBtn = document.getElementById("toggleBtn");
const contentArea = document.getElementById("contentArea");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  toggleBtn.textContent = sidebar.classList.contains("collapsed") ? "⮞" : "⮜";
});

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

loadTasks();

function loadTasks() {
  const myTasks = tasks.filter(t => t.assigned === user.email);
  contentArea.innerHTML = `
    <h2>My Tasks</h2>
    <table class="table">
      <thead><tr><th>Title</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>
        ${myTasks.map(t => `
          <tr>
            <td>${t.title}</td>
            <td>${t.status}</td>
            <td>
              <select onchange="updateStatus(${t.id}, this.value)">
                <option ${t.status === "Pending" ? "selected" : ""}>Pending</option>
                <option ${t.status === "On Progress" ? "selected" : ""}>On Progress</option>
                <option ${t.status === "Done" ? "selected" : ""}>Done</option>
              </select>
            </td>
          </tr>`).join("")}
      </tbody>
    </table>
  `;
}

function updateStatus(id, status) {
  const idx = tasks.findIndex(t => t.id === id);
  tasks[idx].status = status;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}
