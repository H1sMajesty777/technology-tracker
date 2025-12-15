// src/App.jsx
import { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

import theme from './theme';
import Dashboard from './components/Dashboard';
import TechnologyForm from './components/TechnologyForm';
import DataImportExport from './components/DataImportExport';
import UserProfile from './components/UserProfile';
import ProductSearch from './components/ProductSearch';
import useTechnologiesApi from './hooks/useTechnologiesApi';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'info' });
  const [showForm, setShowForm] = useState(false);
  const [editingTech, setEditingTech] = useState(null);

  const { technologies, loading, error, addTechnology, updateTechnology, deleteTechnology } = useTechnologiesApi();

  const appTheme = createTheme({
    ...theme,
    palette: {
      ...theme.palette,
      mode: darkMode ? 'dark' : 'light',
    },
  });

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
    showNotification('Тема изменена', 'success');
  };

  const showNotification = (message, severity = 'info') => {
    setNotification({ open: true, message, severity });
  };

  const handleCloseNotification = () => {
    setNotification({ ...notification, open: false });
  };

  const handleAddTechnology = (techData) => {
    addTechnology(techData);
    setShowForm(false);
    showNotification('Технология добавлена', 'success');
  };

  const handleUpdateTechnology = (techData) => {
    updateTechnology(editingTech.id, techData);
    setEditingTech(null);
    showNotification('Технология обновлена', 'success');
  };

  const handleDeleteTechnology = (id) => {
    deleteTechnology(id);
    showNotification('Технология удалена', 'warning');
  };

  const handleEditTechnology = (tech) => {
    setEditingTech(tech);
    setShowForm(true);
  };

  if (loading) {
    return (
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <Typography>Загрузка...</Typography>
        </Container>
      </ThemeProvider>
    );
  }

  if (error) {
    return (
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        <Container sx={{ mt: 4 }}>
          <Alert severity="error">{error}</Alert>
        </Container>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h1" component="h1" sx={{ color: 'primary.main' }}>
            🚀 Трекер изучения технологий
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <button onClick={toggleTheme} style={{ padding: '8px 16px', borderRadius: '4px', border: '1px solid #ccc' }}>
              {darkMode ? '☀️ Светлая тема' : '🌙 Темная тема'}
            </button>
            <button onClick={() => setShowForm(true)} style={{ padding: '8px 16px', borderRadius: '4px', background: '#1976d2', color: 'white', border: 'none' }}>
              ➕ Добавить технологию
            </button>
          </Box>
        </Box>

        {showForm && (
          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" gutterBottom>
              {editingTech ? 'Редактирование технологии' : 'Добавление новой технологии'}
            </Typography>
            <TechnologyForm
              initialData={editingTech || {}}
              onSave={editingTech ? handleUpdateTechnology : handleAddTechnology}
              onCancel={() => {
                setShowForm(false);
                setEditingTech(null);
              }}
            />
          </Paper>
        )}

        <Dashboard 
          technologies={technologies}
          onEdit={handleEditTechnology}
          onDelete={handleDeleteTechnology}
        />

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mt: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              📊 Импорт/Экспорт данных
            </Typography>
            <DataImportExport />
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              👤 Профиль пользователя
            </Typography>
            <UserProfile />
          </Paper>
        </Box>

        <Paper sx={{ p: 3, mt: 4 }}>
          <Typography variant="h5" gutterBottom>
            🔍 Поиск продуктов
          </Typography>
          <ProductSearch />
        </Paper>

        <Snackbar
          open={notification.open}
          autoHideDuration={3000}
          onClose={handleCloseNotification}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert onClose={handleCloseNotification} severity={notification.severity} variant="filled">
            {notification.message}
          </Alert>
        </Snackbar>
      </Container>
    </ThemeProvider>
  );
}

export default App;

import { createTheme } from '@mui/material/styles';