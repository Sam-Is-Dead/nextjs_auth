import mongoose from "mongoose";

export async function connect() {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    const connection = mongoose.connection;

    connection.on("connected", () => {
      console.log("MongoDB connected successfully");
    });
    connection.on("error", (error) => {
      console.log("MongoDB NOT connected successfully" + error);
      process.exit();
    });
  } catch (error) {
    console.log("Something went wrong" + error);
  }
}
