import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { getDb } from "./db.js";
import { authMiddleware } from "./auth.js";

const app = express();
app.use(cors());
app.use(express.json());

// 🟢 Middleware يطبع كل طلب يوصلك
app.use((req, res, next) => {
  console.log(`📩 Request: ${req.method} ${req.url}`);
  console.log("Body:", req.body);
  next();
});

const PORT = process.env.PORT || 5000;

// ✅ تسجيل مستخدم جديد
app.post("/register", async (req, res) => {
  console.log("➡️ /register endpoint hit");
  const { username, password, role } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ success: false, message: "بيانات ناقصة" });
  }
  try {
    const db = await getDb();
    const hashed = await bcrypt.hash(password, 10);
    await db.run(
      "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
      [username, hashed, role || "user"]
    );
    return res.json({ success: true, message: "تم إنشاء الحساب بنجاح" });
  } catch (e) {
    console.error("❌ Register error:", e);
    if (String(e).includes("UNIQUE")) {
      return res
        .status(400)
        .json({ success: false, message: "اسم المستخدم موجود بالفعل" });
    }
    return res.status(500).json({ success: false, message: "خطأ في السيرفر" });
  }
});

// ✅ تسجيل الدخول
app.post("/login", async (req, res) => {
  console.log("➡️ /login endpoint hit");
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ success: false, message: "بيانات ناقصة" });
  }

  try {
    const db = await getDb();
    const user = await db.get(
      "SELECT id, username, password, role FROM users WHERE username = ?",
      [username]
    );

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "المستخدم غير موجود" });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res
        .status(400)
        .json({ success: false, message: "كلمة المرور غير صحيحة" });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET غير معرف في ملف .env");
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("❌ Login error:", err);
    return res.status(500).json({ success: false, message: "خطأ في السيرفر" });
  }
});
// ✅ جلب كل المستخدمين
app.get("/users", async (req, res) => {
  const db = await getDb();
  const users = await db.all("SELECT id, username, role FROM users");
  return res.json({ success: true, users });
});

// ✅ تعديل مستخدم
app.put("/users/:id", async (req, res) => {
  const { username, role, password } = req.body;
  const { id } = req.params;
  const db = await getDb();

  let query, params;
  if (password) {
    const hashed = await bcrypt.hash(password, 10);
    query = "UPDATE users SET username=?, role=?, password=? WHERE id=?";
    params = [username, role, hashed, id];
  } else {
    query = "UPDATE users SET username=?, role=? WHERE id=?";
    params = [username, role, id];
  }

  await db.run(query, params);
  return res.json({ success: true, message: "تم تحديث المستخدم" });
});

// ✅ حذف مستخدم
app.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  const db = await getDb();
  await db.run("DELETE FROM users WHERE id=?", [id]);
  return res.json({ success: true, message: "تم الحذف بنجاح" });
});


app.listen(PORT, () => {
  console.log(`✅ API running on http://localhost:${PORT}`);
});
