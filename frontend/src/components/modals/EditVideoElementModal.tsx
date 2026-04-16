import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import type { VideoElement } from '../../types/store';

interface VideoElementUpdate {
  width: number;
  height: number;
  x: number;
  y: number;
  url: string;
  autoPlay: boolean;
}

interface Props {
  element: VideoElement;
  onClose: () => void;
  onSave: (id: string, updates: VideoElementUpdate) => void;
}

const EditVideoElementModal = ({ element, onClose, onSave }: Props): React.ReactElement => {
  const [width, setWidth] = useState(element.width);
  const [height, setHeight] = useState(element.height);
  const [x, setX] = useState(element.x);
  const [y, setY] = useState(element.y);
  const [url, setUrl] = useState(element.url);
  const [autoPlay, setAutoPlay] = useState(element.autoPlay);

  const handleSave = (): void => {
    if (!url.trim()) return;
    onSave(element.id, { width, height, x, y, url: url.trim(), autoPlay });
    onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Video</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField label="Width (%)" type="number" value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              inputProps={{ min: 1, max: 100, 'aria-label': 'Width' }} fullWidth />
            <TextField label="Height (%)" type="number" value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              inputProps={{ min: 1, max: 100, 'aria-label': 'Height' }} fullWidth />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField label="X Position (%)" type="number" value={x}
              onChange={(e) => setX(Number(e.target.value))}
              inputProps={{ min: 0, max: 100, 'aria-label': 'X position' }} fullWidth />
            <TextField label="Y Position (%)" type="number" value={y}
              onChange={(e) => setY(Number(e.target.value))}
              inputProps={{ min: 0, max: 100, 'aria-label': 'Y position' }} fullWidth />
          </Box>
          <TextField label="YouTube Embed URL" value={url}
            onChange={(e) => setUrl(e.target.value)} fullWidth
            inputProps={{ 'aria-label': 'YouTube embed URL' }} />
          <FormControlLabel
            control={<Checkbox checked={autoPlay}
              onChange={(e) => setAutoPlay(e.target.checked)}
              inputProps={{ 'aria-label': 'Auto play' }} />}
            label="Auto-play"
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" disabled={!url.trim()}>Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditVideoElementModal;
