const API = "/api/applications";
const list = document.getElementById("applicationList");
const dialog = document.getElementById("applicationDialog");
const form = document.getElementById("applicationForm");
const $ = (id) => document.getElementById(id);
let applications = [];

$("today").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
});

function safe(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

async function loadApplications() {
  try {
    const search = encodeURIComponent($("searchInput").value.trim());
    const status = encodeURIComponent($("statusFilter").value);
    applications = await request(`${API}?search=${search}&status=${status}`);
    render();
    updateStats();
  } catch (error) {
    alert(error.message);
  }
}

function render() {
  $("emptyState").style.display = applications.length ? "none" : "block";
  list.innerHTML = applications.map((app) => `
    <tr>
      <td><strong>${safe(app.company)}</strong><small>${safe(app.role)}</small></td>
      <td>${new Date(app.appliedDate).toLocaleDateString("en-IN", {day:"numeric",month:"short",year:"numeric"})}</td>
      <td><span class="status-pill ${safe(app.status)}">${safe(app.status)}</span></td>
      <td class="actions">
        <button class="action-btn" data-edit="${app._id}">Edit</button>
        <button class="action-btn" data-delete="${app._id}">Delete</button>
      </td>
    </tr>
  `).join("");
}

function updateStats() {
  // Stats are calculated from all records, not only the filtered table.
  request(API).then((all) => {
    $("totalCount").textContent = all.length;
    $("interviewCount").textContent = all.filter(a => a.status === "Interview").length;
    $("offerCount").textContent = all.filter(a => a.status === "Offer").length;
    $("rejectedCount").textContent = all.filter(a => a.status === "Rejected").length;
  }).catch(() => {});
}

function openNewForm() {
  form.reset();
  $("applicationId").value = "";
  $("dialogTitle").textContent = "Add application";
  $("appliedDate").value = new Date().toISOString().slice(0, 10);
  $("formError").textContent = "";
  dialog.showModal();
}

function openEditForm(id) {
  const app = applications.find(item => item._id === id);
  if (!app) return;
  $("applicationId").value = app._id;
  $("company").value = app.company;
  $("role").value = app.role;
  $("status").value = app.status;
  $("appliedDate").value = new Date(app.appliedDate).toISOString().slice(0, 10);
  $("link").value = app.link || "";
  $("notes").value = app.notes || "";
  $("dialogTitle").textContent = "Edit application";
  $("formError").textContent = "";
  dialog.showModal();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = $("applicationId").value;
  const payload = {
    company: $("company").value.trim(),
    role: $("role").value.trim(),
    status: $("status").value,
    appliedDate: $("appliedDate").value,
    link: $("link").value.trim(),
    notes: $("notes").value.trim()
  };

  try {
    await request(id ? `${API}/${id}` : API, {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(payload)
    });
    dialog.close();
    await loadApplications();
  } catch (error) {
    $("formError").textContent = error.message;
  }
});

list.addEventListener("click", async (event) => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;
  if (editId) openEditForm(editId);
  if (deleteId && confirm("Delete this application?")) {
    try {
      await request(`${API}/${deleteId}`, { method: "DELETE" });
      await loadApplications();
    } catch (error) {
      alert(error.message);
    }
  }
});

$("addBtn").addEventListener("click", openNewForm);
$("emptyAddBtn").addEventListener("click", openNewForm);
$("closeBtn").addEventListener("click", () => dialog.close());
$("cancelBtn").addEventListener("click", () => dialog.close());
$("searchInput").addEventListener("input", loadApplications);
$("statusFilter").addEventListener("change", loadApplications);

loadApplications();
