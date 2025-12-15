// src/components/TechnologyForm.jsx
import { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  FormHelperText,
} from '@mui/material';
import { Add as AddIcon, Remove as RemoveIcon } from '@mui/icons-material';

function TechnologyForm({ initialData = {}, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    category: initialData.category || 'frontend',
    difficulty: initialData.difficulty || 'beginner',
    deadline: initialData.deadline || '',
    resources: initialData.resources || [''],
  });

  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Название обязательно';
    } else if (formData.title.trim().length < 2) {
      newErrors.title = 'Минимум 2 символа';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Описание обязательно';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Минимум 10 символов';
    }

    if (formData.deadline) {
      const deadlineDate = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (deadlineDate < today) {
        newErrors.deadline = 'Дедлайн не может быть в прошлом';
      }
    }

    formData.resources.forEach((resource, index) => {
      if (resource && !isValidUrl(resource)) {
        newErrors[`resource_${index}`] = 'Введите корректный URL';
      }
    });

    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  useEffect(() => {
    validateForm();
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleResourceChange = (index, value) => {
    const newResources = [...formData.resources];
    newResources[index] = value;
    setFormData(prev => ({ ...prev, resources: newResources }));
  };

  const addResourceField = () => {
    setFormData(prev => ({
      ...prev,
      resources: [...prev.resources, ''],
    }));
  };

  const removeResourceField = (index) => {
    if (formData.resources.length > 1) {
      const newResources = formData.resources.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, resources: newResources }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      const cleanedData = {
        ...formData,
        resources: formData.resources.filter(resource => resource.trim() !== ''),
      };
      onSave(cleanedData);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <TextField
        label="Название технологии *"
        name="title"
        value={formData.title}
        onChange={handleChange}
        error={!!errors.title}
        helperText={errors.title}
        fullWidth
        required
      />

      <TextField
        label="Описание *"
        name="description"
        value={formData.description}
        onChange={handleChange}
        error={!!errors.description}
        helperText={errors.description}
        multiline
        rows={4}
        fullWidth
        required
      />

      <FormControl fullWidth>
        <InputLabel>Категория</InputLabel>
        <Select
          name="category"
          value={formData.category}
          label="Категория"
          onChange={handleChange}
        >
          <MenuItem value="frontend">Frontend</MenuItem>
          <MenuItem value="backend">Backend</MenuItem>
          <MenuItem value="database">Базы данных</MenuItem>
          <MenuItem value="devops">DevOps</MenuItem>
          <MenuItem value="other">Другое</MenuItem>
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <InputLabel>Сложность</InputLabel>
        <Select
          name="difficulty"
          value={formData.difficulty}
          label="Сложность"
          onChange={handleChange}
        >
          <MenuItem value="beginner">Начальный</MenuItem>
          <MenuItem value="intermediate">Средний</MenuItem>
          <MenuItem value="advanced">Продвинутый</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label="Дедлайн"
        name="deadline"
        type="date"
        value={formData.deadline}
        onChange={handleChange}
        error={!!errors.deadline}
        helperText={errors.deadline}
        InputLabelProps={{ shrink: true }}
        fullWidth
      />

      <Box>
        <InputLabel>Ресурсы для изучения</InputLabel>
        {formData.resources.map((resource, index) => (
          <Box key={index} sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'flex-start' }}>
            <TextField
              fullWidth
              value={resource}
              onChange={(e) => handleResourceChange(index, e.target.value)}
              placeholder="https://example.com"
              error={!!errors[`resource_${index}`]}
              helperText={errors[`resource_${index}`]}
            />
            {formData.resources.length > 1 && (
              <IconButton onClick={() => removeResourceField(index)} color="error">
                <RemoveIcon />
              </IconButton>
            )}
          </Box>
        ))}
        <Button startIcon={<AddIcon />} onClick={addResourceField} variant="outlined">
          Добавить ресурс
        </Button>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button onClick={onCancel} variant="outlined">
          Отмена
        </Button>
        <Button type="submit" variant="contained" disabled={!isFormValid}>
          Сохранить
        </Button>
      </Box>
    </Box>
  );
}

export default TechnologyForm;