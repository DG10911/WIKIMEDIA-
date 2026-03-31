import React from 'react';
import { Card, CardMedia, CardContent, Typography, CardActions, Button, Chip, Box, Rating, Skeleton } from '@mui/material';
import { Link } from 'react-router-dom';
import { Visibility as ViewIcon, RateReview as ReviewIcon } from '@mui/icons-material';

const MediaCard = ({ item, loading }) => {
  if (loading) {
    return (
      <Card sx={{ maxWidth: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Skeleton variant="rectangular" height={180} />
        <CardContent sx={{ flexGrow: 1 }}>
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="60%" />
        </CardContent>
      </Card>
    );
  }

  const { id, title, uploader, thumbnail, category, status, rating } = item;

  return (
    <Card 
      sx={{ 
        maxWidth: '100%', 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: (theme) => theme.palette.mode === 'dark' 
            ? '0 20px 25px -5px rgba(0,0,0,0.5)' 
            : '0 20px 25px -5px rgba(0,0,0,0.1)',
        }
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="180"
          image={thumbnail}
          alt={title}
          sx={{ objectFit: 'cover' }}
        />
        <Chip 
          label={status} 
          size="small" 
          color={status === 'Reviewed' ? 'success' : 'warning'}
          sx={{ 
            position: 'absolute', 
            top: 10, 
            right: 10, 
            fontWeight: 700, 
            textTransform: 'uppercase',
            fontSize: '0.65rem'
          }}
        />
      </Box>
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
          {category}
        </Typography>
        <Typography variant="h6" component="div" sx={{ 
          fontSize: '1rem', 
          fontWeight: 600, 
          mt: 0.5, 
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          lineHeight: 1.3
        }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Uploaded by: <strong>{uploader}</strong>
        </Typography>
        {status === 'Reviewed' && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1.5 }}>
            <Rating value={rating} precision={0.5} size="small" readOnly />
            <Typography variant="caption" sx={{ ml: 1, fontWeight: 600 }}>({rating})</Typography>
          </Box>
        )}
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button 
          fullWidth
          variant="contained" 
          component={Link} 
          to={`/evaluate/${id}`}
          startIcon={status === 'Reviewed' ? <ViewIcon /> : <ReviewIcon />}
          sx={{ 
            bgcolor: status === 'Reviewed' ? 'action.hover' : 'primary.main',
            color: status === 'Reviewed' ? 'text.primary' : 'white',
            '&:hover': {
              bgcolor: status === 'Reviewed' ? 'action.selected' : 'primary.dark',
            }
          }}
        >
          {status === 'Reviewed' ? 'View Details' : 'Evaluate'}
        </Button>
      </CardActions>
    </Card>
  );
};

export default MediaCard;
