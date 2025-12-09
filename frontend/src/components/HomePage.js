import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div>
            <h1>Student Management System</h1>
            <nav>
                <ul>
                    <li><Link to="/students">Manage Students</Link></li>
                    <li><Link to="/attendance">Record Attendance</Link></li>
                    <li><Link to="/grades">Manage Grades</Link></li>
                    <li><Link to="/reports">Generate Reports</Link></li>
                </ul>
            </nav>
        </div>
    );
};

export default HomePage;
