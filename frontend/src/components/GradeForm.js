import React, { useState } from 'react';
import { addGrade } from '../utils/api';

const GradeForm = () => {
    const [studentId, setStudentId] = useState('');
    const [subject, setSubject] = useState('');
    const [grade, setGrade] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const gradeData = { studentId, subject, grade };
        try {
            await addGrade(gradeData);
            alert('Grade added successfully');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h2>Add Grade</h2>
            <form onSubmit={handleSubmit}>
                <label>Student ID:</label>
                <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} required />
                <label>Subject:</label>
                <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} required />
                <label>Grade:</label>
                <input type="text" value={grade} onChange={(e) => setGrade(e.target.value)} required />
                <button type="submit">Add Grade</button>
            </form>
        </div>
    );
};

export default GradeForm;
