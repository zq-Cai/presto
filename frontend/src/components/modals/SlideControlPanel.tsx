import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
import type { Slide, BackgroundDef } from '../../types/store';
import SlideCanvas from '../slide/SlideCanvas';

interface Props {
  open: boolean;
  slides: Slide[];
  currentSlideIndex: number;
  defaultBackground: BackgroundDef;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const SlideControlPanel = ({
  open,
  slides,
  currentSlideIndex,
  defaultBackground,
  onClose,
  onNavigate,
}: Props): React.ReactElement => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="slide-panel-title">
    <DialogTitle id="slide-panel-title">Slides</DialogTitle>
    <DialogContent>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          maxHeight: '60vh',
          overflowY: 'auto',
        }}
      >
        {slides.map((slide, idx) => (
          <Card
            key={slide.id}
            variant="outlined"
            sx={{ border: idx === currentSlideIndex ? '2px solid primary.main' : undefined }}
          >
            <CardActionArea
              onClick={() => { onNavigate(idx); onClose(); }}
              aria-label={`Go to Slide ${idx + 1}`}
            >
              <Box sx={{ p: 1 }}>
                <Typography variant="caption" fontWeight="bold">
                  Slide {idx + 1}
                </Typography>
                <Box sx={{ mt: 0.5, pointerEvents: 'none' }}>
                  <SlideCanvas
                    slide={slide}
                    slideNumber={idx + 1}
                    defaultBackground={defaultBackground}
                    isPreview
                  />
                </Box>
              </Box>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Close</Button>
    </DialogActions>
  </Dialog>
);

export default SlideControlPanel;
