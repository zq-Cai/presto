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
import type { TextElement } from '../../types/store';

const FONT_FAMILIES = ['Arial', 'Georgia', 'Courier New', 'Times New Roman', 'Verdana'];

interface TextElementUpdate {
  width: number;
  height: number;
  x: number;
  y: number;
  content: string;
  fontSize: number;
  colour: string;
  fontFamily: string;
}

interface Props {
  element: TextElement;
  onClose: () => void;
  onSave: (id: string, updates: TextElementUpdate) => void;
}

const EditTextElementModal = ({ element, onClose, onSave }: Props): React.ReactElement => {
  const [width, setWidth] = useState(element.width);
  const [height, setHeight] = useState(element.height);
  const [x, setX] = useState(element.x);
  const [y, setY] = useState(element.y);
  const [content, setContent] = useState(element.content);
  const [fontSize, setFontSize] = useState(element.fontSize);
  const [colour, setColour] = useState(element.colour);
  const [fontFamily, setFontFamily] = useState(element.fontFamily);

  const handleSave = (): void => {
    onSave(element.id, { width, height, x, y, content, fontSize, colour, fontFamily });
    onClose();
  };

  const handleFontFamilyChange = (e: SelectChangeEvent): void => {
    setFontFamily(e.target.value);
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Text Box</DialogTitle>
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
          <TextField label="Text" value={content}
            onChange={(e) => setContent(e.target.value)}
            multiline rows={3} fullWidth inputProps={{ 'aria-label': 'Text content' }} />
          <TextField label="Font Size (em)" type="number" value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            inputProps={{ min: 0.1, step: 0.1, 'aria-label': 'Font size' }} fullWidth />
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <TextField label="Colour (HEX)" value={colour}
              onChange={(e) => setColour(e.target.value)} fullWidth
              inputProps={{ 'aria-label': 'Text colour' }} />
            <input type="color" value={colour} onChange={(e) => setColour(e.target.value)}
              aria-label="Colour picker"
              style={{ width: 48, height: 48, cursor: 'pointer', border: 'none' }} />
          </Box>
          <FormControl fullWidth>
            <InputLabel id="edit-font-label">Font Family</InputLabel>
            <Select labelId="edit-font-label" value={fontFamily} label="Font Family"
              onChange={handleFontFamilyChange}>
              {FONT_FAMILIES.map((f) => (
                <MenuItem key={f} value={f} style={{ fontFamily: f }}>{f}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditTextElementModal;
