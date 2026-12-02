import mongoose from "mongoose";
export const ConnectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MONGODB CONNECTED SUCCESS");
  } catch (error) {
    console.log("Failed", error);
    process.exit(1);
  }
};
