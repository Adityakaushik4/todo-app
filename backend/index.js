const express = require("express")
const {addtodo,markasdone} = require("./types")
const { TodosModel } = require("./db");
const cors = require("cors")
const { id } = require("zod/v4/locales")
const app = express()


app.use(express.json())
app.use(cors())

app.post("/todo",async function(req,res){
   const tododetails = req.body
   const response1 =  addtodo.safeParse(tododetails)
   if(!response1.success){
     res.status(411).json({
        msg: " You sent wrong inputs "
     })
     return
   }
   await TodosModel.create({title:tododetails.title,
         description:tododetails.description,
         completed:false
   })

   res.json({
     msg:"todo created"
   })
})

app.get("/todos",async function(req,res){
    const todos = await TodosModel.find({})

    res.send({
        todos
    })
})

app.put("/completed",async function(req,res){
    const idno = req.body
    const response2 = markasdone.safeParse(idno)
    if(!response2.success){
        res.status(411).json({
            msg:" todo not found "
        })
        return
    }
    await TodosModel.deleteOne({_id: req.body.id})

    res.json({
        msg:"todo marked as done"
    })
})

app.listen(3000)