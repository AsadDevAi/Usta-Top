import { clerkMiddleware, clerkClient, getAuth } from "@clerk/express";
import User from "../models/User.js";

export const attachClerk = clerkMiddleware();

export function requireClerkAuth(req, res, next) {
  const { userId } = getAuth(req);
  if (!userId) {
    return res.status(401).json({ error: "Autentifikatsiya talab qilinadi" });
  }
  next();
}

export async function loadUser(req, res, next) {
  try {
    const { userId } = getAuth(req);
    let user = await User.findOne({ clerkId: userId });

    if (!user) {
      const clerkUser = await clerkClient.users.getUser(userId);
      const role = clerkUser.unsafeMetadata?.role;
      if (role !== "master" && role !== "client") {
        return res.status(400).json({ error: "Rol tanlanmagan" });
      }
      user = await User.create({
        clerkId: userId,
        name: `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() || "Foydalanuvchi",
        email: clerkUser.emailAddresses?.[0]?.emailAddress || "",
        role,
        phone: clerkUser.phoneNumbers?.[0]?.phoneNumber || "",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("loadUser error:", err);
    res.status(500).json({ error: "Foydalanuvchini yuklab bo'lmadi" });
  }
}

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: "Ruxsat yo'q" });
    }
    next();
  };
}
