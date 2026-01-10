import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Users from './Users';
import UserForm from './UserForm';
import UserDetails from './UserDetails';

function App() {
    return (
        <Router>
            <div className="container">
                <Routes>
                    <Route path="/" element={<Users />} />
                    <Route path="/add-user" element={<UserForm />} />
                    <Route path="/edit-user/:id" element={<UserForm />} />
                    <Route path="/user/:id" element={<UserDetails />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
