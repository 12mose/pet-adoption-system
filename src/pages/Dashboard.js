import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  Button,
} from '@mui/material';
import {
  Pets as PetsIcon,
  Favorite as FavoriteIcon,
  AttachMoney as MoneyIcon,
  TrendingUp as TrendingIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import NotificationCenter from '../components/NotificationCenter';
import FraudAlerts from '../components/FraudAlerts';

const Dashboard = () => {
  const { user, isAdmin, isNGO, isAdopter } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalPets: 0,
    totalAdoptions: 0,
    totalDonations: 0,
    pendingApplications: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/dashboard.php');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };

  const StatCard = ({ title, value, icon, color }) => {
    return React.createElement(
      Card,
      null,
      React.createElement(
        CardContent,
        null,
        React.createElement(
          Box,
          { sx: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
          [
            React.createElement(
              Box,
              { key: 'text-content' },
              [
                React.createElement(
                  Typography,
                  {
                    key: 'title',
                    color: "textSecondary",
                    gutterBottom: true
                  },
                  title
                ),
                React.createElement(
                  Typography,
                  {
                    key: 'value',
                    variant: "h4",
                    component: "div"
                  },
                  value
                )
              ]
            ),
            React.createElement(
              Box,
              {
                key: 'icon',
                sx: { color: color, fontSize: 40 }
              },
              icon
            )
          ]
        )
      )
    );
  };

  return React.createElement(
    Box,
    null,
    [
      React.createElement(
        Typography,
        {
          key: 'welcome',
          variant: "h4",
          gutterBottom: true
        },
        `Welcome back, ${user?.name}!`
      ),
      React.createElement(
        Grid,
        {
          key: 'dashboard-grid',
          container: true,
          spacing: 3
        },
        [
          React.createElement(
            Grid,
            {
              key: 'pets-stat',
              item: true,
              xs: 12,
              sm: 6,
              md: 3
            },
            React.createElement(StatCard, {
              title: "Available Pets",
              value: stats.totalPets,
              icon: React.createElement(PetsIcon, { fontSize: "inherit" }),
              color: "#1976d2"
            })
          ),
          React.createElement(
            Grid,
            {
              key: 'adoptions-stat',
              item: true,
              xs: 12,
              sm: 6,
              md: 3
            },
            React.createElement(StatCard, {
              title: "Total Adoptions",
              value: stats.totalAdoptions,
              icon: React.createElement(FavoriteIcon, { fontSize: "inherit" }),
              color: "#d32f2f"
            })
          ),
          React.createElement(
            Grid,
            {
              key: 'donations-stat',
              item: true,
              xs: 12,
              sm: 6,
              md: 3
            },
            React.createElement(StatCard, {
              title: "Donations",
              value: `$${stats.totalDonations}`,
              icon: React.createElement(MoneyIcon, { fontSize: "inherit" }),
              color: "#2e7d32"
            })
          ),
          React.createElement(
            Grid,
            {
              key: 'pending-stat',
              item: true,
              xs: 12,
              sm: 6,
              md: 3
            },
            React.createElement(StatCard, {
              title: "Pending Applications",
              value: stats.pendingApplications,
              icon: React.createElement(TrendingIcon, { fontSize: "inherit" }),
              color: "#ed6c02"
            })
          ),
          isAdmin && React.createElement(
            Grid,
            {
              key: 'fraud-alerts',
              item: true,
              xs: 12
            },
            React.createElement(FraudAlerts)
          ),
          React.createElement(
            Grid,
            {
              key: 'notifications',
              item: true,
              xs: 12,
              md: 6
            },
            React.createElement(NotificationCenter)
          ),
          React.createElement(
            Grid,
            {
              key: 'quick-actions',
              item: true,
              xs: 12,
              md: 6
            },
            React.createElement(
              Paper,
              { sx: { p: 3 } },
              [
                React.createElement(
                  Typography,
                  {
                    key: 'title',
                    variant: "h6",
                    gutterBottom: true
                  },
                  'Quick Actions'
                ),
                React.createElement(
                  Box,
                  {
                    key: 'actions',
                    sx: { display: 'flex', flexDirection: 'column', gap: 1 }
                  },
                  [
                    isAdopter && React.createElement(React.Fragment, { key: 'adopter-actions' }, [
                      React.createElement(Button, {
                        key: 'browse-pets',
                        variant: "outlined",
                        onClick: () => navigate('/pets')
                      }, 'Browse Available Pets'),
                      React.createElement(Button, {
                        key: 'my-applications',
                        variant: "outlined",
                        onClick: () => navigate('/my-adoptions')
                      }, 'View My Applications'),
                      React.createElement(Button, {
                        key: 'donate',
                        variant: "outlined",
                        onClick: () => navigate('/donations')
                      }, 'Make a Donation')
                    ]),
                    isAdmin && React.createElement(React.Fragment, { key: 'admin-actions' }, [
                      React.createElement(Button, {
                        key: 'admin-panel',
                        variant: "outlined",
                        onClick: () => navigate('/admin')
                      }, 'Manage System'),
                      React.createElement(Button, {
                        key: 'reports',
                        variant: "outlined",
                        onClick: () => navigate('/reports')
                      }, 'View Reports')
                    ]),
                    isNGO && React.createElement(React.Fragment, { key: 'ngo-actions' }, [
                      React.createElement(Button, {
                        key: 'manage-pets',
                        variant: "outlined",
                        onClick: () => navigate('/pets')
                      }, 'Manage Pets'),
                      React.createElement(Button, {
                        key: 'view-donations',
                        variant: "outlined",
                        onClick: () => navigate('/donations')
                      }, 'View Donations')
                    ])
                  ].flat()
                )
              ]
            )
          )
        ].filter(Boolean)
      )
    ]
  );
};

export default Dashboard;