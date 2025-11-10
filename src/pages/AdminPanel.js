import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Tab,
  Tabs,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import DataGridTable from '../components/DataGridTable';
import FraudAlerts from '../components/FraudAlerts';

const AdminPanel = () => {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const [users, setUsers] = useState([]);
  const [adoptions, setAdoptions] = useState([]);
  const [broadcastDialog, setBroadcastDialog] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState('');

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
      fetchAdoptions();
    }
  }, [isAdmin]);

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users.php');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const fetchAdoptions = async () => {
    try {
      const response = await fetch('/api/adoptions.php');
      const data = await response.json();
      setAdoptions(data);
    } catch (error) {
      console.error('Failed to fetch adoptions:', error);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleBroadcast = async () => {
    if (!broadcastMessage.trim()) {
      alert('Please enter a message');
      return;
    }

    try {
      const response = await fetch('/api/notifications.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: broadcastMessage,
          type: 'broadcast',
          send_to_all: true,
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        alert('Message broadcasted successfully!');
        setBroadcastDialog(false);
        setBroadcastMessage('');
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert('Failed to broadcast message');
    }
  };

  const userColumns = [
    { field: 'user_id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'role', headerName: 'Role', width: 120 },
    { field: 'created_at', headerName: 'Joined', width: 120 },
  ];

  const adoptionColumns = [
    { field: 'adopt_id', headerName: 'ID', width: 70 },
    { field: 'pet_name', headerName: 'Pet', width: 150 },
    { field: 'adopter_name', headerName: 'Adopter', width: 150 },
    { field: 'applied_at', headerName: 'Applied', width: 120 },
    { field: 'status', headerName: 'Status', width: 120 },
    { field: 'actions', headerName: 'Actions', width: 150 },
  ];

  if (!isAdmin) {
    return React.createElement(
      Alert,
      { severity: "error" },
      'Access denied. Admin privileges required.'
    );
  }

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
            'Admin Panel'
          ),
          React.createElement(
            Button,
            {
              key: 'broadcast',
              variant: "contained",
              onClick: () => setBroadcastDialog(true)
            },
            'Broadcast Message'
          )
        ]
      ),
      React.createElement(
        Box,
        { key: 'tabs-container', sx: { borderBottom: 1, borderColor: 'divider', mb: 3 } },
        React.createElement(
          Tabs,
          {
            value: activeTab,
            onChange: handleTabChange
          },
          [
            React.createElement(Tab, { key: 'users', label: "Users" }),
            React.createElement(Tab, { key: 'adoptions', label: "Adoptions" }),
            React.createElement(Tab, { key: 'fraud', label: "Fraud Detection" })
          ]
        )
      ),
      React.createElement(
        Grid,
        {
          key: 'content-grid',
          container: true,
          spacing: 3
        },
        [
          activeTab === 0 && React.createElement(
            Grid,
            {
              key: 'users-tab',
              item: true,
              xs: 12
            },
            React.createElement(DataGridTable, {
              rows: users,
              columns: userColumns,
              title: "User Management"
            })
          ),
          activeTab === 1 && React.createElement(
            Grid,
            {
              key: 'adoptions-tab',
              item: true,
              xs: 12
            },
            React.createElement(DataGridTable, {
              rows: adoptions,
              columns: adoptionColumns,
              title: "Adoption Management"
            })
          ),
          activeTab === 2 && React.createElement(
            Grid,
            {
              key: 'fraud-tab',
              item: true,
              xs: 12
            },
            React.createElement(FraudAlerts)
          )
        ].filter(Boolean)
      ),
      React.createElement(
        Dialog,
        {
          key: 'broadcast-dialog',
          open: broadcastDialog,
          onClose: () => setBroadcastDialog(false),
          maxWidth: "sm",
          fullWidth: true
        },
        [
          React.createElement(
            DialogTitle,
            { key: 'title' },
            'Broadcast Message to All Users'
          ),
          React.createElement(
            DialogContent,
            { key: 'content' },
            React.createElement(TextField, {
              autoFocus: true,
              margin: "dense",
              label: "Message",
              type: "text",
              fullWidth: true,
              multiline: true,
              rows: 4,
              value: broadcastMessage,
              onChange: (e) => setBroadcastMessage(e.target.value)
            })
          ),
          React.createElement(
            DialogActions,
            { key: 'actions' },
            [
              React.createElement(
                Button,
                {
                  key: 'cancel',
                  onClick: () => setBroadcastDialog(false)
                },
                'Cancel'
              ),
              React.createElement(
                Button,
                {
                  key: 'send',
                  onClick: handleBroadcast,
                  variant: "contained"
                },
                'Send Broadcast'
              )
            ]
          )
        ]
      )
    ]
  );
};

export default AdminPanel;