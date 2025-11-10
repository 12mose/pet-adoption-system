import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Alert,
  Fab,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import PetCard from '../components/PetCard';
import ReviewSystem from '../components/ReviewSystem';
import SponsorPet from '../components/SponsorPet';
import { validateForm } from '../utils/validations';

const Pets = () => {
  const { user, isAdmin, isNGO } = useAuth();
  const [pets, setPets] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);
  const [showReviews, setShowReviews] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    gender: '',
    health_status: '',
    status: 'available',
    description: '',
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      const response = await fetch('/api/pets.php');
      const data = await response.json();
      setPets(data);
    } catch (error) {
      console.error('Failed to fetch pets:', error);
    }
  };

  const handleOpenDialog = (pet = null) => {
    if (pet) {
      setFormData(pet);
      setSelectedPet(pet);
    } else {
      setFormData({
        name: '',
        species: '',
        breed: '',
        age: '',
        gender: '',
        health_status: '',
        status: 'available',
        description: '',
      });
      setSelectedPet(null);
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedPet(null);
    setImage(null);
    setImagePreview('');
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validationErrors = validateForm({ image: file });
      if (validationErrors.image) {
        setErrors(prev => ({ ...prev, image: validationErrors.image }));
        return;
      }
      
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setErrors(prev => ({ ...prev, image: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const submitData = new FormData();
    Object.keys(formData).forEach(key => {
      submitData.append(key, formData[key]);
    });
    if (image) {
      submitData.append('image', image);
    }

    try {
      const url = selectedPet ? `/api/pets.php?id=${selectedPet.pet_id}` : '/api/pets.php';
      const method = selectedPet ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        body: submitData,
      });

      const result = await response.json();
      
      if (result.success) {
        handleCloseDialog();
        fetchPets();
      } else {
        setErrors({ submit: result.message });
      }
    } catch (error) {
      setErrors({ submit: 'Operation failed' });
    }
  };

  const handleAdopt = async (petId) => {
    try {
      const response = await fetch('/api/adoptions.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pet_id: petId }),
      });

      const result = await response.json();
      
      if (result.success) {
        alert('Adoption application submitted successfully!');
        fetchPets();
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert('Failed to submit adoption application');
    }
  };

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
            'Available Pets'
          ),
          (isAdmin || isNGO) && React.createElement(
            Fab,
            {
              key: 'add-button',
              color: "primary",
              onClick: () => handleOpenDialog()
            },
            React.createElement(AddIcon, null)
          )
        ]
      ),
      React.createElement(
        Grid,
        {
          key: 'pets-grid',
          container: true,
          spacing: 3
        },
        pets.map((pet) =>
          React.createElement(
            Grid,
            {
              key: pet.pet_id,
              item: true,
              xs: 12,
              sm: 6,
              md: 4
            },
            React.createElement(PetCard, {
              pet: pet,
              onAdopt: handleAdopt,
              onViewReviews: () => {
                setSelectedPet(pet);
                setShowReviews(true);
              },
              onEdit: () => handleOpenDialog(pet),
              canEdit: isAdmin || isNGO
            })
          )
        )
      ),
      React.createElement(
        Dialog,
        {
          key: 'pet-dialog',
          open: openDialog,
          onClose: handleCloseDialog,
          maxWidth: "md",
          fullWidth: true
        },
        [
          React.createElement(
            DialogTitle,
            { key: 'title' },
            selectedPet ? 'Edit Pet' : 'Add New Pet'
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
                          key: 'name-field',
                          item: true,
                          xs: 12,
                          sm: 6
                        },
                        React.createElement(TextField, {
                          required: true,
                          fullWidth: true,
                          name: "name",
                          label: "Pet Name",
                          value: formData.name,
                          onChange: handleChange,
                          error: !!errors.name,
                          helperText: errors.name
                        })
                      ),
                      React.createElement(
                        Grid,
                        {
                          key: 'species-field',
                          item: true,
                          xs: 12,
                          sm: 6
                        },
                        React.createElement(TextField, {
                          required: true,
                          fullWidth: true,
                          select: true,
                          name: "species",
                          label: "Species",
                          value: formData.species,
                          onChange: handleChange,
                          error: !!errors.species,
                          helperText: errors.species
                        }, [
                          React.createElement(MenuItem, { key: 'dog', value: "dog" }, 'Dog'),
                          React.createElement(MenuItem, { key: 'cat', value: "cat" }, 'Cat'),
                          React.createElement(MenuItem, { key: 'bird', value: "bird" }, 'Bird'),
                          React.createElement(MenuItem, { key: 'rabbit', value: "rabbit" }, 'Rabbit'),
                          React.createElement(MenuItem, { key: 'other', value: "other" }, 'Other')
                        ])
                      ),
                      React.createElement(
                        Grid,
                        {
                          key: 'breed-field',
                          item: true,
                          xs: 12,
                          sm: 6
                        },
                        React.createElement(TextField, {
                          required: true,
                          fullWidth: true,
                          name: "breed",
                          label: "Breed",
                          value: formData.breed,
                          onChange: handleChange,
                          error: !!errors.breed,
                          helperText: errors.breed
                        })
                      ),
                      React.createElement(
                        Grid,
                        {
                          key: 'age-field',
                          item: true,
                          xs: 12,
                          sm: 6
                        },
                        React.createElement(TextField, {
                          required: true,
                          fullWidth: true,
                          name: "age",
                          label: "Age (years)",
                          type: "number",
                          value: formData.age,
                          onChange: handleChange,
                          error: !!errors.age,
                          helperText: errors.age
                        })
                      ),
                      React.createElement(
                        Grid,
                        {
                          key: 'gender-field',
                          item: true,
                          xs: 12,
                          sm: 6
                        },
                        React.createElement(TextField, {
                          required: true,
                          fullWidth: true,
                          select: true,
                          name: "gender",
                          label: "Gender",
                          value: formData.gender,
                          onChange: handleChange
                        }, [
                          React.createElement(MenuItem, { key: 'male', value: "male" }, 'Male'),
                          React.createElement(MenuItem, { key: 'female', value: "female" }, 'Female')
                        ])
                      ),
                      React.createElement(
                        Grid,
                        {
                          key: 'health-field',
                          item: true,
                          xs: 12,
                          sm: 6
                        },
                        React.createElement(TextField, {
                          required: true,
                          fullWidth: true,
                          select: true,
                          name: "health_status",
                          label: "Health Status",
                          value: formData.health_status,
                          onChange: handleChange
                        }, [
                          React.createElement(MenuItem, { key: 'excellent', value: "excellent" }, 'Excellent'),
                          React.createElement(MenuItem, { key: 'good', value: "good" }, 'Good'),
                          React.createElement(MenuItem, { key: 'fair', value: "fair" }, 'Fair'),
                          React.createElement(MenuItem, { key: 'needs_care', value: "needs_care" }, 'Needs Care')
                        ])
                      ),
                      React.createElement(
                        Grid,
                        {
                          key: 'description-field',
                          item: true,
                          xs: 12
                        },
                        React.createElement(TextField, {
                          fullWidth: true,
                          multiline: true,
                          rows: 3,
                          name: "description",
                          label: "Description",
                          value: formData.description,
                          onChange: handleChange
                        })
                      ),
                      React.createElement(
                        Grid,
                        {
                          key: 'image-field',
                          item: true,
                          xs: 12
                        },
                        [
                          React.createElement(Button, {
                            key: 'upload-btn',
                            variant: "outlined",
                            component: "label"
                          }, [
                            'Upload Image',
                            React.createElement('input', {
                              key: 'file-input',
                              type: "file",
                              hidden: true,
                              accept: "image/jpeg,image/png",
                              onChange: handleImageChange
                            })
                          ]),
                          errors.image && React.createElement(
                            Typography,
                            {
                              key: 'image-error',
                              color: "error",
                              variant: "caption"
                            },
                            errors.image
                          ),
                          imagePreview && React.createElement(
                            Box,
                            {
                              key: 'image-preview',
                              sx: { mt: 2 }
                            },
                            React.createElement('img', {
                              src: imagePreview,
                              alt: "Preview",
                              style: { maxWidth: '200px', maxHeight: '200px' }
                            })
                          )
                        ]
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
                    selectedPet ? 'Update' : 'Add', ' Pet'
                  )
                ]
              )
            ]
          )
        ]
      ),
      React.createElement(
        Dialog,
        {
          key: 'reviews-dialog',
          open: showReviews,
          onClose: () => setShowReviews(false),
          maxWidth: "md",
          fullWidth: true
        },
        [
          React.createElement(
            DialogTitle,
            { key: 'title' },
            `Reviews for ${selectedPet?.name}`
          ),
          React.createElement(
            DialogContent,
            { key: 'content' },
            [
              selectedPet && React.createElement(ReviewSystem, {
                key: 'review-system',
                petId: selectedPet.pet_id
              }),
              React.createElement(SponsorPet, {
                key: 'sponsor-pet',
                pet: selectedPet
              })
            ]
          ),
          React.createElement(
            DialogActions,
            { key: 'actions' },
            React.createElement(
              Button,
              {
                onClick: () => setShowReviews(false)
              },
              'Close'
            )
          )
        ]
      )
    ]
  );
};

export default Pets;