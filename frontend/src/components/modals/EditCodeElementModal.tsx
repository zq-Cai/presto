import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import type { CodeElement } from '../../types/store';

interface CodeElementUpdate {
  width: number;
  height: number;
  x: number;
  y: number;
  content: string;
  fontSize: number;
}

interface Props {
  element: CodeElement;
  onClose: () => void;
  onSave: (id: string, updates: CodeElementUpdate) => void;
}

const EditCodeElementModal = ({ element, onClose, onSave }: Props): React.ReactElement => {
  const [width, setWidth] = useState(element.width);
  const [height, setHeight] = useState(element.height);
  const [x, setX] = useState(element.x);
  const [y, setY] = useState(element.y);
  const [content, setContent] = useState(element.content);
  const [fontSize, setFontSize] = useState(element.fontSize);

  const handleSave = (): void => {
    onSave(element.id, { width, height, x, y, content, fontSize });
    onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Code Block</DialogTitle>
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
          <TextField label="Code" value={content}
            onChange={(e) => setContent(e.target.value)}
            multiline rows={6} fullWidth
            inputProps={{ style: { fontFamily: 'monospace' }, 'aria-label': 'Code content' }}
            helperText="Language is auto-detected" />
          <TextField label="Font Size (em)" type="number" value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            inputProps={{ min: 0.1, step: 0.1, 'aria-label': 'Font size' }} fullWidth />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditCodeElementModal;
