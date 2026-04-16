import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

interface Props {
  onClose: () => void;
  onSave: (thumbnail: string | null) => void;
}

const EditThumbnailModal = ({ onClose, onSave }: Props): React.ReactElement => {
  const [tab, setTab] = useState(0);
  const [url, setUrl] = useState('');
  const [fileData, setFileData] = useState<string | null>(null);

  const handleClose = (): void => {
    setUrl('');
    setFileData(null);
    onClose();
  };

  const handleSave = (): void => {
    const value = tab === 0 ? (url.trim() || null) : fileData;
    onSave(value);
    handleClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setFileData(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const preview = tab === 0 ? url : fileData;

  return (
    <Dialog open onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Update Thumbnail</DialogTitle>
      <DialogContent>
        <Tabs value={tab} onChange={(_e, v: number) => setTab(v)} sx={{ mb: 2 }}>
          <Tab label="URL" />
          <Tab label="Upload File" />
        </Tabs>
        {tab === 0 ? (
          <TextField
            label="Image URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            fullWidth
            inputProps={{ 'aria-label': 'Thumbnail URL' }}
          />
        ) : (
          <Button component="label" variant="outlined">
            Choose File
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileChange}
              aria-label="Upload thumbnail file"
            />
          </Button>
        )}
        {preview && (
          <Box
            component="img"
            src={preview}
            alt="Thumbnail preview"
            sx={{ mt: 2, maxHeight: 120, display: 'block', objectFit: 'contain' }}
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditThumbnailModal;
