import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';

interface CodeElementValues {
  width: number;
  height: number;
  content: string;
  fontSize: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (values: CodeElementValues) => void;
}

const AddCodeElementModal = ({ open, onClose, onAdd }: Props): React.ReactElement => {
  const [width, setWidth] = useState(50);
  const [height, setHeight] = useState(30);
  const [content, setContent] = useState('');
  const [fontSize, setFontSize] = useState(1);

  const handleClose = (): void => {
    setWidth(50); setHeight(30); setContent(''); setFontSize(1);
    onClose();
  };

  const handleAdd = (): void => {
    onAdd({ width, height, content, fontSize });
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Add Code Block</DialogTitle>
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
            label="Code"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            multiline
            rows={6}
            fullWidth
            inputProps={{
              style: { fontFamily: 'monospace' },
              'aria-label': 'Code content',
            }}
            helperText="Language is auto-detected (C, Python, JavaScript)"
          />
          <TextField
            label="Font Size (em)"
            type="number"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            inputProps={{ min: 0.1, step: 0.1, 'aria-label': 'Font size in em' }}
            fullWidth
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleAdd} variant="contained">Add</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddCodeElementModal;
