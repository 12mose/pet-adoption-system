import React from 'react';
import { Outlet } from 'react-router-dom';
import { Container, Box } from '@mui/material';

const MainLayout = () => {
  return React.createElement(
    Container,
    { maxWidth: "xl" },
    React.createElement(
      Box,
      { sx: { py: 3 } },
      React.createElement(Outlet, null)
    )
  );
};

export default MainLayout;