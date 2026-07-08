const express = require('express')
const mongoose = require('mongoose')
const noteModel = require('./models/noteModel')
const cors =require('cors')
const path = require('path')

const app = express()
app.use(express.json())
app.use(cors())
app.use(express.static("./public"))


app.post('/api/notes',async(req,res)=>{
    const{title,description} = req.body
    const note = await noteModel.create({
        title ,description
    })

    res.status(201).json({
        notes: note
    })
})

app.get('/api/notes',async(req,res)=>{

    const  notes = await noteModel.find()

    res.status(200).json({
        notes :notes
    })
})


app.delete('/api/notes/:id',async(req,res)=>{
    const id = req.params.id

    await noteModel.findByIdAndDelete(id)

    res.status(204).json({
        message:"note deleted successfully"
    })
})

app.patch('/api/notes/:id',async(req,res)=>{
   
    const id = req.params.id
     const{description} = req.body
    

     const updatedNote =await noteModel.findByIdAndUpdate(id,{description})

    res.status(200).json({
        notes :updatedNote
        
    })
})

app.use('*name',(req,res)=>{
    res.sendFile(path.join(__dirname,"..","public/index.html"))
})



module.exports = app