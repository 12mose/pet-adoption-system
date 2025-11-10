import React from 'react';
import { Alert } from '@mui/material';

const FormValidator = ({ errors }) => {
  if (!errors || Object.keys(errors).length === 0) {
    return null;
  }

  return (
    <Alert severity="error">
      {Object.values(errors).map((error, index) => (
        <div key={index}>{error}</div>
      ))}
    </Alert>
  );
};

export default FormValidator;