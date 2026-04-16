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

  const renderBgControls = (
    type: BgType,
    solid: string, setSolid: (v: string) => void,
    gradFrom: string, setGradFrom: (v: string) => void,
    gradTo: string, setGradTo: (v: string) => void,
    gradDir: string,
    onGradDirChange: (e: SelectChangeEvent) => void,
    image: string, setImage: (v: string) => void,
  ): React.ReactElement => (
    <Box sx={{ mt: 1 }}>
      {type === 'solid' && (
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <TextField label="Colour" value={solid}
            onChange={(e) => setSolid(e.target.value)} size="small"
            inputProps={{ 'aria-label': 'Background colour' }} />
          <input type="color" value={solid} onChange={(e) => setSolid(e.target.value)}
            aria-label="Background colour picker"
            style={{ width: 40, height: 40, cursor: 'pointer', border: 'none' }} />
        </Box>
      )}
      {type === 'gradient' && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <TextField label="From" value={gradFrom}
              onChange={(e) => setGradFrom(e.target.value)} size="small"
              inputProps={{ 'aria-label': 'Gradient from colour' }} />
            <input type="color" value={gradFrom} onChange={(e) => setGradFrom(e.target.value)}
              aria-label="Gradient from colour picker"
              style={{ width: 40, height: 40, cursor: 'pointer', border: 'none' }} />
            <TextField label="To" value={gradTo}
              onChange={(e) => setGradTo(e.target.value)} size="small"
              inputProps={{ 'aria-label': 'Gradient to colour' }} />
            <input type="color" value={gradTo} onChange={(e) => setGradTo(e.target.value)}
              aria-label="Gradient to colour picker"
              style={{ width: 40, height: 40, cursor: 'pointer', border: 'none' }} />
          </Box>
          <FormControl size="small" sx={{ maxWidth: 200 }}>
            <InputLabel id="grad-dir-label">Direction</InputLabel>
            <Select labelId="grad-dir-label" value={gradDir} label="Direction"
              onChange={onGradDirChange}>
              <MenuItem value="to right">Left → Right</MenuItem>
              <MenuItem value="to bottom">Top → Bottom</MenuItem>
              <MenuItem value="to bottom right">Diagonal</MenuItem>
            </Select>
          </FormControl>
        </Box>
      )}
      {type === 'image' && (
        <TextField label="Image URL" value={image}
          onChange={(e) => setImage(e.target.value)} fullWidth size="small"
          inputProps={{ 'aria-label': 'Background image URL' }} />
      )}
    </Box>
  );

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Theme & Background</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 1 }}>
          <Box>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              This Slide&apos;s Background
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <Button variant={useCustomSlide ? 'contained' : 'outlined'} size="small"
                onClick={() => setUseCustomSlide(true)}>Custom</Button>
              <Button variant={!useCustomSlide ? 'contained' : 'outlined'} size="small"
                onClick={() => setUseCustomSlide(false)}>Use Default</Button>
            </Box>
            {useCustomSlide && (
              <>
                <ToggleButtonGroup value={slideType} exclusive onChange={handleSlideTypeChange} size="small">
                  <ToggleButton value="solid">Solid</ToggleButton>
                  <ToggleButton value="gradient">Gradient</ToggleButton>
                  <ToggleButton value="image">Image</ToggleButton>
                </ToggleButtonGroup>
                {renderBgControls(
                  slideType, slideSolid, setSlideSolid,
                  slideGradFrom, setSlideGradFrom, slideGradTo, setSlideGradTo,
                  slideGradDir, handleSlideGradDirChange, slideImage, setSlideImage,
                )}
              </>
            )}
          </Box>

          <Box>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Default Background (all slides)
            </Typography>
            <ToggleButtonGroup value={defType} exclusive onChange={handleDefTypeChange} size="small">
              <ToggleButton value="solid">Solid</ToggleButton>
              <ToggleButton value="gradient">Gradient</ToggleButton>
              <ToggleButton value="image">Image</ToggleButton>
            </ToggleButtonGroup>
            {renderBgControls(
              defType, defSolid, setDefSolid,
              defGradFrom, setDefGradFrom, defGradTo, setDefGradTo,
              defGradDir, handleDefGradDirChange, defImage, setDefImage,
            )}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ThemePickerModal;
