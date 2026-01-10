import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Box,
    Paper,
    Typography,
    CircularProgress,
    Alert,
    Button,
    Divider,
    Avatar
} from '@mui/material';
import {
    Person,
    Email,
    Phone,
    Cake,
    ArrowBack,
    Edit
} from '@mui/icons-material';

function UserDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`https://localhost:7216/api/users/${id}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('User not found');
                }
                return res.json();
            })
            .then(data => {
                setUser(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                <Alert severity="error" sx={{ maxWidth: 400 }}>
                    {error}
                    <Button sx={{ ml: 2 }} onClick={() => navigate('/')}>Go Back</Button>
                </Alert>
            </Box>
        );
    }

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
                    maxWidth: 500,
                    width: '100%',
                    borderRadius: 3
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Button
                        startIcon={<ArrowBack />}
                        onClick={() => navigate('/')}
                    >
                        Back to Users
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Edit />}
                        onClick={() => navigate(`/edit-user/${user.id}`, { state: { user } })}
                    >
                        Edit
                    </Button>
                </Box>

                <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Avatar
                        sx={{
                            width: 80,
                            height: 80,
                            margin: '0 auto',
                            mb: 2,
                            bgcolor: 'primary.main',
                            fontSize: 32
                        }}
                    >
                        {user.personName?.charAt(0).toUpperCase()}
                    </Avatar>
                    <Typography variant="h5" fontWeight="bold">
                        {user.personName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        User ID: {user.id}
                    </Typography>
                </Box>

                <Divider sx={{ mb: 3 }} />

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    <DetailItem
                        icon={<Person color="primary" />}
                        label="Full Name"
                        value={user.personName}
                    />
                    <DetailItem
                        icon={<Email color="primary" />}
                        label="Email Address"
                        value={user.email}
                    />
                    <DetailItem
                        icon={<Phone color="primary" />}
                        label="Phone Number"
                        value={user.phoneNumber}
                    />
                    <DetailItem
                        icon={<Cake color="primary" />}
                        label="Age"
                        value={`${user.age} years old`}
                    />
                </Box>
            </Paper>
        </Box>
    );
}

function DetailItem({ icon, label, value }) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {icon}
            <Box>
                <Typography variant="caption" color="text.secondary">
                    {label}
                </Typography>
                <Typography variant="body1">
                    {value}
                </Typography>
            </Box>
        </Box>
    );
}

export default UserDetails;
