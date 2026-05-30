import mongoose from "mongoose";


export const db_conn = async()=>{
    try {
        const db = process.env.MONGO_URL;
        const conn =await mongoose.connect(db);
        console.log(`${conn.connection.name} Database connected Successfull`)
    } catch (error) {
        console.log('Databse Not connected :' ,error.message)
    }
}