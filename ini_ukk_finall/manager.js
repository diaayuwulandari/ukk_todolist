// Auth check
const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user || user.role_id !== 1) window.location.href = "index.html";

// Sidebar logic
const sidebar = document.querySelector(".sidebar");
const toggleBtn = document.getElementById("toggleBtn");
const contentArea = document.getElementById("contentArea");
const menuItems = document.querySelectorAll(".menu-item");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  toggleBtn.textContent = sidebar.classList.contains("collapsed") ? "⮞" : "⮜";
});

menuItems.forEach(item => {
  item.addEventListener("click", () => {
    menuItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    loadPage(item.dataset.page);
  });
});

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// Load data from localStorage
let allUsers = JSON.parse(localStorage.getItem("users")) || [];
let employees = allUsers.filter(e => e.role_id === 2);
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

loadPage("dashboard");

function loadPage(page) {
  if (page === "dashboard") {
    showDashboard();
  }

  if (page === "employees") {
    showEmployees();
  }

  if (page === "tasks") {
    showTasks();
  }
}

/* -------------------
   DASHBOARD
------------------- */
function showDashboard() {
  const empList = employees.filter(e => e.role_id === 2);
  const pendingTasks = tasks.filter(t => t.status === "Pending").length;
  const completedTasks = tasks.filter(t => t.status === "Completed").length;
  const inProgressTasks = tasks.filter(t => t.status === "In Progress").length;

  contentArea.innerHTML = `
    <div style="margin-top: 2rem;">
      <h2 style="margin-bottom: 1.5rem; color: #333;">Welcome back, Manager!</h2>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
        <div style="background: linear-gradient(135deg, #fac95fff 0%, #f8e1afff 100%); padding: 1.5rem; border-radius: 15px; color: white; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
          <div style="font-size: 2rem; font-weight: 600;">${empList.length}</div>
          <div style="opacity: 0.9;">Total Employees</div>
        </div>
        
        <div style="background: linear-gradient(135deg, #f3cc76ff 0%, #f8e1afff 100%); padding: 1.5rem; border-radius: 15px; color: white; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
          <div style="font-size: 2rem; font-weight: 600;">${tasks.length}</div>
          <div style="opacity: 0.9;">Total Tasks</div>
        </div>
        
        <div style="background: linear-gradient(135deg, #f3cc76ff 0%, #f8e1afff 100%); padding: 1.5rem; border-radius: 15px; color: white; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
          <div style="font-size: 2rem; font-weight: 600;">${pendingTasks}</div>
          <div style="opacity: 0.9;">Pending Tasks</div>
        </div>
        
        <div style="background: linear-gradient(135deg, #f3cc76ff 0%, #f8e1afff 100%); padding: 1.5rem; border-radius: 15px; color: white; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
          <div style="font-size: 2rem; font-weight: 600;">${completedTasks}</div>
          <div style="opacity: 0.9;">Completed Tasks</div>
        </div>
      </div>

      <div style="background: white; padding: 1.5rem; border-radius: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
        <h3 style="margin-bottom: 1rem; color: #333;">Task Overview</h3>
        <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
          <div>
            <div style="color: #666; font-size: 0.9rem;">Pending</div>
            <div style="font-size: 1.5rem; font-weight: 600; color: #4facfe;">${pendingTasks}</div>
          </div>
          <div>
            <div style="color: #666; font-size: 0.9rem;">In Progress</div>
            <div style="font-size: 1.5rem; font-weight: 600; color: #f5576c;">${inProgressTasks}</div>
          </div>
          <div>
            <div style="color: #666; font-size: 0.9rem;">Completed</div>
            <div style="font-size: 1.5rem; font-weight: 600; color: #43e97b;">${completedTasks}</div>
          </div>
        </div>
      </div>

      ${tasks.length > 0 ? `
        <div style="background: white; padding: 1.5rem; border-radius: 15px; margin-top: 1.5rem; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
          <h3 style="margin-bottom: 1rem; color: #333;">Recent Tasks</h3>
          <table class="table" style="margin-top: 0;">
            <thead><tr><th>Title</th><th>Assigned To</th><th>Status</th></tr></thead>
            <tbody>
              ${tasks.slice(-5).reverse().map(t => `
                <tr>
                  <td>${t.title}</td>
                  <td>${t.assigned}</td>
                  <td><span style="padding: 4px 12px; border-radius: 20px; font-size: 0.85rem; background: ${
                    t.status === 'Completed' ? '#e8f8f5' : 
                    t.status === 'In Progress' ? '#fff3e0' : '#e3f2fd'
                  }; color: ${
                    t.status === 'Completed' ? '#27ae60' : 
                    t.status === 'In Progress' ? '#f39c12' : '#e9ab26ff'
                  };">${t.status}</span></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      ` : ''}
    </div>
  `;
}

/* -------------------
   EMPLOYEE CRUD
------------------- */
function showEmployees() {
  const empList = employees.filter(e => e.role_id === 2);
  contentArea.innerHTML = `
    <h2>Manage Employees</h2>
    <button class="btn" onclick="openEmployeeModal()">Add Employee</button>
    <table class="table">
      <thead><tr><th>Email</th><th>Password</th><th>Action</th></tr></thead>
      <tbody>
        ${empList.map(e => `
          <tr>
            <td>${e.email}</td>
            <td>${e.password}</td>
            <td>
              <button class="btn" onclick="editEmployee(${e.id})">Edit</button>
              <button class="btn" style="background:#ff4d4d" onclick="deleteEmployee(${e.id})">Delete</button>
            </td>
          </tr>`).join("")}
      </tbody>
    </table>
  `;
}

// Modal for employee
function openEmployeeModal(editId = null) {
  const modalHTML = `
    <div class="modal active" id="employeeModal" onclick="closeModalOnBackdrop(event, 'employeeModal')">
      <div class="modal-content" onclick="event.stopPropagation()">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <h2 style="margin: 0;">${editId ? "Edit Employee" : "Add Employee"}</h2>
          <button onclick="closeModal('employeeModal')" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #999;">&times;</button>
        </div>
        <input type="email" id="empEmail" placeholder="Email">
        <input type="password" id="empPassword" placeholder="Password">
        <button class="btn" onclick="${editId ? `saveEmployee(${editId})` : "saveEmployee()"}">Save</button>
      </div>
    </div>`;
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  if (editId) {
    const emp = allUsers.find(e => e.id === editId);
    document.getElementById("empEmail").value = emp.email;
    document.getElementById("empPassword").value = emp.password;
  }
}

function saveEmployee(id = null) {
  const email = document.getElementById("empEmail").value.trim();
  const password = document.getElementById("empPassword").value.trim();
  if (!email || !password) {
    showNotification("Please fill all fields.", "error");
    return;
  }

  // Check if email already exists (except when editing the same user)
  const emailExists = allUsers.find(u => u.email === email && u.id !== id);
  if (emailExists) {
    showNotification("Email already exists!", "error");
    return;
  }

  if (id) {
    // Edit existing employee
    const idx = allUsers.findIndex(e => e.id === id);
    if (idx !== -1) {
      allUsers[idx].email = email;
      allUsers[idx].password = password;
      // Keep role_id unchanged
    }
  } else {
    // Add new employee - generate unique ID
    const newId = allUsers.length > 0 ? Math.max(...allUsers.map(u => u.id)) + 1 : 3;
    allUsers.push({
      id: newId,
      email,
      password,
      role_id: 2
    });
  }

  localStorage.setItem("users", JSON.stringify(allUsers));
  employees = allUsers.filter(e => e.role_id === 2); // Update employees list
  closeModal('employeeModal');
  showNotification(id ? "Employee updated successfully!" : "Employee added successfully!", "success");
  showEmployees();
}

function editEmployee(id) {
  openEmployeeModal(id);
}

function deleteEmployee(id) {
  if (confirm("Delete this employee?")) {
    allUsers = allUsers.filter(e => e.id !== id);
    localStorage.setItem("users", JSON.stringify(allUsers));
    employees = allUsers.filter(e => e.role_id === 2); // Update employees list
    showNotification("Employee deleted successfully!", "success");
    showEmployees();
  }
}

/* -------------------
   TASK CRUD
------------------- */
function showTasks() {
  const employeeList = employees.filter(e => e.role_id === 2);
  contentArea.innerHTML = `
    <h2>Manage Tasks</h2>
    <button class="btn" onclick="openTaskModal()">Add Task</button>
    <table class="table">
      <thead><tr><th>Title</th><th>Assigned</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>
        ${tasks.map(t => `
          <tr>
            <td>${t.title}</td>
            <td>${t.assigned}</td>
            <td>${t.status}</td>
            <td>
              <button class="btn" onclick="editTask(${t.id})">Edit</button>
              <button class="btn" style="background:#ff4d4d" onclick="deleteTask(${t.id})">Delete</button>
            </td>
          </tr>`).join("")}
      </tbody>
    </table>
  `;
}

function openTaskModal(editId = null) {
  const employeeList = employees.filter(e => e.role_id === 2);
  const modalHTML = `
    <div class="modal active" id="taskModal" onclick="closeModalOnBackdrop(event, 'taskModal')">
      <div class="modal-content" onclick="event.stopPropagation()">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <h2 style="margin: 0;">${editId ? "Edit Task" : "Add Task"}</h2>
          <button onclick="closeModal('taskModal')" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #999;">&times;</button>
        </div>
        <input type="text" id="taskTitle" placeholder="Task title">
        <select id="assignedUser">
          <option value="">Assign to user...</option>
          ${employeeList.map(e => `<option value="${e.email}">${e.email}</option>`).join("")}
        </select>
        <button class="btn" onclick="${editId ? `saveTask(${editId})` : "saveTask()"}">Save Task</button>
      </div>
    </div>`;
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  if (editId) {
    const task = tasks.find(t => t.id === editId);
    document.getElementById("taskTitle").value = task.title;
    document.getElementById("assignedUser").value = task.assigned;
  }
}

function saveTask(id = null) {
  const title = document.getElementById("taskTitle").value.trim();
  const assigned = document.getElementById("assignedUser").value;
  if (!title || !assigned) {
    showNotification("Please fill all fields.", "error");
    return;
  }

  if (id) {
    const idx = tasks.findIndex(t => t.id === id);
    tasks[idx].title = title;
    tasks[idx].assigned = assigned;
  } else {
    tasks.push({
      id: Date.now(),
      title,
      assigned,
      status: "Pending"
    });
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
  closeModal('taskModal');
  showNotification(id ? "Task updated successfully!" : "Task added successfully!", "success");
  showTasks();
}

function editTask(id) {
  openTaskModal(id);
}

function deleteTask(id) {
  if (confirm("Delete this task?")) {
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    showNotification("Task deleted successfully!", "success");
    showTasks();
  }
}

/* -------------------
   MODAL UTILITIES
------------------- */
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.remove();
}

function closeModalOnBackdrop(event, modalId) {
  if (event.target.id === modalId) {
    closeModal(modalId);
  }
}

/* -------------------
   NOTIFICATION SYSTEM
------------------- */
function showNotification(message, type = "info") {
  // Remove existing notification if any
  const existing = document.querySelector(".notification");
  if (existing) existing.remove();

  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.textContent = message;
  
  const styles = {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "1rem 1.5rem",
    borderRadius: "10px",
    color: "white",
    fontWeight: "500",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    zIndex: "10000",
    animation: "slideIn 0.3s ease",
    minWidth: "250px",
    textAlign: "center"
  };

  Object.assign(notification.style, styles);

  if (type === "success") {
    notification.style.background = "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)";
  } else if (type === "error") {
    notification.style.background = "linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)";
  } else {
    notification.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  }

  // Add animation styles to document if not exists
  if (!document.getElementById("notificationStyles")) {
    const styleSheet = document.createElement("style");
    styleSheet.id = "notificationStyles";
    styleSheet.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(100%);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(styleSheet);
  }

  document.body.appendChild(notification);

  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}