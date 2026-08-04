const mongoose = require('mongoose');
const connectDB = async() => {
try {
    const conn = await mongoose.connect(process.env.MONGO_URI)
    if(conn) {
        console.log(conn.connection.host);
    } else {
        console.log("Error in Database connection..");
    }
} catch (error) {
    console.log("Error, ",error);
}
}

module.exports = connectDB;