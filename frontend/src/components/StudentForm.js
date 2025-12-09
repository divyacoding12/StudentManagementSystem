import React, { useState, useEffect } from 'react';
import { createStudent, updateStudent, getStudents } from '../utils/api';
import { useNavigate, useParams } from 'react-router-dom';

const StudentForm = () => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [studentClass, setStudentClass] = useState('');
    const [contactInfo, setContactInfo] = useState('');
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            const fetchStudent = async () => {
                try {
                    const response = await getStudents();
                    const student = response.data.find(student => student._id === id);
                    setName(student.name);
                    setAge(student.age);
                    setStudentClass(student.class);
                    setContactInfo(student.contactInfo);
                } catch (error) {
                    console.error(error);
                }
            };
            fetchStudent();
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const studentData = { name, age, class: studentClass, contactInfo };
        try {
            if (id) {
                await updateStudent(id, studentData);
            } else {
                await createStudent(studentData);
            }
            navigate('/students');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h2>{id ? 'Edit Student' : 'Add Student'}</h2>
            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                <label>Age:</label>
                <input type="number" value={age} onChange={(e) => setAge(e.target.value)} required />
                <label>Class:</label>
                <input type="text" value={studentClass} onChange={(e) => setStudentClass(e.target.value)} required />
                <label>Contact Info:</label>
                <input type="text" value={contactInfo} onChange={(e) => setContactInfo(e.target.value)} required />
                <button type="submit">Save</button>
            </form>
        </div>
    );
};

export default StudentForm;
