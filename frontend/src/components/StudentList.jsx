import React from 'react';
import { Edit2, Trash2, Users } from 'lucide-react';

const StudentList = ({ students, onEdit, onDelete, loading }) => {
    
    if (loading && students.length === 0) {
        return (
            <div className="list-container glass-panel center-content">
                <span className="loader"></span>
                <p>Loading students...</p>
            </div>
        );
    }

    return (
        <div className="list-container glass-panel">
            <div className="list-header">
                <h2><Users className="icon" /> Registered Students</h2>
                <div className="badge">{students.length} Total</div>
            </div>
            
            {students.length === 0 ? (
                <div className="empty-state">
                    <p>No students registered yet. Add one to get started.</p>
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="student-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Age</th>
                                <th>Course</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student) => (
                                <tr key={student.id}>
                                    <td data-label="Name" className="font-medium">{student.name}</td>
                                    <td data-label="Email" className="text-muted">{student.email}</td>
                                    <td data-label="Age">{student.age}</td>
                                    <td data-label="Course">
                                        <span className="course-chip">{student.course}</span>
                                    </td>
                                    <td data-label="Actions" className="actions-cell">
                                        <button 
                                            className="action-btn edit-btn" 
                                            onClick={() => onEdit(student)}
                                            title="Edit Student"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button 
                                            className="action-btn delete-btn" 
                                            onClick={() => {
                                                if(window.confirm('Are you sure you want to delete this student?')) {
                                                    onDelete(student.id);
                                                }
                                            }}
                                            title="Delete Student"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default StudentList;
