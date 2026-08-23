import mongoose from "mongoose";

const orderRequestSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  master: { type: mongoose.Schema.Types.ObjectId, ref: "MasterProfile", required: true },
  message: { type: String, required: true },
  phone: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("OrderRequest", orderRequestSchema);
