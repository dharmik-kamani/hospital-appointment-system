import Doctor from "../model/Doctor.js";
import Appointment from "../model/Appointment.js";
import { sendSMS } from "../utils/sms.js";

// ================= ADD DOCTOR =================
export const addDoctor = async (req, res) => {
  try {
    const { name, specialization, contactNo } = req.body;
    const hospitalId = req.user.id;

    if (!name || !specialization) {
      return res.status(400).json({ success: false, message: "Doctor name and specialization are required" });
    }

    const newDoctor = await Doctor.create({
      name,
      specialization,
      contactNo: contactNo || "",
      hospital: hospitalId,
    });

    res.status(201).json({
      success: true,
      message: "Doctor added successfully",
      doctor: newDoctor,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= GET HOSPITAL DOCTORS =================
export const getDoctors = async (req, res) => {
  try {
    const hospitalId = req.user.id;
    const doctors = await Doctor.find({ hospital: hospitalId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, doctors });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= DELETE DOCTOR =================
export const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const hospitalId = req.user.id;

    const doctor = await Doctor.findOneAndDelete({ _id: id, hospital: hospitalId });
    if (!doctor) {
      return res.status(404).json({ success: false, message: "Doctor not found or unauthorized" });
    }

    res.status(200).json({ success: true, message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= GET APPOINTMENTS =================
export const getAppointments = async (req, res) => {
  try {
    const hospitalId = req.user.id;
    let query = { hospital: hospitalId };

    if (req.query.date) {
      query.date = req.query.date; // Expecting YYYY-MM-DD
    }

    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, "i");
      
      // Find matching doctors first to search by doctor name
      const matchingDoctors = await Doctor.find({ name: searchRegex });
      const doctorIds = matchingDoctors.map((doc) => doc._id);

      query.$or = [
        { patientName: searchRegex },
        { phone: searchRegex },
        { healthIssue: searchRegex },
        { doctor: { $in: doctorIds } },
      ];
    }

    const appointments = await Appointment.find(query)
      .populate("patient", "name email contactNo")
      .populate("doctor", "name specialization")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= APPROVE APPOINTMENT =================
export const approveAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const hospitalId = req.user.id;

    const appointment = await Appointment.findOne({ _id: id, hospital: hospitalId })
      .populate("doctor", "name")
      .populate("hospital", "name");

    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found or unauthorized" });
    }

    if (appointment.status === "approved") {
      return res.status(400).json({ success: false, message: "Appointment is already approved" });
    }

    appointment.status = "approved";
    await appointment.save();

    // Trigger Mock SMS
    const msg = `Hello ${appointment.patientName}, your appointment at ${appointment.hospital.name} with ${appointment.doctor.name} on ${appointment.date} at ${appointment.time} has been APPROVED.`;
    await sendSMS(appointment.phone, msg);

    res.status(200).json({
      success: true,
      message: "Appointment approved successfully and SMS notification triggered.",
      appointment,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ================= REJECT APPOINTMENT =================
export const rejectAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const hospitalId = req.user.id;

    const appointment = await Appointment.findOne({ _id: id, hospital: hospitalId })
      .populate("doctor", "name")
      .populate("hospital", "name");

    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found or unauthorized" });
    }

    if (appointment.status === "rejected") {
      return res.status(400).json({ success: false, message: "Appointment is already rejected" });
    }

    appointment.status = "rejected";
    await appointment.save();

    // Trigger Mock SMS
    const msg = `Hello ${appointment.patientName}, your appointment at ${appointment.hospital.name} with ${appointment.doctor.name} on ${appointment.date} at ${appointment.time} has been REJECTED.`;
    await sendSMS(appointment.phone, msg);

    res.status(200).json({
      success: true,
      message: "Appointment rejected successfully and SMS notification triggered.",
      appointment,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
