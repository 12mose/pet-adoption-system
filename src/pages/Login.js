import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Link,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateForm } from '../utils/validations';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    
    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setApiError(result.error);
    }
    
    setLoading(false);
  };

  return React.createElement(
    Container,
    { component: "main", maxWidth: "sm" },
    React.createElement(
      Box,
      {
        sx: {
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }
      },
      React.createElement(
        Paper,
        { elevation: 3, sx: { padding: 4, width: '100%' } },
        [
          React.createElement(
            Typography,
            {
              key: 'title',
              component: "h1",
              variant: "h4",
              align: "center",
              gutterBottom: true
            },
            'Sign In'
          ),
          apiError && React.createElement(
            Alert,
            {
              key: 'error-alert',
              severity: "error",
              sx: { mb: 2 }
            },
            apiError
          ),
          React.createElement(
            Box,
            {
              key: 'form',
              component: "form",
              onSubmit: handleSubmit,
              sx: { mt: 1 }
            },
            [
              React.createElement(TextField, {
                key: 'email',
                margin: "normal",
                required: true,
                fullWidth: true,
                id: "email",
                label: "Email Address",
                name: "email",
                autoComplete: "email",
                autoFocus: true,
                value: formData.email,
                onChange: handleChange,
                error: !!errors.email,
                helperText: errors.email
              }),
              React.createElement(TextField, {
                key: 'password',
                margin: "normal",
                required: true,
                fullWidth: true,
                name: "password",
                label: "Password",
                type: "password",
                id: "password",
                autoComplete: "current-password",
                value: formData.password,
                onChange: handleChange,
                error: !!errors.password,
                helperText: errors.password
              }),
              React.createElement(Button, {
                key: 'submit',
                type: "submit",
                fullWidth: true,
                variant: "contained",
                sx: { mt: 3, mb: 2 },
                disabled: loading
              }, loading ? 'Signing In...' : 'Sign In'),
              React.createElement(
                Box,
                {
                  key: 'link',
                  textAlign: "center"
                },
                React.createElement(
                  Link,
                  {
                    component: RouterLink,
                    to: "/register",
                    variant: "body2"
                  },
                  "Don't have an account? Sign Up"
                )
              )
            ]
          )
        ]
      )
    )
  );
};

export default Login;