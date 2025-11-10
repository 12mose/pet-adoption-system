import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
} from '@mui/material';
import { PictureAsPdf as PdfIcon } from '@mui/icons-material';

const AdoptionCertificate = ({ adoption }) => {
  const generateCertificate = async () => {
    try {
      const response = await fetch(`/api/generate-certificate.php?adopt_id=${adoption.adopt_id}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `adoption-certificate-${adoption.pet_name}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Certificate generation failed:', error);
      alert('Failed to generate certificate');
    }
  };

  return (
    <Box>
      <Paper
        sx={{ 
          p: 4, 
          textAlign: 'center',
          background: 'linear-gradient(45deg, #f5f5f5 30%, #e8f5e8 90%)',
          border: '2px solid #4caf50'
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ color: '#2e7d32', fontWeight: 'bold' }}
        >
          OFFICIAL ADOPTION CERTIFICATE
        </Typography>
        
        <Typography
          variant="h6"
          gutterBottom
          sx={{ mb: 3 }}
        >
          Pet Adoption and Care Management System
        </Typography>
        
        <Typography variant="body1" gutterBottom>
          This certifies that {adoption.adopter_name}
        </Typography>
        
        <Typography variant="body1" gutterBottom>
          has officially adopted {adoption.pet_name}
        </Typography>
        
        <Typography variant="body1" gutterBottom>
          a {adoption.species} of {adoption.breed} breed
        </Typography>
        
        <Typography
          variant="body1"
          gutterBottom
          sx={{ mt: 3 }}
        >
          On {new Date(adoption.approved_at).toLocaleDateString()}
        </Typography>
        
        <Box
          sx={{ 
            mt: 4, 
            p: 2,
            border: '2px dashed #4caf50',
            display: 'inline-block'
          }}
        >
          <Typography
            variant="body2"
            sx={{ fontStyle: 'italic', whiteSpace: 'pre-line' }}
          >
            Officially Approved\nPet Adoption Platform
          </Typography>
        </Box>
      </Paper>
      
      <Box sx={{ mt: 2, textAlign: 'center' }}>
        <Button
          variant="contained"
          startIcon={<PdfIcon />}
          onClick={generateCertificate}
          size="large"
        >
          Download PDF Certificate
        </Button>
      </Box>
    </Box>
  );
};

export default AdoptionCertificate;