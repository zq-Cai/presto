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

interface ImageElementValues {
  width: number;
  height: number;
  src: string;
  alt: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (values: ImageElementValues) => void;
}

const AddImageElementModal = ({ open, onClose, onAdd }: Props): React.ReactElement => {
  const [width, setWidth] = useState(40);
  const [height, setHeight] = useState(30);
  const [tab, setTab] = useState(0);
  const [url, setUrl] = useState('');
  const [fileData, setFileData] = useState('');
  const [alt, setAlt] = useState('');

  const handleClose = (): void => {
    setWidth(40); setHeight(30); setTab(0);
    setUrl(''); setFileData(''); setAlt('');
    onClose();
  };

  const handleAdd = (): void => {
    const src = tab === 0 ? url.trim() : fileData;
    if (!src) return;
    onAdd({ width, height, src, alt });
    handleClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setFileData(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const canAdd = tab === 0 ? !!url.trim() : !!fileData;

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Add Image</DialogTitle>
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
          <Tabs value={tab} onChange={(_e, v: number) => setTab(v)}>
            <Tab label="URL" />
            <Tab label="Upload File" />
          </Tabs>
          {tab === 0 ? (
            <TextField
              label="Image URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              fullWidth
              inputProps={{ 'aria-label': 'Image URL' }}
            />
          ) : (
            <Button component="label" variant="outlined">
              Choose Image
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileChange}
                aria-label="Upload image file"
              />
            </Button>
          )}
          {(tab === 0 ? url : fileData) && (
            <Box
              component="img"
              src={tab === 0 ? url : fileData}
              alt="Preview"
              sx={{ maxHeight: 100, objectFit: 'contain' }}
            />
          )}
          <TextField
            label="Alt Text"
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            fullWidth
            inputProps={{ 'aria-label': 'Image alt text' }}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleAdd} variant="contained" disabled={!canAdd}>Add</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddImageElementModal;
