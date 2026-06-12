import express from "express";
import jwt from "jsonwebtoken";

// Controllers
import * as authController from "../controllers/authController.js";
import * as adminController from "../controllers/adminController.js";
import * as hospitalController from "../controllers/hospitalController.js";
import * as userController from "../controllers/userController.js";

const JWT_SECRET = "secretkey";
const router = express.Router();

// ================= MIDDLEWARES =================
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(403).json({ success: false, message: "Token required" });
  }

  const token = authHeader.replace("Bearer ", "");
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Contains id and role
    next();
  } catch (err) {
    console.error("🔒 JWT Verification Failed:", err.message);
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export const checkRole = (roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: "Access denied. Unauthorized role." });
    }
    next();
  };
};

// ================= AUTH ROUTES =================
router.post("/auth/signup", authController.signup);
router.post("/auth/login", authController.login);
router.get("/auth/profile", verifyToken, authController.getProfile);
router.put("/auth/profile", verifyToken, authController.updateProfile);
router.put("/auth/change-password", verifyToken, authController.changePassword);

// ================= ADMIN ROUTES =================
router.post("/admin/hospitals", verifyToken, checkRole(["admin"]), adminController.addHospital);
router.get("/admin/hospitals", verifyToken, checkRole(["admin"]), adminController.getHospitals);
router.get("/admin/users", verifyToken, checkRole(["admin"]), adminController.getUsers);
router.get("/admin/doctors", verifyToken, checkRole(["admin"]), adminController.getDoctors);

// ================= HOSPITAL ROUTES =================
router.post("/hospital/doctors", verifyToken, checkRole(["hospital"]), hospitalController.addDoctor);
router.get("/hospital/doctors", verifyToken, checkRole(["hospital"]), hospitalController.getDoctors);
router.delete("/hospital/doctors/:id", verifyToken, checkRole(["hospital"]), hospitalController.deleteDoctor);
router.get("/hospital/appointments", verifyToken, checkRole(["hospital"]), hospitalController.getAppointments);
router.put("/hospital/appointments/:id/approve", verifyToken, checkRole(["hospital"]), hospitalController.approveAppointment);
router.put("/hospital/appointments/:id/reject", verifyToken, checkRole(["hospital"]), hospitalController.rejectAppointment);

// ================= USER ROUTES =================
router.get("/user/hospitals", verifyToken, checkRole(["user"]), userController.getHospitals);
router.get("/user/hospitals/:hospitalId/doctors", verifyToken, checkRole(["user"]), userController.getDoctorsByHospital);
router.post("/user/appointments", verifyToken, checkRole(["user"]), userController.bookAppointment);
router.get("/user/appointments/history", verifyToken, checkRole(["user"]), userController.getAppointmentHistory);

export default router;
