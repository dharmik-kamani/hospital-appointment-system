import User from "../model/User.js";
import Doctor from "../model/Doctor.js";
import Appointment from "../model/Appointment.js";

// ================= GET HOSPITALS FOR BOOKING =================
export const getHospitals = async (req, res) => {
  try {
    const hospitals = await User.find({ role: "hospital" }).select("name address contactNo email");
    res.status(200).json({ success: true, hospitals });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= GET DOCTORS OF SELECTED HOSPITAL =================
export const getDoctorsByHospital = async (req, res) => {
  try {
    const { hospitalId } = req.params;
    const doctors = await Doctor.find({ hospital: hospitalId }).select("name specialization contactNo");
    res.status(200).json({ success: true, doctors });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= BOOK APPOINTMENT =================
export const bookAppointment = async (req, res) => {
  try {
    const {
      patientName,
      age,
      gender,
      healthIssue,
      phone,
      hospitalId,
      doctorId,
      date,
      time,
    } = req.body;
    const patientId = req.user.id;

    if (!patientName || !age || !gender || !healthIssue || !phone || !hospitalId || !doctorId || !date || !time) {
      return res.status(400).json({ success: false, message: "All booking fields are required" });
    }

    // Verify hospital and doctor exist
    const hospital = await User.findOne({ _id: hospitalId, role: "hospital" });
    if (!hospital) {
      return res.status(404).json({ success: false, message: "Hospital not found" });
    }

    const doctor = await Doctor.findOne({ _id: doctorId, hospital: hospitalId });
    if (!doctor) {
      return res.status(404).json({ success: false, message: "Doctor not found at this hospital" });
    }

    const newAppointment = await Appointment.create({
      patient: patientId,
      patientName,
      age,
      gender,
      healthIssue,
      phone,
      hospital: hospitalId,
      doctor: doctorId,
      date,
      time,
      status: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment: newAppointment,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= GET APPOINTMENT HISTORY =================
export const getAppointmentHistory = async (req, res) => {
  try {
    const patientId = req.user.id;
    const appointments = await Appointment.find({ patient: patientId })
      .populate("hospital", "name address contactNo")
      .populate("doctor", "name specialization")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
