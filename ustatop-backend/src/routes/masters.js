import { Router } from "express";
import multer from "multer";
import MasterProfile from "../models/MasterProfile.js";
import OrderRequest from "../models/OrderRequest.js";
import { uploadVideoBuffer } from "../config/cloudinary.js";
import { generateDescriptionAndTags } from "../services/gemini.js";
import { requireRole } from "../middleware/clerkAuth.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 50 * 1024 * 1024 } });

router.post("/", requireRole("master"), upload.single("video"), async (req, res) => {
  try {
    const { serviceType, rawDescription } = req.body;
    if (!serviceType || !rawDescription || !req.file) {
      return res.status(400).json({ error: "serviceType, rawDescription va video majburiy" });
    }

    const existing = await MasterProfile.findOne({ user: req.user._id });
    if (existing) {
      return res.status(400).json({ error: "Profil allaqachon mavjud" });
    }

    let ai;
    try {
      ai = await generateDescriptionAndTags(serviceType, rawDescription);
    } catch (err) {
      console.error("Gemini xatosi:", err);
      return res.status(502).json({ error: "AI tavsif generatsiyasida xatolik yuz berdi" });
    }

    let uploadResult;
    try {
      uploadResult = await uploadVideoBuffer(req.file.buffer);
    } catch (err) {
      console.error("Cloudinary video yuklash xatosi:", err);
      return res.status(502).json({ error: "Video yuklashda xatolik yuz berdi" });
    }

    const profile = await MasterProfile.create({
      user: req.user._id,
      serviceType,
      rawDescription,
      aiDescription: ai.aiDescription,
      tags: ai.tags,
      videoUrl: uploadResult.secure_url,
    });

    res.status(201).json(profile);
  } catch (err) {
    console.error("Profil yaratishda xato:", err);
    res.status(500).json({ error: "Profil yaratib bo'lmadi" });
  }
});

router.get("/", async (req, res) => {
  const profiles = await MasterProfile.find().populate("user", "name phone").sort({ createdAt: -1 });
  res.json(profiles);
});

router.get("/me/orders", requireRole("master"), async (req, res) => {
  const profile = await MasterProfile.findOne({ user: req.user._id });
  if (!profile) return res.json([]);
  const orders = await OrderRequest.find({ master: profile._id })
    .populate("client", "name phone")
    .sort({ createdAt: -1 });
  res.json(orders);
});

router.get("/:id", async (req, res) => {
  const profile = await MasterProfile.findById(req.params.id).populate("user", "name phone");
  if (!profile) return res.status(404).json({ error: "Profil topilmadi" });
  res.json(profile);
});

router.post("/:id/orders", requireRole("client"), async (req, res) => {
  try {
    const { message, phone } = req.body;
    if (!message || !phone) {
      return res.status(400).json({ error: "message va phone majburiy" });
    }
    const profile = await MasterProfile.findById(req.params.id);
    if (!profile) return res.status(404).json({ error: "Profil topilmadi" });

    const order = await OrderRequest.create({
      client: req.user._id,
      master: profile._id,
      message,
      phone,
    });
    res.status(201).json(order);
  } catch (err) {
    console.error("So'rov yuborishda xato:", err);
    res.status(500).json({ error: "So'rovni yuborib bo'lmadi" });
  }
});

export default router;
