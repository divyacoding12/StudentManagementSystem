import Grade from '../models/Grade.js';

export const addGrade = async (req, res) => {
    const { studentId, subject, grade } = req.body;

    try {
        const newGrade = await Grade.create({ student: studentId, subject, grade });
        res.status(201).json(newGrade);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getGrades = async (req, res) => {
    const { studentId } = req.params;

    try {
        const grades = await Grade.find({ student: studentId });
        res.json(grades);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};