const API_URL = "https://localhost:7031/api/Worker"; // đổi theo port API của bạn

// Load tất cả worker khi mở trang
async function loadWorkers() {
    const res = await fetch(API_URL);
    const workers = await res.json();
    const tbody = document.getElementById("workerTableBody");
    tbody.innerHTML = ""; // xóa trước khi thêm
    workers.forEach(worker => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${worker.workerId}</td>
            <td>${worker.name}</td>
            <td>${worker.age}</td>
            <td>$${worker.salary}</td>
            <td>
                <button onclick="editWorker(${worker.workerId})">Edit</button>
                <button onclick="deleteWorker(${worker.workerId})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Thêm worker mới
document.getElementById("addWorker").addEventListener("click", async () => {
    const name = document.getElementById("name").value;
    const age = parseInt(document.getElementById("age").value);
    const salary = parseFloat(document.getElementById("salary").value);

    const worker = { name, age, salary };

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(worker)
    });

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("salary").value = "";

    loadWorkers();
});

// Xóa worker
async function deleteWorker(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadWorkers();
}

// Edit worker (nhập lại thông tin)
async function editWorker(id) {
    const name = prompt("Enter new name:");
    const age = prompt("Enter new age:");
    const salary = prompt("Enter new salary:");

    if(name && age && salary){
        const worker = { workerId: id, name, age: parseInt(age), salary: parseFloat(salary) };

        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(worker)
        });

        loadWorkers();
    }
}

// Load dữ liệu khi mở trang
loadWorkers();