import mongoose from "mongoose";
const connectDB = async () => {
    console.log("MONGO_URI:", process.env.MONGO_URI);
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connection success");
    } catch (error) {
        console.log("error occured", error);
         console.error(error);
         console.error(error.stack);
        
    }
}
export default connectDB;    