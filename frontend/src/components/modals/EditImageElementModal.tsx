import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import type { ImageElement } from '../../types/store';

interface ImageElementUpdate {
  width: number;
  height: number;
  x: number;
  y: number;
  src: string;
  alt: string;
}

interface Props {
  element: ImageElement;
  onClose: () => void;
  onSave: (id: string, updates: ImageElementUpdate) => void;
}

const EditImageElementModal = ({ element, onClose, onSave }: Props): React.ReactElement => {
  const isBase64 = element.src.startsWith('data:');
  const [width, setWidth] = useState(element.width);
  const [height, setHeight] = useState(element.height);
  const [x, setX] = useState(element.x);
  const [y, setY] = useState(element.y);
  const [tab, setTab] = useState(isBase64 ? 1 : 0);
  const [url, setUrl] = useState(isBase64 ? '' : element.src);
  const [fileData, setFileData] = useState(isBase64 ? element.src : '');
  const [alt, setAlt] = useState(element.alt);

  const handleSave = (): void => {
    const src = tab === 0 ? url.trim() : fileData;
    if (!src) return;
    onSave(element.id, { width, height, x, y, src, alt });
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setFileData(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const previewSrc = tab === 0 ? url : fileData;

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Image</DialogTitle>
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
          <Tabs value={tab} onChange={(_e, v: number) => setTab(v)}>
            <Tab label="URL" />
            <Tab label="Upload File" />
          </Tabs>
          {tab === 0 ? (
            <TextField label="Image URL" value={url}
              onChange={(e) => setUrl(e.target.value)} fullWidth
              inputProps={{ 'aria-label': 'Image URL' }} />
          ) : (
            <Button component="label" variant="outlined">
              Choose Image
              <input type="file" accept="image/*" hidden
                onChange={handleFileChange} aria-label="Upload image" />
            </Button>
          )}
          {previewSrc && (
            <Box component="img" src={previewSrc} alt="Preview"
              sx={{ maxHeight: 100, objectFit: 'contain' }} />
          )}
          <TextField label="Alt Text" value={alt}
            onChange={(e) => setAlt(e.target.value)} fullWidth
            inputProps={{ 'aria-label': 'Alt text' }} />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditImageElementModal;
