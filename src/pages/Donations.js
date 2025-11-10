import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { AttachMoney as MoneyIcon } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { validateForm, validateDonationForm } from '../utils/validations';

const Donations = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [pets, setPets] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    method: 'card',
    pet_id: '',
    note: '',
  });
  const [errors, setErrors] = useState({});
  const [donationType, setDonationType] = useState('general');

  useEffect(() => {
    if (user) {
      fetchDonations();
      fetchPets();
    }
  }, [user]);

  const fetchDonations = async () => {
    try {
      const response = await fetch('/api/donations.php');
      const data = await response.json();
      setDonations(data);
    } catch (error) {
      console.error('Failed to fetch donations:', error);
    }
  };

  const fetchPets = async () => {
    try {
      const response = await fetch('/api/pets.php');
      const data = await response.json();
      setPets(data);
    } catch (error) {
      console.error('Failed to fetch pets:', error);
    }
  };

  const handleOpenDialog = (type = 'general') => {
    setDonationType(type);
    setFormData({
      amount: '',
      method: 'card',
      pet_id: '',
      note: '',
    });
    setErrors({});
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setErrors({});
  };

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
    
    const validationErrors = validateDonationForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const endpoint = donationType === 'sponsorship' ? '/api/sponsorships.php' : '/api/donations.php';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      
      if (result.success) {
        alert(`${donationType === 'sponsorship' ? 'Sponsorship' : 'Donation'} submitted successfully!`);
        handleCloseDialog();
        fetchDonations();
      } else {
        setErrors({ submit: result.message });
      }
    } catch (error) {
      setErrors({ submit: 'Operation failed' });
    }
  };

  const getMethodColor = (method) => {
    switch (method) {
      case 'card': return 'primary';
      case 'mobile_money': return 'secondary';
      case 'cash': return 'success';
      default: return 'default';
    }
  };

  if (!user) {
    return React.createElement(
      Alert,
      { severity: "warning" },
      'Please login to make donations.'
    );
  }

  return React.createElement(
    Box,
    null,
    [
      React.createElement(
        Box,
        {
          key: 'header',
          sx: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }
        },
        [
          React.createElement(
            Typography,
            {
              key: 'title',
              variant: "h4"
            },
            'Donations & Sponsorships'
          ),
          React.createElement(
            Box,
            {
              key: 'buttons',
              sx: { display: 'flex', gap: 1 }
            },
            [
              React.createElement(
                Button,
                {
                  key: 'donate',
                  variant: "outlined",
                  onClick: () => handleOpenDialog('general')
                },
                'Make Donation'
              ),
              React.createElement(
                Button,
                {
                  key: 'sponsor',
                  variant: "contained",
                  onClick: () => handleOpenDialog('sponsorship')
                },
                'Sponsor a Pet'
              )
            ]
          )
        ]
      ),
      React.createElement(
        Grid,
        {
          key: 'content-grid',
          container: true,
          spacing: 3
        },
        [
          React.createElement(
            Grid,
            {
              key: 'stats',
              item: true,
              xs: 12,
              md: 4
            },
            React.createElement(
              Card,
              null,
              React.createElement(
                CardContent,
                null,
                React.createElement(
                  Box,
                  { sx: { display: 'flex', alignItems: 'center', gap: 2 } },
                  [
                    React.createElement(MoneyIcon, { 
                      key: 'icon',
                      color: "primary",
                      sx: { fontSize: 40 } 
                    }),
                    React.createElement(
                      Box,
                      { key: 'text' },
                      [
                        React.createElement(
                          Typography,
                          {
                            key: 'label',
                            color: "textSecondary"
                          },
                          'Total Donated'
                        ),
                        React.createElement(
                          Typography,
                          {
                            key: 'amount',
                            variant: "h5"
                          },
                          `$${donations.reduce((sum, donation) => sum + parseFloat(donation.amount), 0).toFixed(2)}`
                        )
                      ]
                    )
                  ]
                )
              )
            )
          ),
          React.createElement(
            Grid,
            {
              key: 'history',
              item: true,
              xs: 12
            },
            [
              React.createElement(
                Typography,
                {
                  key: 'title',
                  variant: "h6",
                  gutterBottom: true
                },
                'Donation History'
              ),
              React.createElement(
                TableContainer,
                {
                  key: 'table-container',
                  component: Paper
                },
                React.createElement(
                  Table,
                  { key: 'table' },
                  [
                    React.createElement(
                      TableHead,
                      { key: 'head' },
                      React.createElement(
                        TableRow,
                        { key: 'head-row' },
                        [
                          React.createElement(TableCell, { key: 'date' }, 'Date'),
                          React.createElement(TableCell, { key: 'amount' }, 'Amount'),
                          React.createElement(TableCell, { key: 'method' }, 'Method'),
                          React.createElement(TableCell, { key: 'type' }, 'Type'),
                          React.createElement(TableCell, { key: 'pet' }, 'Pet'),
                          React.createElement(TableCell, { key: 'status' }, 'Status')
                        ]
                      )
                    ),
                    React.createElement(
                      TableBody,
                      { key: 'body' },
                      donations.map((donation) =>
                        React.createElement(
                          TableRow,
                          { key: donation.don_id },
                          [
                            React.createElement(
                              TableCell,
                              { key: 'date' },
                              new Date(donation.donated_at).toLocaleDateString()
                            ),
                            React.createElement(
                              TableCell,
                              { key: 'amount' },
                              `$${donation.amount}`
                            ),
                            React.createElement(
                              TableCell,
                              { key: 'method' },
                              React.createElement(
                                Chip,
                                {
                                  label: donation.method.replace('_', ' ').toUpperCase(),
                                  color: getMethodColor(donation.method),
                                  size: "small"
                                }
                              )
                            ),
                            React.createElement(
                              TableCell,
                              { key: 'type' },
                              donation.type === 'sponsorship' ? 'Sponsorship' : 'General Donation'
                            ),
                            React.createElement(
                              TableCell,
                              { key: 'pet' },
                              donation.pet_name || 'General'
                            ),
                            React.createElement(
                              TableCell,
                              { key: 'status' },
                              React.createElement(
                                Chip,
                                {
                                  label: donation.status.toUpperCase(),
                                  color: donation.status === 'completed' ? 'success' : 'warning',
                                  size: "small"
                                }
                              )
                            )
                          ]
                        )
                      )
                    )
                  ]
                )
              )
            ]
          )
        ]
      ),
      React.createElement(
        Dialog,
        {
          key: 'donation-dialog',
          open: openDialog,
          onClose: handleCloseDialog,
          maxWidth: "sm",
          fullWidth: true
        },
        [
          React.createElement(
            DialogTitle,
            { key: 'title' },
            donationType === 'sponsorship' ? 'Sponsor a Pet' : 'Make a Donation'
          ),
          React.createElement(
            'form',
            {
              key: 'form',
              onSubmit: handleSubmit
            },
            [
              React.createElement(
                DialogContent,
                { key: 'content' },
                [
                  errors.submit && React.createElement(
                    Alert,
                    {
                      key: 'error-alert',
                      severity: "error",
                      sx: { mb: 2 }
                    },
                    errors.submit
                  ),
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
                          key: 'amount-field',
                          item: true,
                          xs: 12
                        },
                        React.createElement(TextField, {
                          required: true,
                          fullWidth: true,
                          name: "amount",
                          label: "Amount ($)",
                          type: "number",
                          value: formData.amount,
                          onChange: handleChange,
                          error: !!errors.amount,
                          helperText: errors.amount
                        })
                      ),
                      React.createElement(
                        Grid,
                        {
                          key: 'method-field',
                          item: true,
                          xs: 12
                        },
                        React.createElement(TextField, {
                          required: true,
                          fullWidth: true,
                          select: true,
                          name: "method",
                          label: "Payment Method",
                          value: formData.method,
                          onChange: handleChange
                        }, [
                          React.createElement(MenuItem, { key: 'card', value: "card" }, 'Credit/Debit Card'),
                          React.createElement(MenuItem, { key: 'mobile_money', value: "mobile_money" }, 'Mobile Money'),
                          React.createElement(MenuItem, { key: 'cash', value: "cash" }, 'Cash')
                        ])
                      ),
                      donationType === 'sponsorship' && React.createElement(
                        Grid,
                        {
                          key: 'pet-field',
                          item: true,
                          xs: 12
                        },
                        React.createElement(TextField, {
                          required: true,
                          fullWidth: true,
                          select: true,
                          name: "pet_id",
                          label: "Select Pet to Sponsor",
                          value: formData.pet_id,
                          onChange: handleChange
                        }, pets.map((pet) =>
                          React.createElement(
                            MenuItem,
                            {
                              key: pet.pet_id,
                              value: pet.pet_id
                            },
                            `${pet.name} - ${pet.breed}`
                          )
                        ))
                      ),
                      React.createElement(
                        Grid,
                        {
                          key: 'note-field',
                          item: true,
                          xs: 12
                        },
                        React.createElement(TextField, {
                          fullWidth: true,
                          multiline: true,
                          rows: 3,
                          name: "note",
                          label: "Note (Optional)",
                          value: formData.note,
                          onChange: handleChange
                        })
                      )
                    ]
                  )
                ]
              ),
              React.createElement(
                DialogActions,
                { key: 'actions' },
                [
                  React.createElement(
                    Button,
                    {
                      key: 'cancel',
                      onClick: handleCloseDialog
                    },
                    'Cancel'
                  ),
                  React.createElement(
                    Button,
                    {
                      key: 'submit',
                      type: "submit",
                      variant: "contained"
                    },
                    `Submit ${donationType === 'sponsorship' ? 'Sponsorship' : 'Donation'}`
                  )
                ]
              )
            ]
          )
        ]
      )
    ]
  );
};

export default Donations;