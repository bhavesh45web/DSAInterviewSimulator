import dotenv from 'dotenv';
dotenv.config();
import mongoose, { Document, Schema, Model } from 'mongoose';
const url = process.env.MONGO_URL;
async function connectdatabase() {
    try {
        await mongoose.connect(url);
        console.log("MONGO_URL:", process.env.MONGO_URL);
        console.log("Database is connected");
    }
    catch (err) {
        console.log("Error in connecting to database");
    }
}
connectdatabase();
const UserSchema = new Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const Authmodel = mongoose.model("users", UserSchema);
export { Authmodel };
//# sourceMappingURL=db.js.map