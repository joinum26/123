const mongoose = require('mongoose');
const express = require('express');
const app = express();

app.use(express.static('Public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://127.0.0.1:27017/task');

const con = mongoose.connection;

con.on('connected', () => {
    console.log("MongoDB Connected");
});


const taskschema = mongoose.Schema({
    taskId: {
        type: Number,
        required: true,
        min: 1,
        max: 20
    },
    taskName: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ["Started", "In Progress", "Completed"]
    }
});

const taskmodel = mongoose.model('taskmodel', taskschema, 'mytask');


app.get('/', (req, res) => {
    res.sendFile(__dirname + '/Public/View.html');
});


app.get('/api/taskdata', (req, res) => {
    taskmodel.find()
        .then(data => res.send(data))
        .catch(err => res.send(err));
});

app.post('/api/addtask', (req, res) => {
    taskmodel.create(req.body)
        .then(() =>
             res.json({ message: "Task Added Successfully" }))
        .catch(err => 
            res.json({ message: err.message }));
});


app.delete('/api/deletetask/:id', (req, res) => {
    taskmodel.deleteOne({ taskId: req.params.id })
        .then(() => 
            res.json({ message: "Task Deleted" }))
        .catch(err => 
            res.json({ message: err.message }));
});


app.put('/api/updatetask/:id', async (req, res) => {
    const id = req.params.id;
    const newStatus = req.body.status;

    try {
        const task = await taskmodel.findOne({ taskId: id });

        if (!task) {
            return res.json({ message: "Task not found" });
        }

        const flow = {
            "Started": "In Progress",
            "In Progress": "Completed",
            "Completed": "Completed"
        };

        if (flow[task.status] !== newStatus) {
            return res.json({ message: "Invalid Status Flow!" });
        }

        task.status = newStatus;
        await task.save();

        res.json({ message: "Status Updated" });

    } catch (err) {
        res.json({ message: err.message });
    }
});

app.listen(3000, () => {
    console.log("Server Running on port 3000");
});