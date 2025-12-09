import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import AttendanceForm from './components/AttendanceForm';
import GradeForm from './components/GradeForm';
import ReportPage from './components/ReportPage';
import './App.css';

const App = () => {
    return (
        <Router>
            <AuthProvider>
                <div className="container">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/students" element={<StudentList />} />
                        <Route path="/students/new" element={<StudentForm />} />
                        <Route path="/students/:id/edit" element={<StudentForm />} />
                        <Route path="/attendance" element={<AttendanceForm />} />
                        <Route path="/grades" element={<GradeForm />} />
                        <Route path="/reports" element={<ReportPage />} />
                    </Routes>
                </div>
            </AuthProvider>
        </Router>
    );
};

export default App;
