import React from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import useError from '../hooks/useError';

const ErrorPopup = (): React.ReactElement => {
  const { message, clearError } = useError();

  return (
    <Snackbar
      open={message !== null}
      autoHideDuration={6000}
      onClose={clearError}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        severity="error"
        onClose={clearError}
        sx={{ width: '100%' }}
        role="alert"
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default ErrorPopup;
