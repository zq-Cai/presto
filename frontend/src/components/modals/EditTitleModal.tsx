import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

interface Props {
  currentTitle: string;
  onClose: () => void;
  onSave: (title: string) => void;
}

const EditTitleModal = ({ currentTitle, onClose, onSave }: Props): React.ReactElement => {
  const [title, setTitle] = useState(currentTitle);

  const handleSave = (): void => {
    if (!title.trim()) return;
    onSave(title.trim());
    onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Title</DialogTitle>
      <DialogContent>
        <TextField
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
          required
          sx={{ mt: 1 }}
          inputProps={{ 'aria-label': 'Presentation title' }}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" disabled={!title.trim()}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditTitleModal;
