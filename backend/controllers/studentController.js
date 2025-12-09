import Student from '../models/Student.js';

export const createStudent = async (req, res) => {
    const { name, age, class: studentClass, contactInfo } = req.body;

    try {
        const student = await Student.create({ name, age, class: studentClass, contactInfo });
        res.status(201).json(student);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateStudent = async (req, res) => {
    const { id } = req.params;
    const { name, age, class: studentClass, contactInfo } = req.body;

    try {
        const student = await Student.findByIdAndUpdate(
            id,
            { name, age, class: studentClass, contactInfo },
            { new: true }
        );

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const deleteStudent = async (req, res) => {
    const { id } = req.params;

    try {
        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
