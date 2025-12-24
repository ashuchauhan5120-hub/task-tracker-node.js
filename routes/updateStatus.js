const express = require("express");
const router = express.Router();
const {getTasks, saveTasks} = require("../data/tasks")

router.put("/:id", (req, res) => {
    const taskId = Number(req.body.id);
    const newStatus = req.body.status;
    const tasks = getTasks()
    const index = tasks.findIndex(task => task.id === taskId)

    if (index === -1) {
        return res.status(404).json({ message: "Task not found!" })
    }

    tasks[index].status = newStatus;

    saveTasks(tasks)
    res.json(tasks[index])

})


module.exports = router