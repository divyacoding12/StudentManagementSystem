import React, { useEffect, useState } from 'react';
import { getStudents, deleteStudent } from '../utils/api';
import { Link } from 'react-router-dom';

const StudentList = () => {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await getStudents();
                setStudents(response.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchStudents();
    }, []);

    const handleDelete = async (id) => {
        try {
            await deleteStudent(id);
            setStudents(students.filter(student => student._id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h2>Student List</h2>
            <Link to="/students/new">Add New Student</Link>
            <ul>
                {students.map(student => (
                    <li key={student._id}>
                        {student.name} - {student.class}
                        <button onClick={() => handleDelete(student._id)}>Delete</button>
                        <Link to={`/students/${student._id}/edit`}>Edit</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default StudentList;
