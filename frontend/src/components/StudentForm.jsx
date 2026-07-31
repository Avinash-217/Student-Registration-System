import React, { useState, useEffect } from 'react';
import { UserPlus, Save, X } from 'lucide-react';

const StudentForm = ({ currentStudent, onSubmit, onCancel, loading }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
        course: ''
    });
    
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (currentStudent) {
            setFormData(currentStudent);
        } else {
            setFormData({ name: '', email: '', age: '', course: '' });
        }
        setErrors({});
    }, [currentStudent]);

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.age) {
            newErrors.age = 'Age is required';
        } else if (isNaN(formData.age) || formData.age < 10 || formData.age > 100) {
            newErrors.age = 'Valid age is required (10-100)';
        }
        if (!formData.course.trim()) newErrors.course = 'Course is required';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    return (
        <div className="form-container glass-panel">
            <h2>
                {currentStudent ? <><Save className="icon" /> Edit Student</> : <><UserPlus className="icon" /> Register New Student</>}
            </h2>
            <form onSubmit={handleSubmit} className="student-form">
                <div className="form-group">
                    <label>Full Name</label>
                    <input 
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        className={errors.name ? 'error-input' : ''}
                        placeholder="e.g. John Doe"
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>
                
                <div className="form-group">
                    <label>Email Address</label>
                    <input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        className={errors.email ? 'error-input' : ''}
                        placeholder="e.g. john@example.com"
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </div>
                
                <div className="form-group row">
                    <div className="col">
                        <label>Age</label>
                        <input 
                            type="number" 
                            name="age" 
                            value={formData.age} 
                            onChange={handleChange} 
                            className={errors.age ? 'error-input' : ''}
                            placeholder="e.g. 20"
                        />
                        {errors.age && <span className="error-text">{errors.age}</span>}
                    </div>
                    <div className="col">
                        <label>Course</label>
                        <input 
                            type="text" 
                            name="course" 
                            value={formData.course} 
                            onChange={handleChange} 
                            className={errors.course ? 'error-input' : ''}
                            placeholder="e.g. Computer Science"
                        />
                        {errors.course && <span className="error-text">{errors.course}</span>}
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? <span className="loader-small"></span> : (currentStudent ? 'Update' : 'Register')}
                    </button>
                    {currentStudent && (
                        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
                            <X className="icon-small" /> Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default StudentForm;
