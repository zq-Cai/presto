import type { BackgroundDef } from '../types/store';
import type React from 'react';

export const backgroundToCss = (bg: BackgroundDef): React.CSSProperties => {
  switch (bg.type) {
  case 'solid':
    return { backgroundColor: bg.colour };
  case 'gradient':
    return {
      background: `linear-gradient(${bg.direction}, ${bg.colours[0]}, ${bg.colours[1]})`,
    };
  case 'image':
    return {
      backgroundImage: `url(${bg.src})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    };
  }
};
