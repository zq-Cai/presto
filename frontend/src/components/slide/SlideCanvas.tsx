import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { Slide, SlideElement as SlideElementType, BackgroundDef } from '../../types/store';
import { backgroundToCss } from '../../utils/backgroundUtils';
import SlideElement from './SlideElement';

interface Props {
  slide: Slide;
  slideNumber: number;
  defaultBackground: BackgroundDef;
  isPreview: boolean;
  onDoubleClick?: (el: SlideElementType) => void;
  onDeleteElement?: (id: string) => void;
}

const NOOP_DOUBLE_CLICK = (_el: SlideElementType): void => undefined;
const NOOP_DELETE = (_id: string): void => undefined;

const SlideCanvas = ({
  slide,
  slideNumber,
  defaultBackground,
  isPreview,
  onDoubleClick = NOOP_DOUBLE_CLICK,
  onDeleteElement = NOOP_DELETE,
}: Props): React.ReactElement => {
  const bg = slide.background ?? defaultBackground;
  const bgStyle = backgroundToCss(bg);

  const sortedElements = [...slide.elements].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <Box
      sx={{
        width: '100%',
        aspectRatio: '2 / 1',
        position: 'relative',
        overflow: 'hidden',
        ...bgStyle,
      }}
      aria-label={`Slide ${slideNumber}`}
    >
      {sortedElements.map((el) => (
        <SlideElement
          key={el.id}
          element={el}
          isPreview={isPreview}
          onDoubleClick={onDoubleClick}
          onDelete={onDeleteElement}
        />
      ))}
      <Typography
        variant="caption"
        sx={{
          position: 'absolute',
          bottom: 8,
          left: 8,
          color: 'rgba(0,0,0,0.5)',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
        aria-label={`Slide number ${slideNumber}`}
      >
        {slideNumber}
      </Typography>
    </Box>
  );
};

export default SlideCanvas;
