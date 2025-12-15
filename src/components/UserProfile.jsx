// src/components/UserProfile.jsx
import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  CircularProgress,
  Button,
  Alert,
  Box,
} from '@mui/material';
import { Person, Email, Phone, Language } from '@mui/icons-material';

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
      if (!response.ok) throw new Error('Ошибка загрузки');
      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={fetchUser}>
            Повторить
          </Button>
        }
      >
        {error}
      </Alert>
    );
  }

  return (
    <Card>
      <CardContent sx={{ textAlign: 'center' }}>
        <Avatar
          sx={{
            width: 80,
            height: 80,
            margin: '0 auto 16px',
            bgcolor: 'primary.main',
          }}
        >
          <Person fontSize="large" />
        </Avatar>
        <Typography variant="h5" gutterBottom>
          {user?.name}
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Email color="action" />
            <Typography>{user?.email}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Phone color="action" />
            <Typography>{user?.phone}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Language color="action" />
            <Typography>{user?.website}</Typography>
          </Box>
        </Box>
        <Button
          variant="outlined"
          sx={{ mt: 3 }}
          onClick={fetchUser}
        >
          Обновить данные
        </Button>
      </CardContent>
    </Card>
  );
}

export default UserProfile;