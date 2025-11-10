import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Badge,
} from '@mui/material';
import {
  Brightness4 as MoonIcon,
  Brightness7 as SunIcon,
  Notifications as NotificationsIcon,
  AccountCircle,
  Pets as PetsIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = ({ toggleColorMode, mode }) => {
  const { user, logout, isAdmin, isNGO, isAdopter } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/login');
  };

  const handleNotificationClick = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchor(null);
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <PetsIcon sx={{ mr: 2 }} />
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, cursor: 'pointer' }}
          onClick={() => navigate('/dashboard')}
        >
          Pet Adoption Platform
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {user ? (
            <>
              {isAdmin && (
                <>
                  <Button color="inherit" onClick={() => navigate('/admin')}>
                    Admin Panel
                  </Button>
                  <Button color="inherit" onClick={() => navigate('/pets')}>
                    Manage Pets
                  </Button>
                  <Button color="inherit" onClick={() => navigate('/reports')}>
                    Reports
                  </Button>
                </>
              )}
              {isNGO && (
                <>
                  <Button color="inherit" onClick={() => navigate('/pets')}>
                    Pets
                  </Button>
                  <Button color="inherit" onClick={() => navigate('/donations')}>
                    Donations
                  </Button>
                </>
              )}
              {isAdopter && (
                <>
                  <Button color="inherit" onClick={() => navigate('/pets')}>
                    Browse Pets
                  </Button>
                  <Button color="inherit" onClick={() => navigate('/my-adoptions')}>
                    My Applications
                  </Button>
                  <Button color="inherit" onClick={() => navigate('/donations')}>
                    Donate
                  </Button>
                </>
              )}
              
              <Button color="inherit" onClick={() => navigate('/dashboard')}>
                Dashboard
              </Button>
              
              <IconButton color="inherit" onClick={handleNotificationClick}>
                <Badge badgeContent={4} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
              
              <IconButton color="inherit" onClick={toggleColorMode}>
                {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
              </IconButton>
              
              <IconButton color="inherit" onClick={handleMenu}>
                <AccountCircle />
              </IconButton>
              
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={() => { handleClose(); navigate('/profile'); }}>
                  Profile
                </MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
              
              <Menu
                anchorEl={notificationAnchor}
                open={Boolean(notificationAnchor)}
                onClose={handleNotificationClose}
              >
                <MenuItem onClick={handleNotificationClose}>
                  Your adoption application for Max was approved!
                </MenuItem>
                <MenuItem onClick={handleNotificationClose}>
                  Vaccination reminder for Luna in 2 weeks
                </MenuItem>
                <MenuItem onClick={handleNotificationClose}>
                  New pets available for adoption
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button color="inherit" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button color="inherit" onClick={() => navigate('/register')}>
                Register
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;