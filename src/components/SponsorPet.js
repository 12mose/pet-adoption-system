import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material';
import { Favorite as FavoriteIcon } from '@mui/icons-material';

const SponsorPet = ({ pet }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSponsorship = async () => {
    if (!amount || amount <= 0) {
      setMessage('Please enter a valid amount');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/sponsorships.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pet_id: pet.pet_id,
          amount: parseFloat(amount)
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setMessage('Sponsorship submitted successfully!');
        setAmount('');
      } else {
        setMessage(result.message || 'Sponsorship failed');
      }
    } catch (error) {
      setMessage('Sponsorship failed');
    } finally {
      setLoading(false);
    }
  };

  if (!pet) return null;

  return React.createElement(
    Card,
    { sx: { maxWidth: 400, mt: 2 } },
    React.createElement(
      CardContent,
      null,
      [
        React.createElement(
          Box,
          {
            key: 'header',
            sx: { display: 'flex', alignItems: 'center', gap: 1, mb: 2 }
          },
          [
            React.createElement(FavoriteIcon, { key: 'icon', color: "error" }),
            React.createElement(
              Typography,
              {
                key: 'title',
                variant: "h6"
              },
              `Sponsor ${pet.name}`
            )
          ]
        ),
        React.createElement(
          Typography,
          {
            key: 'description',
            variant: "body2",
            color: "text.secondary",
            sx: { mb: 2 }
          },
          `Help ${pet.name} get the care they need. Your sponsorship will cover food, medical care, and shelter.`
        ),
        React.createElement(
          TextField,
          {
            key: 'amount-input',
            fullWidth: true,
            type: "number",
            label: "Sponsorship Amount ($)",
            value: amount,
            onChange: (e) => setAmount(e.target.value),
            sx: { mb: 2 }
          }
        ),
        React.createElement(
          Button,
          {
            key: 'sponsor-button',
            fullWidth: true,
            variant: "contained",
            onClick: handleSponsorship,
            disabled: loading,
            startIcon: React.createElement(FavoriteIcon, null)
          },
          loading ? 'Processing...' : 'Sponsor Now'
        ),
        message && React.createElement(
          Alert,
          {
            key: 'message',
            severity: message.includes('success') ? 'success' : 'error',
            sx: { mt: 2 }
          },
          message
        )
      ]
    )
  );
};

export default SponsorPet;