const express = require("express")
const router = express.Router()
const {getTasks, saveTasks} = require("../data/tasks")

router.get("/", (req, res) => {
    const tasks = getTasks()
    res.render("index", {tasks})
})

router.get("/new-task", (req, res) => {
    res.render("form")
})

router.post("/new-task", (req, res) => {
    const taskName = req.body.task;
    const taskDesc = req.body.desc;

    const tasks = getTasks();

    const newTask = {
        id: Date.now(),
        name: taskName,
        desc: taskDesc,
        status: "todo",
        date: new Date(),
        createdAt: Date.now()
    }

    tasks.push(newTask);
    console.log(tasks)
    saveTasks(tasks)
    res.redirect("/")

})

module.exports = router