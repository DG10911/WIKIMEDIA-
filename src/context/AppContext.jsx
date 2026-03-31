import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { mockMedia } from '../services/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true; // Default to dark mode for premium feel
  });

  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    status: 'All',
    sort: 'newest',
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Simulate API fetch
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        setMediaItems(mockMedia);
      } catch (err) {
        setError('Failed to fetch media items');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const updateMediaItem = (id, updates) => {
    setMediaItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates, status: 'Reviewed' } : item
    ));
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const filteredMedia = useMemo(() => {
    return mediaItems
      .filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                             item.uploader.toLowerCase().includes(filters.search.toLowerCase());
        const matchesCategory = filters.category === 'All' || item.category === filters.category;
        const matchesStatus = filters.status === 'All' || item.status === filters.status;
        return matchesSearch && matchesCategory && matchesStatus;
      })
      .sort((a, b) => {
        if (filters.sort === 'newest') return new Date(b.uploadDate) - new Date(a.uploadDate);
        if (filters.sort === 'oldest') return new Date(a.uploadDate) - new Date(b.uploadDate);
        if (filters.sort === 'rating') return b.rating - a.rating;
        if (filters.sort === 'title') return a.title.localeCompare(b.title);
        return 0;
      });
  }, [mediaItems, filters]);

  const value = {
    mediaItems: filteredMedia,
    allMedia: mediaItems, // for analytics
    loading,
    error,
    darkMode,
    toggleDarkMode,
    filters,
    setFilters,
    updateMediaItem,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
