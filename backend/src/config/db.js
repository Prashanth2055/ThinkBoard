import mongoose from 'mongoose'

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
    
        console.log("MongoDb connected successfully")
    } catch (error) {
        console.error("Error connecting to MongoDb" , error )
        process.exit(1)
    }
}