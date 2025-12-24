const express = require('express')
const app = express()
const port = 3000
const addTasks = require("./routes/addTask")
const removeTask = require("./routes/removeTask")
const updateTask = require("./routes/updateTask")
const updateStatus = require("./routes/updateStatus")

app.set("view engine", "ejs")
app.use(express.static('public'))
app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.use("/", addTasks)
app.use("/tasks", removeTask)
app.use("/update-task", updateTask)
app.use("/update-status", updateStatus)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
