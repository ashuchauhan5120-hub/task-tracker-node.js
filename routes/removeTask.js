const express = require("express");
const router = express.Router();
const {getTasks, saveTasks} = require("../data/tasks")

router.delete("/:id", (req, res) => {
    const taskId = Number(req.params.id);
    const tasks = getTasks()
    const index = tasks.findIndex(task => task.id === taskId);

    if (index === -1){
        return res.status(404).send("Task not found!")
    }

    tasks.splice(index, 1)
    saveTasks(tasks)
    res.json({message: "Task deleted successfully"})
})


module.exports = router