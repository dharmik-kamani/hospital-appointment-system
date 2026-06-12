import User from "../model/User.js";
import Doctor from "../model/Doctor.js";
import bcrypt from "bcryptjs";
import { sendHospitalCredentials } from "../utils/email.js";

// ================= ADD HOSPITAL =================
export const addHospital = async (req, res) => {
  try {
    const { name, email, password, contactNo, address } = req.body;

    if (!name || !email || !password || !contactNo || !address) {
      return res.status(400).json({ success: false, message: "All hospital fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email is already registered" });
    }

    // Hash password for login
    const hashedPassword = await bcrypt.hash(password, 10);

    const newHospital = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "hospital",
      contactNo,
      address,
    });

    // Send credentials email in the background
    sendHospitalCredentials(email, name, password);

    res.status(201).json({
      success: true,
      message: "Hospital registered successfully and login credentials sent to their email.",
      hospital: {
        _id: newHospital._id,
        name: newHospital.name,
        email: newHospital.email,
        contactNo: newHospital.contactNo,
        address: newHospital.address,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= GET HOSPITALS =================
export const getHospitals = async (req, res) => {
  try {
    const hospitals = await User.find({ role: "hospital" }).select("-password").sort({ createdAt: -1 });
    res.status(200).json({ success: true, hospitals });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= GET USERS =================
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password").sort({ createdAt: -1 });
    res.status(200).json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= GET DOCTORS (HOSPITAL WISE) =================
export const getDoctors = async (req, res) => {
  try {
    // Populate hospital details (name, email)
    const doctors = await Doctor.find().populate("hospital", "name email").sort({ createdAt: -1 });
    res.status(200).json({ success: true, doctors });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
