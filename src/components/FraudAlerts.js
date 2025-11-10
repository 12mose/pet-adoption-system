import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Alert,
  Box,
  Button,
} from '@mui/material';
import { Warning as WarningIcon } from '@mui/icons-material';

const FraudAlerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchFraudAlerts();
  }, []);

  const fetchFraudAlerts = async () => {
    try {
      const response = await fetch('/api/fraud-alerts.php');
      const data = await response.json();
      setAlerts(data);
    } catch (error) {
      console.error('Failed to fetch fraud alerts:', error);
    }
  };

  const handleResolveAlert = async (alertId) => {
    try {
      const response = await fetch(`/api/fraud-alerts.php?id=${alertId}`, {
        method: 'PUT',
      });

      const result = await response.json();
      
      if (result.success) {
        setAlerts(prev => prev.filter(alert => alert.id !== alertId));
      } else {
        alert('Failed to resolve alert');
      }
    } catch (error) {
      alert('Failed to resolve alert');
    }
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <WarningIcon color="warning" />
          <Typography variant="h6">
            Fraud Detection Alerts
          </Typography>
        </Box>
        
        {alerts.length === 0 ? (
          <Alert severity="info">
            No fraud alerts detected.
          </Alert>
        ) : (
          alerts.map((alert) => (
            <Alert
              key={alert.id}
              severity="warning"
              action={
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => handleResolveAlert(alert.id)}
                >
                  RESOLVE
                </Button>
              }
              sx={{ mb: 1 }}
            >
              {alert.message}
            </Alert>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default FraudAlerts;