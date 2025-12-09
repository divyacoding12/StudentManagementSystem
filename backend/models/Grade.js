import mongoose from 'mongoose';

const GradeSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    subject: { type: String, required: true },
    grade: { type: String, required: true }
});

const Grade = mongoose.model('Grade', GradeSchema);
export default Grade;
