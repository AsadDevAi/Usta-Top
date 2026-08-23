import mongoose from "mongoose";

const masterProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  serviceType: { type: String, required: true },
  rawDescription: { type: String, required: true },
  aiDescription: { type: String, required: true },
  tags: { type: [String], default: [] },
  videoUrl: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("MasterProfile", masterProfileSchema);
