import express from "express"
import mongoose from "mongoose"
import cors from "cors"
const app=express();
const PORT=3000;
app.use(cors());
app.use(express.json());
mongoose
  .connect("mongodb://127.0.0.1:27017/vloguri_it")
  .then(() => console.log("da ma daa"))
  .catch((e) => console.error(e));
  const userSchema=new mongoose.Schema(
    {
        name:String,
        parola:String,
    }
  )
    const userModel=new mongoose.model('user',userSchema);
  app.post("/user-post",(req,res) =>{
     userModel.create({
          name:req.body.name,
          parola:req.body.parola
        });
    res.status(200).send() 
  })

app.listen(PORT,()=>{
 console.log("Ruleaza Wallahi");
})