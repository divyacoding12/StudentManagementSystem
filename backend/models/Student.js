import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    class: { type: String, required: true },
    contactInfo: { type: String, required: true },
    attendance: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Attendance' }],
    grades: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Grade' }]
});

const Student = mongoose.model('Student', StudentSchema);
export default Student;
