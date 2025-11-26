import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { nanoid } from "nanoid";
import { fileURLToPath } from "url";

const uploadRouter = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, "../uploads");

fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${nanoid(6)}${ext}`);
  },
});

const upload = multer({ storage });

uploadRouter.post("/upload", upload.array("images", 5), (req, res) => {
  const files = (req.files || []).map((file) => ({
    filename: file.filename,
    originalName: file.originalname,
    url: `${req.protocol}://${req.get("host")}/uploads/${file.filename}`,
  }));

  return res.json({ files });
});

export { uploadRouter };

