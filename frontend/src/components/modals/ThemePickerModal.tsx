import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import type { BackgroundDef } from '../../types/store';

type BgType = 'solid' | 'gradient' | 'image';

interface Props {
  currentSlideBackground: BackgroundDef | null;
  defaultBackground: BackgroundDef;
  onClose: () => void;
  onSaveSlide: (bg: BackgroundDef | null) => void;
  onSaveDefault: (bg: BackgroundDef) => void;
}

const initFromBg = (bg: BackgroundDef) => ({
  type: bg.type as BgType,
  solid: bg.type === 'solid' ? bg.colour : '#ffffff',
  gradFrom: bg.type === 'gradient' ? bg.colours[0] : '#ffffff',
  gradTo: bg.type === 'gradient' ? bg.colours[1] : '#000000',
  gradDir: bg.type === 'gradient' ? bg.direction : ('to right' as const),
  image: bg.type === 'image' ? bg.src : '',
});

const buildBg = (
  type: BgType,
  solid: string,
  gradFrom: string,
  gradTo: string,
  gradDir: 'to right' | 'to bottom' | 'to bottom right',
  image: string,
): BackgroundDef => {
  if (type === 'solid') return { type: 'solid', colour: solid };
  if (type === 'gradient') return { type: 'gradient', colours: [gradFrom, gradTo], direction: gradDir };
  return { type: 'image', src: image };
};

const ThemePickerModal = ({
  currentSlideBackground,
  defaultBackground,
  onClose,
  onSaveSlide,
  onSaveDefault,
}: Props): React.ReactElement => {
  const slideBgInit = initFromBg(currentSlideBackground ?? defaultBackground);
  const defBgInit = initFromBg(defaultBackground);

  const [useCustomSlide, setUseCustomSlide] = useState(currentSlideBackground !== null);
  const [slideType, setSlideType] = useState<BgType>(slideBgInit.type);
  const [slideSolid, setSlideSolid] = useState(slideBgInit.solid);
  const [slideGradFrom, setSlideGradFrom] = useState(slideBgInit.gradFrom);
  const [slideGradTo, setSlideGradTo] = useState(slideBgInit.gradTo);
  const [slideGradDir, setSlideGradDir] = useState<'to right' | 'to bottom' | 'to bottom right'>(slideBgInit.gradDir);
  const [slideImage, setSlideImage] = useState(slideBgInit.image);

  const [defType, setDefType] = useState<BgType>(defBgInit.type);
  const [defSolid, setDefSolid] = useState(defBgInit.solid);
  const [defGradFrom, setDefGradFrom] = useState(defBgInit.gradFrom);
  const [defGradTo, setDefGradTo] = useState(defBgInit.gradTo);
  const [defGradDir, setDefGradDir] = useState<'to right' | 'to bottom' | 'to bottom right'>(defBgInit.gradDir);
  const [defImage, setDefImage] = useState(defBgInit.image);

  const handleSave = (): void => {
    const newDefBg = buildBg(defType, defSolid, defGradFrom, defGradTo, defGradDir, defImage);
    onSaveDefault(newDefBg);
    if (useCustomSlide) {
      const newSlideBg = buildBg(slideType, slideSolid, slideGradFrom, slideGradTo, slideGradDir, slideImage);
      onSaveSlide(newSlideBg);
    } else {
      onSaveSlide(null);
    }
    onClose();
  };

  const handleSlideTypeChange = (_: React.MouseEvent<HTMLElement>, v: BgType | null): void => {
    if (v) setSlideType(v);
  };

  const handleDefTypeChange = (_: React.MouseEvent<HTMLElement>, v: BgType | null): void => {
    if (v) setDefType(v);
  };

  const handleSlideGradDirChange = (e: SelectChangeEvent): void => {
    setSlideGradDir(e.target.value as 'to right' | 'to bottom' | 'to bottom right');
  };

  const handleDefGradDirChange = (e: SelectChangeEvent): void => {
    setDefGradDir(e.target.value as 'to right' | 'to bottom' | 'to bottom right');
  };
