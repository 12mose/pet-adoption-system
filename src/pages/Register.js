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
  MenuItem,
  Grid,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateForm } from '../utils/validations';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: 'adopter',
    address: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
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
    if (formData.password !== formData.confirmPassword) {
      validationErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    
    const { confirmPassword, ...submitData } = formData;
    
    const result = await register(submitData);
    
    if (result.success) {
      navigate('/login', { 
        state: { message: 'Registration successful! Please login.' }
      });
    } else {
      setApiError(result.error);
    }
    
    setLoading(false);
  };

  return React.createElement(
    Container,
    { component: "main", maxWidth: "md" },
    React.createElement(
      Box,
      {
        sx: {
          marginTop: 4,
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
            'Create Account'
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
              React.createElement(
                Grid,
                {
                  key: 'form-grid',
                  container: true,
                  spacing: 2
                },
                [
                  React.createElement(
                    Grid,
                    {
                      key: 'name-field',
                      item: true,
                      xs: 12
                    },
                    React.createElement(TextField, {
                      required: true,
                      fullWidth: true,
                      id: "name",
                      label: "Full Name",
                      name: "name",
                      autoComplete: "name",
                      value: formData.name,
                      onChange: handleChange,
                      error: !!errors.name,
                      helperText: errors.name
                    })
                  ),
                  React.createElement(
                    Grid,
                    {
                      key: 'email-field',
                      item: true,
                      xs: 12,
                      sm: 6
                    },
                    React.createElement(TextField, {
                      required: true,
                      fullWidth: true,
                      id: "email",
                      label: "Email Address",
                      name: "email",
                      autoComplete: "email",
                      value: formData.email,
                      onChange: handleChange,
                      error: !!errors.email,
                      helperText: errors.email
                    })
                  ),
                  React.createElement(
                    Grid,
                    {
                      key: 'phone-field',
                      item: true,
                      xs: 12,
                      sm: 6
                    },
                    React.createElement(TextField, {
                      required: true,
                      fullWidth: true,
                      name: "phone",
                      label: "Phone Number",
                      id: "phone",
                      autoComplete: "tel",
                      value: formData.phone,
                      onChange: handleChange,
                      error: !!errors.phone,
                      helperText: errors.phone
                    })
                  ),
                  React.createElement(
                    Grid,
                    {
                      key: 'role-field',
                      item: true,
                      xs: 12
                    },
                    React.createElement(TextField, {
                      select: true,
                      required: true,
                      fullWidth: true,
                      name: "role",
                      label: "Account Type",
                      value: formData.role,
                      onChange: handleChange
                    }, [
                      React.createElement(MenuItem, { key: 'adopter', value: "adopter" }, 'Pet Adopter'),
                      React.createElement(MenuItem, { key: 'ngo', value: "ngo" }, 'NGO Partner')
                    ])
                  ),
                  React.createElement(
                    Grid,
                    {
                      key: 'address-field',
                      item: true,
                      xs: 12
                    },
                    React.createElement(TextField, {
                      fullWidth: true,
                      name: "address",
                      label: "Address",
                      id: "address",
                      multiline: true,
                      rows: 2,
                      value: formData.address,
                      onChange: handleChange
                    })
                  ),
                  React.createElement(
                    Grid,
                    {
                      key: 'password-field',
                      item: true,
                      xs: 12,
                      sm: 6
                    },
                    React.createElement(TextField, {
                      required: true,
                      fullWidth: true,
                      name: "password",
                      label: "Password",
                      type: "password",
                      id: "password",
                      autoComplete: "new-password",
                      value: formData.password,
                      onChange: handleChange,
                      error: !!errors.password,
                      helperText: errors.password
                    })
                  ),
                  React.createElement(
                    Grid,
                    {
                      key: 'confirm-password-field',
                      item: true,
                      xs: 12,
                      sm: 6
                    },
                    React.createElement(TextField, {
                      required: true,
                      fullWidth: true,
                      name: "confirmPassword",
                      label: "Confirm Password",
                      type: "password",
                      id: "confirmPassword",
                      value: formData.confirmPassword,
                      onChange: handleChange,
                      error: !!errors.confirmPassword,
                      helperText: errors.confirmPassword
                    })
                  )
                ]
              ),
              React.createElement(Button, {
                key: 'submit',
                type: "submit",
                fullWidth: true,
                variant: "contained",
                sx: { mt: 3, mb: 2 },
                disabled: loading
              }, loading ? 'Creating Account...' : 'Sign Up'),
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
                    to: "/login",
                    variant: "body2"
                  },
                  "Already have an account? Sign In"
                )
              )
            ]
          )
        ]
      )
    )
  );
};

export default Register;