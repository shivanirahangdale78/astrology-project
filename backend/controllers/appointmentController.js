const Appointment = require("../models/Appointment");

const createAppointment = async (req, res) => {
  try {
    const appointment =
      await Appointment.create(req.body);

    res.status(201).json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createAppointment,
};