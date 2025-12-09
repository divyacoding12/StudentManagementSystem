import React, { useState } from 'react';
import { markAttendance } from '../utils/api';

const AttendanceForm = () => {
    const [studentId, setStudentId] = useState('');
    const [date, setDate] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const attendanceData = { studentId, date, status };
        try {
            await markAttendance(attendanceData);
            alert('Attendance marked successfully');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h2>Record Attendance</h2>
            <form onSubmit={handleSubmit}>
                <label>Student ID:</label>
                <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} required />
                <label>Date:</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                <label>Status:</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} required>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                </select>
                <button type="submit">Record Attendance</button>
            </form>
        </div>
    );
};

export default AttendanceForm;
