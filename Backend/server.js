require('dotenv').config()

let port = process.env.PORT ||4000

let connectDB= require('./src/config/database')

connectDB();

let app =  require('./src/app');

app.listen(3000,()=>{
    console.log(`Server is running on port ${port}`);
    
})