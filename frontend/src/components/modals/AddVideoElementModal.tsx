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

interface VideoElementValues {
  width: number;
  height: number;
  url: string;
  autoPlay: boolean;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (values: VideoElementValues) => void;
}

const AddVideoElementModal = ({ open, onClose, onAdd }: Props): React.ReactElement => {
  const [width, setWidth] = useState(50);
  const [height, setHeight] = useState(30);
  const [url, setUrl] = useState('');
  const [autoPlay, setAutoPlay] = useState(false);

  const handleClose = (): void => {
    setWidth(50); setHeight(30); setUrl(''); setAutoPlay(false);
    onClose();
  };

  const handleAdd = (): void => {
    if (!url.trim()) return;
    onAdd({ width, height, url: url.trim(), autoPlay });
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Add Video</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="Width (%)"
              type="number"
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              inputProps={{ min: 1, max: 100, 'aria-label': 'Width percentage' }}
              fullWidth
            />
            <TextField
              label="Height (%)"
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              inputProps={{ min: 1, max: 100, 'aria-label': 'Height percentage' }}
              fullWidth
            />
          </Box>
          <TextField
            label="YouTube Embed URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            fullWidth
            helperText="e.g. https://www.youtube.com/embed/dQw4w9WgXcQ"
            inputProps={{ 'aria-label': 'YouTube embed URL' }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={autoPlay}
                onChange={(e) => setAutoPlay(e.target.checked)}
                inputProps={{ 'aria-label': 'Auto play video' }}
              />
            }
            label="Auto-play"
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleAdd} variant="contained" disabled={!url.trim()}>Add</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddVideoElementModal;
