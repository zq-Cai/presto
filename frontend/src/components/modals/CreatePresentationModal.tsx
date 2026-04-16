import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string, description: string, thumbnail: string | null) => void;
}

const CreatePresentationModal = ({ open, onClose, onCreate }: Props): React.ReactElement => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [thumbnail, setThumbnail] = useState<string | null>(null);

  const handleClose = (): void => {
    setName('');
    setDescription('');
    setThumbnail(null);
    onClose();
  };

  const handleCreate = (): void => {
    if (!name.trim()) return;
    onCreate(name.trim(), description.trim(), thumbnail);
    handleClose();
  };

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setThumbnail(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>New Presentation</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            fullWidth
            inputProps={{ 'aria-label': 'Presentation name' }}
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={2}
            inputProps={{ 'aria-label': 'Presentation description' }}
          />
          <Box>
            <Button component="label" variant="outlined" size="small">
              Upload Thumbnail
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleThumbnailChange}
                aria-label="Upload thumbnail image"
              />
            </Button>
            {thumbnail && (
              <Box
                component="img"
                src={thumbnail}
                alt="Thumbnail preview"
                sx={{ mt: 1, height: 80, display: 'block', objectFit: 'cover' }}
              />
            )}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={handleCreate}
          variant="contained"
          disabled={!name.trim()}
          aria-label="Create presentation"
        >
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreatePresentationModal;
