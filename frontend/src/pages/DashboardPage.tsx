import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import AddIcon from '@mui/icons-material/Add';
import { logout } from '../api/client';
import useAuth from '../hooks/useAuth';
import useError from '../hooks/useError';
import useStore from '../hooks/useStore';
import { generateId } from '../utils/generateId';
import NavBar from '../components/NavBar';
import PresentationCard from '../components/PresentationCard';
import CreatePresentationModal from '../components/modals/CreatePresentationModal';
import type { Presentation, PrestoStore } from '../types/store';
import { DEFAULT_BACKGROUND } from '../utils/defaults';

const DashboardPage = (): React.ReactElement => {
  const navigate = useNavigate();
  const { token, clearToken } = useAuth();
  const { showError } = useError();
  const { store, loading, saveStore } = useStore();
  const [createOpen, setCreateOpen] = useState(false);

  const handleLogout = async (): Promise<void> => {
    if (token) {
      try {
        await logout(token);
      } catch (_err) {
        // ignore logout errors
      }
    }
    clearToken();
    navigate('/');
  };

  const handleCreate = async (
    name: string,
    description: string,
    thumbnail: string | null,
  ): Promise<void> => {
    if (!store) return;
    const id = generateId();
    const newPresentation: Presentation = {
      id,
      name,
      description,
      thumbnail,
      defaultBackground: DEFAULT_BACKGROUND,
      slides: [
        {
          id: generateId(),
          background: null,
          elements: [],
        },
      ],
      createdAt: Date.now(),
    };
    const newStore: PrestoStore = {
      presentations: {
        ...store.presentations,
        [id]: newPresentation,
      },
    };
    await saveStore(newStore);
  };

  const presentations = store
    ? Object.values(store.presentations).sort((a, b) => b.createdAt - a.createdAt)
    : [];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <NavBar onLogout={handleLogout}>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => setCreateOpen(true)}
          aria-label="Create new presentation"
          data-testid="new-presentation-btn"
        >
          New Presentation
        </Button>
      </NavBar>

      <Box sx={{ p: 3 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
            <CircularProgress aria-label="Loading presentations" />
          </Box>
        ) : presentations.length === 0 ? (
          <Box sx={{ textAlign: 'center', mt: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No presentations yet. Create one to get started!
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {presentations.map((p) => (
              <Grid
                key={p.id}
                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
              >
                <PresentationCard
                  presentation={p}
                  onClick={() => navigate(`/presentation/${p.id}/1`)}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <CreatePresentationModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={(name, description, thumbnail) => {
          handleCreate(name, description, thumbnail).catch((err: unknown) => {
            showError(err instanceof Error ? err.message : 'Failed to create');
          });
        }}
      />
    </Box>
  );
};

export default DashboardPage;
