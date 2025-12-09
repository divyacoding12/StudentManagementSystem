import Attendance from '../models/Attendance.js';

export const markAttendance = async (req, res) => {
    const { studentId, status } = req.body;

    try {
        const attendance = await Attendance.create({ student: studentId, status });
        res.status(201).json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getAttendance = async (req, res) => {
    const { studentId } = req.params;

    try {
        const attendance = await Attendance.find({ student: studentId });
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
