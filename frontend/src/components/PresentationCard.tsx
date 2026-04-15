import React from 'react';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { Presentation } from '../types/store';

interface PresentationCardProps {
  presentation: Presentation;
  onClick: () => void;
}

const PresentationCard = ({ presentation, onClick }: PresentationCardProps): React.ReactElement => {
  const slideCount = presentation.slides.length;

  return (
    <Card
      sx={{ width: '100%', minWidth: 100 }}
      aria-label={`Presentation: ${presentation.name}`}
    >
      <CardActionArea onClick={onClick}>
        <Box
          sx={{
            width: '100%',
            aspectRatio: '2 / 1',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {presentation.thumbnail ? (
            <Box
              component="img"
              src={presentation.thumbnail}
              alt={`${presentation.name} thumbnail`}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          ) : (
            <Box
              sx={{
                width: '100%',
                height: '100%',
                backgroundColor: '#d0d0d0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="No thumbnail"
            />
          )}
        </Box>
        <Box sx={{ p: 1.5 }}>
          <Typography
            variant="subtitle1"
            fontWeight="bold"
            noWrap
            title={presentation.name}
          >
            {presentation.name}
          </Typography>
          {presentation.description && (
            <Typography
              variant="body2"
              color="text.secondary"
              noWrap
              title={presentation.description}
            >
              {presentation.description}
            </Typography>
          )}
          <Typography variant="caption" color="text.secondary">
            {slideCount} slide{slideCount !== 1 ? 's' : ''}
          </Typography>
        </Box>
      </CardActionArea>
    </Card>
  );
};

export default PresentationCard;
