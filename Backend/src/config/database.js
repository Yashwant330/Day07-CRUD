const mongoose = require('mongoose')

let connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)

        console.log('mongoDB connected')

    } catch (error) {
        console.log('error in db', error)
    }
}

module.exports = connectDB