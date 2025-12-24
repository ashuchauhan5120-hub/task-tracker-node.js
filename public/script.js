console.log("Hello world...")

async function removeTask(id) {
    const res = await fetch(`/tasks/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
    });

    const data = await res.json();
    window.location.reload()
    console.log(data)
}

async function updateTask(e, btn) {
    e.preventDefault();
    const id = btn.dataset.id;
    const oldTask = btn.dataset.task;
    const oldDesc = btn.dataset.desc;

    const newTask = prompt("Update task: ", oldTask)
    const newDesc = prompt("Update desc: ", oldDesc)

    const res = await fetch(`/update-task/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: newTask, desc: newDesc, id }),
    });

    const data = await res.json();
    window.location.reload()
    console.log(data)
}

async function changeStatus(e, btn) {
    const id = btn.dataset.id;
    const status = btn.dataset.status;

    let newStatus;
    if (status === "todo") newStatus = "In progress"
    else if (status === "In progress") newStatus = "Done"
    console.log(newStatus)

    const res = await fetch(`/update-status/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ id , status: newStatus }),
    });

    const data = await res.json();
    window.location.reload()
    console.log(data)
}