const express = require('express')
const db = require('./utils/db-connection')
const router = require('./routes/userRouter');

let cors = require('cors');
const app = express();
app.use(cors())       //it prevents the default browser error while connecting browser with localhost
app.use(express.json())
app.use('/users',router)

db.sync()
     .then(()=>{
        app.listen(3000,()=>{
            console.log("server is running")
        })
     })
     .catch((error)=>{
        console.log(error)
     })