import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Paper, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Pagination, 
  Stack, 
  Chip, 
  Button, 
  Divider,
  Alert,
  IconButton,
  Tooltip
} from '@mui/material';
import { 
  FilterList as FilterIcon, 
  SwapVert as SortIcon, 
  Refresh as RefreshIcon,
  GridView as GridIcon,
  List as ListIcon
} from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import MediaCard from '../components/MediaCard';

const Dashboard = () => {
  const { mediaItems, loading, error, filters, setFilters } = useApp();
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const handleFilterChange = (field) => (event) => {
    setFilters({ ...filters, [field]: event.target.value });
    setPage(1); // Reset to first page on filter change
  };

  const categories = ['All', 'Landscape', 'Culture', 'Wildlife', 'Architecture', 'Urban'];
  const statuses = ['All', 'Pending', 'Reviewed'];

  const paginatedItems = mediaItems.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  if (error) return (
    <Box sx={{ mt: 4, textAlign: 'center' }}>
      <Alert severity="error">{error}</Alert>
    </Box>
  );

  return (
    <Box sx={{ 
      maxWidth: 1600, 
      margin: '0 auto', 
      animation: 'fadeIn 0.5s ease-in-out',
      '@keyframes fadeIn': {
        from: { opacity: 0, transform: 'translateY(10px)' },
        to: { opacity: 1, transform: 'translateY(0)' }
      }
    }}>
      <Paper sx={{ p: 2, mb: 3, display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterIcon color="primary" />
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Filters</Typography>
        </Box>
        
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Category</InputLabel>
          <Select value={filters.category} label="Category" onChange={handleFilterChange('category')}>
            {categories.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select value={filters.status} label="Status" onChange={handleFilterChange('status')}>
            {statuses.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </Select>
        </FormControl>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <SortIcon color="primary" />
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Sort</Typography>
        </Box>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Sort By</InputLabel>
          <Select value={filters.sort} label="Sort By" onChange={handleFilterChange('sort')}>
            <MenuItem value="newest">Newest First</MenuItem>
            <MenuItem value="oldest">Oldest First</MenuItem>
            <MenuItem value="rating">Highest Rating</MenuItem>
            <MenuItem value="title">Title (A-Z)</MenuItem>
          </Select>
        </FormControl>

        <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="Grid View">
            <IconButton color={viewMode === 'grid' ? 'primary' : 'default'} onClick={() => setViewMode('grid')}>
              <GridIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="List View">
            <IconButton color={viewMode === 'list' ? 'primary' : 'default'} onClick={() => setViewMode('list')}>
              <ListIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Paper>

      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" color="text.primary">
          Media Assets <Typography component="span" variant="h6" color="text.secondary">({mediaItems.length})</Typography>
        </Typography>
        <Chip 
          icon={<RefreshIcon />} 
          label="Refresh Data" 
          onClick={() => window.location.reload()} 
          clickable 
          variant="outlined" 
          size="small"
        />
      </Box>

      {mediaItems.length === 0 && !loading ? (
        <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'background.paper' }}>
          <Typography variant="h6" color="text.secondary">No media items found matching your filters.</Typography>
          <Button sx={{ mt: 2 }} variant="text" onClick={() => setFilters({ search: '', category: 'All', status: 'All', sort: 'newest' })}>
            Clear all filters
          </Button>
        </Paper>
      ) : (
        <>
          <Grid container spacing={3}>
            {loading ? Array.from(new Array(6)).map((_, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <MediaCard loading={true} />
              </Grid>
            )) : paginatedItems.map(item => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <MediaCard item={item} loading={false} />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ mt: 5, display: 'flex', justifyContent: 'center' }}>
            <Pagination 
              count={Math.ceil(mediaItems.length / itemsPerPage)} 
              page={page} 
              onChange={(_, value) => setPage(value)} 
              color="primary"
              size="large"
            />
          </Box>
        </>
      )}
    </Box>
  );
};

export default Dashboard;
