// src/hooks/useTechnologiesApi.js
import { useState, useEffect } from 'react';
import useLocalStorage from './useLocalStorage';

function useTechnologiesApi() {
  const [technologies, setTechnologies] = useLocalStorage('technologies', []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTechnologies = async () => {
    try {
      setLoading(true);
      setError(null);
      // Имитация API запроса
      await new Promise(resolve => setTimeout(resolve, 1000));
      // В реальном приложении здесь был бы fetch к API
    } catch (err) {
      setError('Не удалось загрузить технологии');
    } finally {
      setLoading(false);
    }
  };

  const addTechnology = async (techData) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      const newTech = {
        id: Date.now(),
        ...techData,
        status: 'not-started',
        createdAt: new Date().toISOString(),
      };
      setTechnologies(prev => [...prev, newTech]);
      return newTech;
    } catch (err) {
      throw new Error('Не удалось добавить технологию');
    } finally {
      setLoading(false);
    }
  };

  const updateTechnology = async (id, updates) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setTechnologies(prev =>
        prev.map(tech => (tech.id === id ? { ...tech, ...updates } : tech))
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteTechnology = async (id) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setTechnologies(prev => prev.filter(tech => tech.id !== id));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTechnologies();
  }, []);

  return {
    technologies,
    loading,
    error,
    addTechnology,
    updateTechnology,
    deleteTechnology,
    refetch: fetchTechnologies,
  };
}

export default useTechnologiesApi;