import { RequestHandler } from "express";
import { createHmac, randomUUID } from "node:crypto";

const UPLOAD_TOKEN_TTL_SECONDS = 30 * 60;

export const handleImageKitAuth: RequestHandler = (_req, res) => {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    console.error("IMAGEKIT_PRIVATE_KEY is not configured.");
    return res.status(500).json({ error: "خدمة رفع الملفات غير مهيأة." });
  }

  const token = randomUUID();
  const expire = Math.floor(Date.now() / 1000) + UPLOAD_TOKEN_TTL_SECONDS;
  const signature = createHmac("sha1", privateKey).update(token + expire).digest("hex");

  res.set("Cache-Control", "no-store");
  return res.json({ token, expire, signature });
};
