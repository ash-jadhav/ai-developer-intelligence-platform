import mongoose from "mongoose";

const connectDB = async (): Promise<boolean> => {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/ai-dev-intelligence";

  try {
    const conn = await mongoose.connect(uri);
    console.log(`[MongoDB] Connected: ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`);
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[MongoDB] Connection failed: ${message}`);
    return false;
  }
};

mongoose.connection.on("disconnected", () => {
  console.warn("[MongoDB] Disconnected.");
});

mongoose.connection.on("reconnected", () => {
  console.log("[MongoDB] Reconnected.");
});

export default connectDB;
