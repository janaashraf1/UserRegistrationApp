import React, { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Typography, Button, CircularProgress, Alert, IconButton } from '@mui/material';
import { Edit } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

function Users() {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://localhost:7216/api/users')
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to load users');
                }
                return res.json();
            })
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const columns = [
        { field: 'personName', headerName: 'Name', flex: 1, minWidth: 180 },
        { field: 'email', headerName: 'Email', flex: 1.5, minWidth: 220 },
        { field: 'phoneNumber', headerName: 'Phone', flex: 1, minWidth: 150 },
        { field: 'age', headerName: 'Age', flex: 0.5, minWidth: 80 },
        {
            field: 'actions',
            headerName: 'Actions',
            flex: 0.5,
            minWidth: 80,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
                <IconButton
                    color="primary"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/edit-user/${params.row.id}`, { state: { user: params.row } });
                    }}
                >
                    <Edit />
                </IconButton>
            )
        }
    ];

    const handleAddClick = () => {
        navigate('/add-user');
    };

    if (error) {
        return <Alert severity="error">{error}</Alert>;
    }

    return (
        <Box sx={{ padding: 3, backgroundColor: 'background.paper', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5">
                    All Users
                </Typography>

                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleAddClick}
                >
                     + Add User
                </Button>
            </Box>

            {loading ? (
                <CircularProgress />
            ) : (
                <DataGrid
                    rows={users}
                    columns={columns}
                    pageSizeOptions={[5, 10, 20]}
                    initialState={{
                        pagination: {
                            paginationModel: { pageSize: 10, page: 0 }
                        }
                    }}
                    disableRowSelectionOnClick
                    getRowId={(row) => row.id}
                    autoHeight
                    onRowClick={(params) => navigate(`/user/${params.row.id}`)}
                    sx={{ cursor: 'pointer' }}
                />
            )}
        </Box>
    );
}

export default Users;
