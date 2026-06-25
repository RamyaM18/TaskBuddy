const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const {protect} =require('../middleware/auth');

router.get('/',protect,async(req,res)=>{
    try{
        const tasks = await Task.find({user:req.user._id});
        res.json(tasks);
    }catch(error){
        res.status(500).json({ message: 'Server error' });
    }
})


router.post('/',protect,async(req,res)=>{
    const{title,description,status}=req.body;
    try{

        if(!title){
            return res.status(400).json({ message: 'Title is reauired' });

        }
       
        const task=await Task.create({
            title,description,status,user:req.user._id,
        })
        res.status(201).json(task);
    }catch(error){
        res.status(500).json({ message: 'Server error' });
    }
})


router.put('/:id',protect,async(req,res)=>{
    try{
        const task = await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({message:'Task is not found'});
        }
      
        if(task.user.toString()!==req.user._id.toString()){
            return res.status(401).json({message:'Not authorized to update this task'});

        }

        const updatedTask=await Task.findByIdAndUpdate(
            req.params.id,
            req.body,{new:true}
        )

        res.json(updatedTask);
    }catch(error){
        res.status(500).json({ message: 'Server error' });
    }
})



router.delete('/:id',protect,async(req,res)=>{
    try{
        const task = await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({message:'Task is not found'});
        }
      
        if(task.user.toString()!==req.user._id.toString()){
            return res.status(401).json({message:'Not authorized to update this task'});

        }

       await Task.findByIdAndDelete(req.params.id);
       
        res.json({message:'Task deleted succesfully'});
    }catch(error){
        res.status(500).json({ message: 'Server error' });
    }
})

module .exports=router;