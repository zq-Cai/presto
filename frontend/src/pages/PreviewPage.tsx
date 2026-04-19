import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import useStore from '../hooks/useStore';
import useKeyboardNav from '../hooks/useKeyboardNav';
import SlideCanvas from '../components/slide/SlideCanvas';
import { DEFAULT_BACKGROUND } from '../utils/defaults';

const PreviewPage = (): React.ReactElement => {
  const { id, slide: slideParam } = useParams<{ id: string; slide: string }>();
  const navigate = useNavigate();
  const { store, loading } = useStore();

  const slideIndex = Math.max(0, parseInt(slideParam ?? '1', 10) - 1);
  const presentation = id ? store?.presentations[id] : undefined;
  const slides = presentation?.slides ?? [];

  const handlePrev = (): void => {
    if (slideIndex > 0) {
      navigate(`/preview/${id ?? ''}/${slideIndex}`, { replace: true });
    }
  };

  const handleNext = (): void => {
    if (slideIndex < slides.length - 1) {
      navigate(`/preview/${id ?? ''}/${slideIndex + 2}`, { replace: true });
    }
  };

  useKeyboardNav(handlePrev, handleNext);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: 'black' }}>
        <CircularProgress sx={{ color: 'white' }} />
      </Box>
    );
  }

  if (!presentation || !slides[slideIndex]) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: 'black' }}>
        <Typography color="white">Presentation not found.</Typography>
      </Box>
    );
  }

  const currentSlide = slides[slideIndex];
  const defaultBg = presentation.defaultBackground ?? DEFAULT_BACKGROUND;

  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        bgcolor: 'black',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '100vw',
          maxHeight: '100vh',
          aspectRatio: '2 / 1',
          position: 'relative',
        }}
      >
        <SlideCanvas
          slide={currentSlide}
          slideNumber={slideIndex + 1}
          defaultBackground={defaultBg}
          isPreview
        />

        {slides.length > 1 && (
          <>
            <IconButton
              onClick={handlePrev}
              disabled={slideIndex === 0}
              aria-label="Previous slide"
              data-testid="preview-prev-btn"
              sx={{
                position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
                bgcolor: 'rgba(255,255,255,0.8)', '&:hover': { bgcolor: 'white' },
                '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,0.2)', opacity: 0.5 }, zIndex: 10,
              }}
            >
              <ArrowBackIosNewIcon />
            </IconButton>
            <IconButton
              onClick={handleNext}
              disabled={slideIndex === slides.length - 1}
              aria-label="Next slide"
              data-testid="preview-next-btn"
              sx={{
                position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
                bgcolor: 'rgba(255,255,255,0.8)', '&:hover': { bgcolor: 'white' },
                '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,0.2)', opacity: 0.5 }, zIndex: 10,
              }}
            >
              <ArrowForwardIosIcon />
            </IconButton>
          </>
        )}
      </Box>

      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', mt: 1 }} aria-live="polite">
        {slideIndex + 1} / {slides.length}
      </Typography>
    </Box>
  );
};

export default PreviewPage;
