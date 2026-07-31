import React, { useState, useEffect } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import * as api from './services/api';
import { GraduationCap, AlertCircle, CheckCircle2 } from 'lucide-react';
import './index.css';

function App() {
  const [students, setStudents] = useState([]);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch all students on load
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const data = await api.getStudents();
      setStudents(data);
    } catch (error) {
      showMessage('error', 'Failed to load students. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 4000);
  };

  const handleSubmit = async (studentData) => {
    setLoading(true);
    try {
      if (currentStudent) {
        await api.updateStudent(currentStudent.id, studentData);
        showMessage('success', 'Student updated successfully!');
      } else {
        await api.createStudent(studentData);
        showMessage('success', 'Student registered successfully!');
      }
      setCurrentStudent(null);
      loadStudents();
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (student) => {
    setCurrentStudent(student);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await api.deleteStudent(id);
      showMessage('success', 'Student deleted successfully!');
      loadStudents();
    } catch (error) {
      showMessage('error', 'Failed to delete student');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setCurrentStudent(null);
  };

  return (
    <div className="app-container">
      {/* Background blobs for premium glassmorphism effect */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      
      <header className="app-header">
        <div className="header-content">
          <div className="logo-container">
            <GraduationCap className="logo-icon" size={40} />
            <h1>Student Portal</h1>
          </div>
          <p className="subtitle">Manage registrations elegantly.</p>
        </div>
      </header>

      {message.text && (
        <div className={`message-toast ${message.type}`}>
          {message.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
          <span>{message.text}</span>
        </div>
      )}

      <main className="main-content">
        <div className="grid-layout">
          <div className="form-column">
            <StudentForm 
              currentStudent={currentStudent} 
              onSubmit={handleSubmit} 
              onCancel={handleCancelEdit}
              loading={loading && currentStudent !== null} // Only show form loader if editing/saving
            />
          </div>
          <div className="list-column">
            <StudentList 
              students={students} 
              onEdit={handleEdit} 
              onDelete={handleDelete}
              loading={loading}
            />
          </div>
        </div>
      </main>
      
      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Student Registration System. Built with React & Express.</p>
      </footer>
    </div>
  );
}

export default App;
