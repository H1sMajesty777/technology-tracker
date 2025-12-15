// src/components/DataImportExport.jsx
import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Alert,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { CloudDownload, CloudUpload, Save, GetApp } from '@mui/icons-material';

function DataImportExport() {
  const [technologies, setTechnologies] = useState([
    { id: 1, title: 'React', category: 'frontend' },
    { id: 2, title: 'Node.js', category: 'backend' },
    { id: 3, title: 'MongoDB', category: 'database' },
  ]);
  const [status, setStatus] = useState('');

  const exportToJSON = () => {
    try {
      const dataStr = JSON.stringify(technologies, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `technologies_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setStatus('Данные экспортированы');
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      setStatus('Ошибка экспорта');
    }
  };

  const importFromJSON = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (Array.isArray(imported)) {
          setTechnologies(imported);
          setStatus(`Импортировано ${imported.length} технологий`);
          setTimeout(() => setStatus(''), 3000);
        } else {
          setStatus('Неверный формат файла');
        }
      } catch (error) {
        setStatus('Ошибка чтения файла');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem('technologies', JSON.stringify(technologies));
      setStatus('Данные сохранены');
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      setStatus('Ошибка сохранения');
    }
  };

  const loadFromLocalStorage = () => {
    try {
      const saved = localStorage.getItem('technologies');
      if (saved) {
        setTechnologies(JSON.parse(saved));
        setStatus('Данные загружены');
        setTimeout(() => setStatus(''), 3000);
      }
    } catch (error) {
      setStatus('Ошибка загрузки');
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {status && (
        <Alert severity="info" onClose={() => setStatus('')}>
          {status}
        </Alert>
      )}

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        <Button
          variant="contained"
          startIcon={<CloudDownload />}
          onClick={exportToJSON}
          disabled={technologies.length === 0}
        >
          Экспорт в JSON
        </Button>

        <Button
          variant="outlined"
          component="label"
          startIcon={<CloudUpload />}
        >
          Импорт из JSON
          <input
            type="file"
            accept=".json"
            onChange={importFromJSON}
            hidden
          />
        </Button>

        <Button
          variant="contained"
          color="secondary"
          startIcon={<Save />}
          onClick={saveToLocalStorage}
          disabled={technologies.length === 0}
        >
          Сохранить
        </Button>

        <Button
          variant="outlined"
          color="secondary"
          startIcon={<GetApp />}
          onClick={loadFromLocalStorage}
        >
          Загрузить
        </Button>
      </Box>

      {technologies.length > 0 && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Текущие данные ({technologies.length})
            </Typography>
            <List dense>
              {technologies.map((tech) => (
                <ListItem key={tech.id}>
                  <ListItemText primary={tech.title} secondary={tech.category} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

export default DataImportExport;