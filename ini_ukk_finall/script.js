// Initialize sample users only once
if (!localStorage.getItem("users")) {
  const defaultUsers = [
    { id: 1, email: "manager@todo.com", password: "12345", role_id: 1 },
    { id: 2, email: "employee@todo.com", password: "12345", role_id: 2 }
  ];
  localStorage.setItem("users", JSON.stringify(defaultUsers));
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const errorMsg = document.getElementById("errorMsg");

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (currentUser) redirectByRole(currentUser.role_id);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    
    // Debug: Log users data
    console.log("All users in localStorage:", users);
    console.log("Trying to login with:", { email, password });
    
    const user = users.find(u => u.email === email && u.password === password);
    
    console.log("Found user:", user);

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      redirectByRole(user.role_id);
    } else {
      errorMsg.textContent = "Email atau password salah atau belum terdaftar.";
      
      // Debug: Show which users exist
      console.log("Available emails:", users.map(u => u.email));
    }
  });
});

function redirectByRole(role_id) {
  if (role_id === 1) window.location.href = "manager.html";
  else if (role_id === 2) window.location.href = "employee.html";
}