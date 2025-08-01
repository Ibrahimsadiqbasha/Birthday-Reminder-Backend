const express=require('express');
const mongoose=require('mongoose');
const app=express();
const port=3000;
const cors=require('cors');
app.use(cors());
app.use(express.json());

const MONGO_URL="mongodb://localhost:27017";


const connectDB=async()=>{
    try{
        await mongoose.connect(MONGO_URL);
        console.log("Connected to MongoDB");
    }
    catch(err){
        console.log("Error connecting to MongoDB",err);
        process.exit(1);
    }
}
const birthdaySchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    dob:{
        type:String,
        required:true
    }
})
const Birthday=mongoose.model('Birthday',birthdaySchema);
app.post('/birthdays',async(req,res)=>{
    try{
        const {name,dob}=req.body;
        const birth=new Birthday({name,dob});
        await birth.save();
        res.status(201).json(birth);
    }
    catch(error){
        console.log("Error saving data",error);
        res.status(500).json({error:'Internal server error'});
    }
})

app.get('/birthdays',async(req,res)=>{
    try{
        const birth=await Birthday.find();
        res.json(birth)
    }
    catch(error){
        console.log('error fetching data:',error);
        res.status(500).json({error:'internal server error'});
    }
})

app.delete('/birthdays/:id',async(req,res)=>{
    try{
        const deleteBirthday=await Birthday.findByIdAndDelete(req.params.id);
        if(!deleteBirthday){
            return res.status(404).json({error:"Birthday not found"});
        }
        res.json({message:"Birthday Deleted Successfully"});
    }
    catch(error){
        console.log("error deleting data:",error);
        res.status(500).json({error:'Failed to delete data'});
    }
})
app.put('/birthdays/:id',async(req,res)=>{
    try{
        const updateBirthday=await Birthday.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(!updateBirthday){
            return res.status(404).json({error:"Birthday not found"});
        }
        res.json({message:"Birthday Updated Successfully"});
    }
    catch(error){
        console.log("error updating data:",error);
        res.status(500).json({error:'Failed to update data'});
    }
})

connectDB().then(()=>{
app.listen(port,()=>{
    console.log(`Server is running at http://localhost:${port}`);
})
})