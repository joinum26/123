const express = require('express')
const mongoose = require('mongoose')
const app = express();

app.use(express.static('Public'));
app.use(express.urlencoded({extended : true}));
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/studentDb');

mongoose.connection.on('connected', ()=>
{
    console.log("mongodb connected");
})

const studentschema = mongoose.Schema({
    sid : Number,
    name: String,
    city :String
});

const studentmodel  = mongoose.model('studentmodel' , studentschema , 'student');

//home 
app.get('/' ,(req ,res)=>
{
    res.sendFile(__dirname +'/Public/View.html');
});

// get

app.get('/api/studentdata' , (req, res)=>
{
    studentmodel.find()
    .then(data => res.send(data))
    .catch(err => res.send(err))
});

app.post('/api/adddata' , (req, res) =>
{
    studentmodel.create(req.body)
    .then(() => 
        res.json({message : "student added successfully"}))
    .catch(err =>
         res.json({message : err.message}));
});


app.delete('/api/deletedata/:id' , (req, res)=>
{
    studentmodel.deleteOne({sid : req.params.id})
    .then(() =>
    res.json({message:"student delete succesfully"}))
    .catch(err => 
        res.json({message: err.message}))
});


app.put('/api/updatedata/:id' ,(req , res) =>
{
    studentmodel.updateOne({sid : req.params.id})
    .then(()=>
    res.json({message:"student update succesfully"})
    .catch(err =>
        res.json({message: err.message})
    )
)
})


app.listen(3000 , ()=>
{
    console.log("server running");
})



