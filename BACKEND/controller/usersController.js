const User = require('../models/users')
// const sequelize = require('../utils/db-connection')


const getUsers = async(req,res)=>{
    try{
console.log("CALLERD CSLLED CALLED")
        const getAllData = await User.findAll()
        if(getAllData.length === 0) {
            res.status(404).json({
                message:"No User"
            })
        }
        res.status(200).json(getAllData)
    }catch(error){
        res.status(500).json({error})
    }
}



const addUser = async(req,res)=>{
    try{
          console.log("REQ BODY 👉", req.body); // 🔥 VERY IMPORTANT
          const{name,email,phone} = req.body;
          await User.create({
            name:name,
            email:email,
            phone:phone
          })
          res.status(201).json({
            success:true,
            message:"Data added!!"
          })
    }catch(error){
           res.status(500).json({message:error.message})
    }
}


const updateUser = async(req,res)=>{
    try{
           const{id} = req.params;
           const{name,email,phone} = req.body;

           const user = await User.findByPk(id)
           if(!user){
                return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }
        if(name) user.name = name;
        if(email) user.email = email;
        if(phone) user.phone = phone;
        await user.save();

        res.status(200).json({
            success:true,
            message:"User updated successfully"
        })
    }catch(error){
        res.status(500).json({error})
    }
}


const deleteUser = async(req,res)=>{
    try{
         const {id} = req.params;
         await User.destroy({
            where:{
                id:id
            }
         })
         res.status(200).json({
            success:true,
            message:"user deleted"
         })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error
        })
    }
}


module.exports = {
    getUsers,addUser,updateUser,deleteUser
}