const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.urlencoded({extended: true}));
app.use(express.static('Public'));
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/employeepractice');

mongoose.connection.on('connected' , () =>
{
    console.log("mongodb conneted");
})

const empschema = mongoose.Schema({
    eid: Number,
    name : String,
    department : String,
    salary : Number,
    city : String,
    email : String
});

const empmodel =  mongoose.model('empmodel' , empschema , 'empdata');
//home

app.get ('/' , (req ,res) =>
{
    res.sendFile(__dirname + '/Public/View.html');
});


// get
app.get("/api/readdata" , (req,res) =>
{
        empmodel.find()
        .then(data => res.send(data))
        .catch(err => res.send(err))
});


app.post("/api/adddata" ,(req,res)=>
{
    empmodel.create(req.body)
    .then(() => 
    res.json({message : "employee added succsfully"}))
    .catch((err) =>
    res.json({message: err.message}))
    
});

app.put("/api/updatedata/:id" , (req,res) =>
{
    empmodel.updateOne({
        eid: req.params.id
    }, {$set : req.body})
    .then(()=>
    res.json({message: "Employee update successfully"}))
    .catch((err) =>
    res.json({message: err.message}))
});


app.delete("/api/deletedata/:id" , (req,res) =>
{
    empmodel.deleteOne({eid: req.params.id})
    .then(()=>
    res.json({message:"Employee delete succesfuly"}))
    .catch((err)=>
    res.json({message: err.message}))
})


app.patch("/api/patchdata/:id" , (req,res) =>
{
    empmodel.updateOne({eid: req.params.id},
        {$set:req.body}
    ).then(() => 
    res.json({message:"Employee patch data"}))
    .catch((err) =>
    {
        res.json({message:err.message})
    })
})

app.listen(3000 , () =>
{
    console.log("Server is running");
});