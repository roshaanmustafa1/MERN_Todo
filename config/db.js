const mongoose = require("mongoose");
const colors = require("colors");

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`Database Connected: ${mongoose.connection.host}`.green.bold);
    } catch (error) {
        console.error(`Error: ${error.message}`.red.bold);

    }
}

module.exports = connectDB;