import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
} from '@mui/material';
import { Favorite as FavoriteIcon, Edit as EditIcon } from '@mui/icons-material';

const PetCard = ({ pet, onAdopt, onViewReviews, onEdit, canEdit }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'success';
      case 'adopted': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const getHealthColor = (health) => {
    switch (health) {
      case 'excellent': return 'success';
      case 'good': return 'info';
      case 'fair': return 'warning';
      case 'needs_care': return 'error';
      default: return 'default';
    }
  };

  return React.createElement(
    Card,
    { sx: { height: '100%', display: 'flex', flexDirection: 'column' } },
    [
      pet.image && React.createElement(
        CardMedia,
        {
          key: 'image',
          component: "img",
          height: "200",
          image: `/uploads/${pet.image}`,
          alt: pet.name
        }
      ),
      React.createElement(
        CardContent,
        {
          key: 'content',
          sx: { flexGrow: 1 }
        },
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
                  key: 'name',
                  variant: "h6",
                  component: "div"
                },
                pet.name
              ),
              React.createElement(
                Box,
                {
                  key: 'chips',
                  sx: { display: 'flex', flexDirection: 'column', gap: 0.5 }
                },
                [
                  React.createElement(
                    Chip,
                    {
                      key: 'status',
                      label: pet.status.toUpperCase(),
                      color: getStatusColor(pet.status),
                      size: "small"
                    }
                  ),
                  React.createElement(
                    Chip,
                    {
                      key: 'health',
                      label: pet.health_status.replace('_', ' ').toUpperCase(),
                      color: getHealthColor(pet.health_status),
                      size: "small"
                    }
                  )
                ]
              )
            ]
          ),
          React.createElement(
            Typography,
            {
              key: 'species',
              color: "text.secondary",
              gutterBottom: true
            },
            `${pet.species} • ${pet.breed}`
          ),
          React.createElement(
            Typography,
            {
              key: 'details',
              variant: "body2",
              color: "text.secondary",
              gutterBottom: true
            },
            `${pet.age} years • ${pet.gender}`
          ),
          pet.description && React.createElement(
            Typography,
            {
              key: 'description',
              variant: "body2",
              sx: { mb: 2 }
            },
            pet.description
          ),
          React.createElement(
            Box,
            {
              key: 'actions',
              sx: { display: 'flex', gap: 1, mt: 'auto' }
            },
            [
              pet.status === 'available' && React.createElement(
                Button,
                {
                  key: 'adopt',
                  variant: "contained",
                  startIcon: React.createElement(FavoriteIcon, null),
                  onClick: () => onAdopt(pet.pet_id),
                  fullWidth: true
                },
                'Adopt Me'
              ),
              React.createElement(
                Button,
                {
                  key: 'reviews',
                  variant: "outlined",
                  onClick: () => onViewReviews(pet),
                  fullWidth: true
                },
                'View Reviews'
              ),
              canEdit && React.createElement(
                Button,
                {
                  key: 'edit',
                  variant: "outlined",
                  startIcon: React.createElement(EditIcon, null),
                  onClick: () => onEdit(pet),
                  sx: { minWidth: 'auto' }
                }
              )
            ].filter(Boolean)
          )
        ]
      )
    ]
  );
};

export default PetCard;