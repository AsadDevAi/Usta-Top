import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { attachClerk, requireClerkAuth, loadUser } from "./middleware/clerkAuth.js";
import mastersRouter from "./routes/masters.js";

const app = express();

const allowedOrigins = [/^http:\/\/localhost:\d+$/, /\.vercel\.app$/];
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.some((re) => re.test(origin))) callback(null, true);
      else callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(attachClerk);

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/masters", requireClerkAuth, loadUser, mastersRouter);

await connectDB();

const PORT = process.env.PORT || 5004;
try {
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
} catch (err) {
  console.error("Server failed to start:", err);
}
