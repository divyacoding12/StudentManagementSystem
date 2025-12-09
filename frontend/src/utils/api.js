import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const register = (userData) => api.post('/register', userData);
export const login = (userData) => api.post('/login', userData);
export const getStudents = () => api.get('/students');
export const createStudent = (studentData) => api.post('/students', studentData);
export const updateStudent = (id, studentData) => api.put(`/students/${id}`, studentData);
export const deleteStudent = (id) => api.delete(`/students/${id}`);
export const markAttendance = (attendanceData) => api.post('/attendance', attendanceData);
export const getAttendance = (studentId) => api.get(`/attendance/${studentId}`);
export const addGrade = (gradeData) => api.post('/grades', gradeData);
export const getGrades = (studentId) => api.get(`/grades/${studentId}`);
