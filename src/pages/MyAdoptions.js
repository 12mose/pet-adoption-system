import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Grid,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import AdoptionCertificate from '../components/AdoptionCertificate';

const MyAdoptions = () => {
  const { user } = useAuth();
  const [adoptions, setAdoptions] = useState([]);
  const [selectedAdoption, setSelectedAdoption] = useState(null);
  const [certificateDialog, setCertificateDialog] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchAdoptions();
    }
  }, [user]);

  const fetchAdoptions = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/adoptions.php?my_adoptions=true');
      const data = await response.json();
      setAdoptions(data);
    } catch (error) {
      console.error('Failed to fetch adoptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'success';
      case 'rejected': return 'error';
      case 'pending': return 'warning';
      case 'completed': return 'info';
      default: return 'default';
    }
  };

  const handleViewCertificate = (adoption) => {
    setSelectedAdoption(adoption);
    setCertificateDialog(true);
  };

  const handleCloseCertificate = () => {
    setCertificateDialog(false);
    setSelectedAdoption(null);
  };

  const cancelAdoption = async (adoptId) => {
    if (window.confirm('Are you sure you want to cancel this adoption application?')) {
      try {
        const response = await fetch('/api/adoptions.php?id=' + adoptId, {
          method: 'DELETE',
        });

        const result = await response.json();
        
        if (result.success) {
          alert('Adoption application cancelled successfully!');
          fetchAdoptions();
        } else {
          alert(result.message || 'Failed to cancel adoption');
        }
      } catch (error) {
        alert('Failed to cancel adoption application');
      }
    }
  };

  if (!user) {
    return React.createElement(
      Alert,
      { severity: "warning" },
      'Please login to view your adoption applications.'
    );
  }

  if (loading) {
    return React.createElement(
      Box,
      { sx: { textAlign: 'center', py: 4 } },
      React.createElement(
        Typography,
        null,
        'Loading your adoptions...'
      )
    );
  }

  return React.createElement(
    Box,
    null,
    [
      React.createElement(
        Typography,
        {
          key: 'title',
          variant: "h4",
          gutterBottom: true
        },
        'My Adoption Applications'
      ),
      
      adoptions.length === 0 ? React.createElement(
        Alert,
        {
          key: 'empty-alert',
          severity: "info"
        },
        'You haven\'t submitted any adoption applications yet.'
      ) : React.createElement(
        Grid,
        {
          key: 'adoptions-grid',
          container: true,
          spacing: 3
        },
        adoptions.map(function(adoption) {
          return React.createElement(
            Grid,
            {
              key: adoption.adopt_id,
              item: true,
              xs: 12,
              md: 6
            },
            React.createElement(
              Card,
              null,
              React.createElement(
                CardContent,
                null,
                [
                  React.createElement(
                    Box,
                    {
                      key: 'header',
                      sx: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }
                    },
                    [
                      React.createElement(
                        Typography,
                        {
                          key: 'pet-name',
                          variant: "h6"
                        },
                        adoption.pet_name || 'Unknown Pet'
                      ),
                      React.createElement(
                        Chip,
                        {
                          key: 'status',
                          label: (adoption.status || 'pending').toUpperCase(),
                          color: getStatusColor(adoption.status),
                          size: "small"
                        }
                      )
                    ]
                  ),
                  
                  React.createElement(
                    Typography,
                    {
                      key: 'species',
                      color: "textSecondary",
                      gutterBottom: true
                    },
                    'Species: ' + (adoption.species || 'Unknown') + ' | Breed: ' + (adoption.breed || 'Unknown')
                  ),
                  
                  React.createElement(
                    Typography,
                    {
                      key: 'applied-date',
                      variant: "body2",
                      gutterBottom: true
                    },
                    'Applied: ' + new Date(adoption.applied_at).toLocaleDateString()
                  ),
                  
                  adoption.approved_at && React.createElement(
                    Typography,
                    {
                      key: 'approved-date',
                      variant: "body2",
                      gutterBottom: true
                    },
                    'Approved: ' + new Date(adoption.approved_at).toLocaleDateString()
                  ),

                  React.createElement(
                    Box,
                    {
                      key: 'actions',
                      sx: { mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }
                    },
                    [
                      adoption.status === 'approved' && React.createElement(
                        Button,
                        {
                          key: 'certificate',
                          variant: "contained",
                          color: "success",
                          onClick: function() { handleViewCertificate(adoption); }
                        },
                        'View Certificate'
                      ),
                      
                      (adoption.status === 'pending' || adoption.status === 'reviewed') && React.createElement(
                        Button,
                        {
                          key: 'cancel',
                          variant: "outlined",
                          color: "error",
                          onClick: function() { cancelAdoption(adoption.adopt_id); }
                        },
                        'Cancel Application'
                      )
                    ].filter(Boolean)
                  )
                ]
              )
            )
          );
        })
      ),

      // Certificate Dialog
      React.createElement(
        Dialog,
        {
          key: 'certificate-dialog',
          open: certificateDialog,
          onClose: handleCloseCertificate,
          maxWidth: "lg",
          fullWidth: true
        },
        [
          React.createElement(
            DialogTitle,
            { key: 'title' },
            'Adoption Certificate'
          ),
          React.createElement(
            DialogContent,
            { key: 'content' },
            selectedAdoption && React.createElement(AdoptionCertificate, {
              adoption: selectedAdoption
            })
          ),
          React.createElement(
            DialogActions,
            { key: 'actions' },
            React.createElement(
              Button,
              {
                onClick: handleCloseCertificate
              },
              'Close'
            )
          )
        ]
      )
    ]
  );
};

export default MyAdoptions;