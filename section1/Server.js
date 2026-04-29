const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.urlencoded({extended : true}))
app.use(express.static('Studapp'));
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/Studentdbdata');

mongoose.connection.on('connected' , ()=>
{
    console.log("mongodb connected");
});

const studentschema = mongoose.Schema({
    sid :{type:Number , required:true , unique:true},
    name: {type:String , required:true},
    email: {type:String, required:true},
    gender:{type:String , required:true},
    course:{type:String , required:true},
    hobbies:{type:[String],required:true },
    dob:{type:String, required:true},
    address:{type:String , required:true},
    fees:{type:Number , required:true}
});

const studentmodel = mongoose.model('studentmodel' , studentschema , 'student');

//home

app.get('/' , (req,res)=>
{
    res.sendFile(__dirname +'/Studapp/View.html');
});


// get 

app.get("/api/readdata" , (req,res)=>
{
    studentmodel.find()
    .then(data => res.send(data))
    .catch(err => res.send(err))
});

app.post("/api/adddata" , (req,res) =>
{
    studentmodel.create(req.body)
    .then(() =>
    res.json({message:"Student add suucessfully"}))
    .catch((err) =>
    res.json({message: err.message}))
})

app.put("/api/updatedata/:id" , (req,res)=>
{
    studentmodel.updateOne({sid : req.params.id},
        {$set: req.body})
        .then(() =>
        res.json({message :"update data successfully"}))
        .catch((err) =>
        res.json({message: err.message}))
})

app.patch("/api/patchdata/:id" , (req,res) =>
{
    studentmodel.updateOne({sid:req.params.id},
        {$set:req.body})
        .then(() =>
        res.json({message: "patch data successfuly"}))
        .catch((err) =>
        res.json({message:err.message}))
})

app.delete("/api/deletedata/:id" ,(req,res) =>
{
    studentmodel.deleteOne({sid:req.params.id})
    .then(()=>
    res.json({message:"delete data"}))
    .catch((err)=>
    res.json({message : err.message}))
})
app.listen('3000' ,() =>
{
    console.log("server is running");
})
