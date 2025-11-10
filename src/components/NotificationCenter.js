import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
} from '@mui/material';
import { Notifications as NotificationsIcon } from '@mui/icons-material';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/notifications.php');
      const data = await response.json();
      setNotifications(data);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  return React.createElement(
    Card,
    null,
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
            React.createElement(NotificationsIcon, { key: 'icon' }),
            React.createElement(
              Typography,
              {
                key: 'title',
                variant: "h6"
              },
              'Notifications'
            )
          ]
        ),
        notifications.length === 0 ? React.createElement(
          Typography,
          {
            key: 'empty',
            color: "text.secondary"
          },
          'No notifications'
        ) : notifications.map((notification) =>
          React.createElement(
            Paper,
            {
              key: notification.notif_id,
              sx: { p: 2, mb: 1 }
            },
            [
              React.createElement(
                Typography,
                {
                  key: 'message',
                  variant: "body2"
                },
                notification.message
              ),
              React.createElement(
                Typography,
                {
                  key: 'date',
                  variant: "caption",
                  color: "text.secondary"
                },
                new Date(notification.sent_at).toLocaleDateString()
              )
            ]
          )
        )
      ]
    )
  );
};

export default NotificationCenter;