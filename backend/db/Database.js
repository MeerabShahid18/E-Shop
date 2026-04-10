const mongoose=require("mongoose");

const connectDatabase=()=>{
    mongoose.connect(process.env.MONGO)
    .then((data)=>{
        console.log(`mongod connected with server : ${data.connection.host}`)
    })
}

module.exports=connectDatabase;