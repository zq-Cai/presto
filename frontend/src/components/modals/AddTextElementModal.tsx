import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';

const FONT_FAMILIES = ['Arial', 'Georgia', 'Courier New', 'Times New Roman', 'Verdana'];

interface TextElementValues {
  width: number;
  height: number;
  content: string;
  fontSize: number;
  colour: string;
  fontFamily: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (values: TextElementValues) => void;
}

const AddTextElementModal = ({ open, onClose, onAdd }: Props): React.ReactElement => {
  const [width, setWidth] = useState(30);
  const [height, setHeight] = useState(20);
  const [content, setContent] = useState('');
  const [fontSize, setFontSize] = useState(1);
  const [colour, setColour] = useState('#000000');
  const [fontFamily, setFontFamily] = useState('Arial');

  const handleClose = (): void => {
    setWidth(30); setHeight(20); setContent('');
    setFontSize(1); setColour('#000000'); setFontFamily('Arial');
    onClose();
  };

  const handleAdd = (): void => {
    onAdd({ width, height, content, fontSize, colour, fontFamily });
    handleClose();
  };

  const handleFontFamilyChange = (e: SelectChangeEvent): void => {
    setFontFamily(e.target.value);
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Add Text Box</DialogTitle>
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
            label="Text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            multiline
            rows={3}
            fullWidth
            inputProps={{ 'aria-label': 'Text content' }}
          />
          <TextField
            label="Font Size (em)"
            type="number"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            inputProps={{ min: 0.1, step: 0.1, 'aria-label': 'Font size in em' }}
            fullWidth
          />
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <TextField
              label="Colour (HEX)"
              value={colour}
              onChange={(e) => setColour(e.target.value)}
              fullWidth
              inputProps={{ 'aria-label': 'Text colour hex code' }}
            />
            <input
              type="color"
              value={colour}
              onChange={(e) => setColour(e.target.value)}
              aria-label="Colour picker"
              style={{ width: 48, height: 48, cursor: 'pointer', border: 'none' }}
            />
          </Box>
          <FormControl fullWidth>
            <InputLabel id="font-family-label">Font Family</InputLabel>
            <Select
              labelId="font-family-label"
              value={fontFamily}
              label="Font Family"
              onChange={handleFontFamilyChange}
            >
              {FONT_FAMILIES.map((f) => (
                <MenuItem key={f} value={f} style={{ fontFamily: f }}>{f}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleAdd} variant="contained">Add</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddTextElementModal;
