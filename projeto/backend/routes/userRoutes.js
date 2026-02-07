import express from 'express'
import user from './models/User.js'
import bcrypt from 'bcryptjs'

const router=express.Router()

//Create
router.post('/', async (req, res)=>{
    const hash= await user.create({email: req.body.email, password:req.params.id,reqbody})
} )

//Read
router.get('/:id', async (req,res)=>{
    res.json(await user.find())
})

//update
router.put('/', async (req, res)=>{
    res.json(await user.findByIdAndUpdate(req.params.id,reqbody))
})

//delete
router.delete('/:id', async (req,res)=>{
    await user.findByIdAndDelete(req.params.id,req.sendStatus[204])
})

