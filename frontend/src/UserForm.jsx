import React, { useState, useEffect } from 'react';
import { 
    TextField, 
    Button, 
    Box, 
    Alert, 
    Typography, 
    Paper,
    CircularProgress,
    InputAdornment
} from '@mui/material';
import { 
    Person, 
    Email, 
    Phone, 
    Cake,
    PersonAdd,
    Edit
} from '@mui/icons-material';
import { useNavigate, useLocation, useParams } from 'react-router-dom';

function UserForm({ onSuccess }) {
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = useParams();
    
    const isEditMode = Boolean(id);
    const userData = location.state?.user;

    const [formData, setFormData] = useState({
        personName: '',
        email: '',
        phoneNumber: '',
        age: ''
    });
    const [errors, setErrors] = useState({});
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    // Validation rules
    const validateField = (name, value) => {
        switch (name) {
            case 'personName':
                if (!value.trim()) return 'Name is required';
                if (value.trim().length < 2) return 'Name must be at least 2 characters';
                if (value.trim().length > 100) return 'Name must be less than 100 characters';
                return '';
            case 'email':
                if (!value.trim()) return 'Email is required';
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) return 'Please enter a valid email address';
                return '';
            case 'phoneNumber':
                if (!value.trim()) return 'Phone number is required';
                const phoneRegex = /^[\d\s\-+()]{7,20}$/;
                if (!phoneRegex.test(value)) return 'Please enter a valid phone number';
                return '';
            case 'age':
                if (!value) return 'Age is required';
                const age = parseInt(value);
                if (isNaN(age) || age < 1) return 'Age must be a positive number';
                if (age > 100) return 'Please enter a valid age';
                return '';
            default:
                return '';
        }
    };

    const validateForm = () => {
        const newErrors = {};
        Object.keys(formData).forEach(key => {
            const error = validateField(key, formData[key]);
            if (error) newErrors[key] = error;
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    useEffect(() => {
        if (isEditMode && userData) {
            setFormData({
                personName: userData.personName || '',
                email: userData.email || '',
                phoneNumber: userData.phoneNumber || '',
                age: userData.age || ''
            });
        }
    }, [isEditMode, userData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        const fieldError = validateField(name, value);
        setErrors({ ...errors, [name]: fieldError });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const url = isEditMode 
                ? 'https://localhost:7216/api/users/update'
                : 'https://localhost:7216/api/users/add';
            
            const body = isEditMode 
                ? { ...formData, id: parseInt(id) }
                : formData;

            const res = await fetch(url, {
                method: isEditMode ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            if (!res.ok) {
                const msg = await res.text();
                throw new Error(msg || `Failed to ${isEditMode ? 'update' : 'add'} User`);
            }

            setSuccess(isEditMode ? 'User updated successfully!' : 'User added successfully!');
            
            if (onSuccess) onSuccess();

            setTimeout(() => {
                navigate(isEditMode ? `/user/${id}` : '/');
            }, 1500);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            minHeight: '80vh',
            padding: 2
        }}>
            <Paper 
                elevation={3} 
                sx={{ 
                    padding: 4, 
                    maxWidth: 450, 
                    width: '100%',
                    borderRadius: 3
                }}
            >
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                    {isEditMode ? (
                        <Edit sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                    ) : (
                        <PersonAdd sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                    )}
                    <Typography variant="h5" fontWeight="bold">
                        {isEditMode ? 'Edit User' : 'Add New User'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {isEditMode 
                            ? 'Update the user details below'
                            : 'Fill in the details below to register a new user'
                        }
                    </Typography>
                </Box>

                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <TextField
                        label="Full Name"
                        name="personName"
                        value={formData.personName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(errors.personName)}
                        helperText={errors.personName}
                        fullWidth
                        required
                        sx={{ mb: 2.5 }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Person color="action" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <TextField
                        label="Email Address"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                        fullWidth
                        required
                        sx={{ mb: 2.5 }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Email color="action" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <TextField
                        label="Phone Number"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(errors.phoneNumber)}
                        helperText={errors.phoneNumber}
                        fullWidth
                        required
                        sx={{ mb: 2.5 }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Phone color="action" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <TextField
                        label="Age"
                        name="age"
                        type="number"
                        value={formData.age}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(errors.age)}
                        helperText={errors.age}
                        fullWidth
                        required
                        sx={{ mb: 3 }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Cake color="action" />
                                </InputAdornment>
                            ),
                        }}
                    />

                    <Box sx={{ display: 'flex', gap: 2 }}>
                         <Button 
                            type="submit" 
                            variant="contained" 
                            fullWidth
                            disabled={loading}
                            sx={{ py: 1.2 }}
                        >
                            {loading ? (
                                <CircularProgress size={24} color="inherit" />
                            ) : (
                                'Save'
                            )}
                        </Button>
                        <Button 
                            variant="outlined" 
                            fullWidth
                            onClick={() => navigate('/')}
                        >
                            Cancel
                        </Button>
                       
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
}

export default UserForm;
