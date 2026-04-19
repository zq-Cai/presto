import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import ImageIcon from '@mui/icons-material/Image';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import CodeIcon from '@mui/icons-material/Code';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import PaletteIcon from '@mui/icons-material/Palette';
import ViewListIcon from '@mui/icons-material/ViewList';
import PreviewIcon from '@mui/icons-material/Preview';
import PhotoIcon from '@mui/icons-material/Photo';
import { logout } from '../api/client';
import useAuth from '../hooks/useAuth';
import useError from '../hooks/useError';
import useStore from '../hooks/useStore';
import useKeyboardNav from '../hooks/useKeyboardNav';
import { generateId } from '../utils/generateId';
import { detectLanguage } from '../utils/codeHighlight';
import NavBar from '../components/NavBar';
import SlideCanvas from '../components/slide/SlideCanvas';
import ConfirmDialog from '../components/modals/ConfirmDialog';
import EditTitleModal from '../components/modals/EditTitleModal';
import EditThumbnailModal from '../components/modals/EditThumbnailModal';
import AddTextElementModal from '../components/modals/AddTextElementModal';
import AddImageElementModal from '../components/modals/AddImageElementModal';
import AddVideoElementModal from '../components/modals/AddVideoElementModal';
import AddCodeElementModal from '../components/modals/AddCodeElementModal';
import EditTextElementModal from '../components/modals/EditTextElementModal';
import EditImageElementModal from '../components/modals/EditImageElementModal';
import EditVideoElementModal from '../components/modals/EditVideoElementModal';
import EditCodeElementModal from '../components/modals/EditCodeElementModal';
import ThemePickerModal from '../components/modals/ThemePickerModal';
import { DEFAULT_BACKGROUND } from '../utils/defaults';
import SlideControlPanel from '../components/modals/SlideControlPanel';
import type {
  PrestoStore,
  Presentation,
  Slide,
  SlideElement,
  TextElement,
  ImageElement,
  VideoElement,
  CodeElement,
  BackgroundDef,
} from '../types/store';

const EditorPage = (): React.ReactElement => {
  const { id, slide: slideParam } = useParams<{ id: string; slide: string }>();
  const navigate = useNavigate();
  const { token, clearToken } = useAuth();
  const { showError } = useError();
  const { store, loading, saveStore } = useStore();

  // All state hooks - must be before any early returns
  const [deletePresentationOpen, setDeletePresentationOpen] = useState(false);
  const [deleteSlideOpen, setDeleteSlideOpen] = useState(false);
  const [editTitleOpen, setEditTitleOpen] = useState(false);
  const [editThumbnailOpen, setEditThumbnailOpen] = useState(false);
  const [addTextOpen, setAddTextOpen] = useState(false);
  const [addImageOpen, setAddImageOpen] = useState(false);
  const [addVideoOpen, setAddVideoOpen] = useState(false);
  const [addCodeOpen, setAddCodeOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [slidePanelOpen, setSlidePanelOpen] = useState(false);
  const [editingElement, setEditingElement] = useState<SlideElement | null>(null);

  const slideIndex = Math.max(0, parseInt(slideParam ?? '1', 10) - 1);
  const presentation: Presentation | undefined = id ? store?.presentations[id] : undefined;
  const slides = presentation?.slides ?? [];
  const currentSlide: Slide | undefined = slides[slideIndex];

  const goToSlide = (idx: number): void => {
    navigate(`/presentation/${id ?? ''}/${idx + 1}`, { replace: true });
  };

  const handlePrev = (): void => {
    if (slideIndex > 0) goToSlide(slideIndex - 1);
  };

  const handleNext = (): void => {
    if (slideIndex < slides.length - 1) goToSlide(slideIndex + 1);
  };

  useKeyboardNav(handlePrev, handleNext);

  // Early returns after all hooks
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!id || !presentation || !currentSlide) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Presentation not found.</Typography>
        <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
      </Box>
    );
  }

  const defaultBg = presentation.defaultBackground ?? DEFAULT_BACKGROUND;

  const updatePresentation = async (updated: Presentation): Promise<void> => {
    if (!store) return;
    const newStore: PrestoStore = {
      presentations: { ...store.presentations, [id]: updated },
    };
    await saveStore(newStore);
  };

  const handleLogout = async (): Promise<void> => {
    if (token) {
      try { await logout(token); } catch (_e) { /* ignore */ }
    }
    clearToken();
    navigate('/');
  };

  const handleDeletePresentation = async (): Promise<void> => {
    if (!store) return;
    const { [id]: _removed, ...rest } = store.presentations;
    await saveStore({ presentations: rest });
    navigate('/dashboard');
  };

  const handleAddSlide = async (): Promise<void> => {
    const newSlide: Slide = { id: generateId(), background: null, elements: [] };
    const updated = { ...presentation, slides: [...slides, newSlide] };
    await updatePresentation(updated);
    goToSlide(slides.length);
  };

  const handleDeleteSlide = async (): Promise<void> => {
    if (slides.length <= 1) {
      showError('Cannot delete the only slide. Delete the presentation instead.');
      return;
    }
    const newSlides = slides.filter((_, i) => i !== slideIndex);
    const updated = { ...presentation, slides: newSlides };
    await updatePresentation(updated);
    goToSlide(Math.min(slideIndex, newSlides.length - 1));
  };

  const handleEditTitle = async (newTitle: string): Promise<void> => {
    await updatePresentation({ ...presentation, name: newTitle });
  };

  const handleEditThumbnail = async (thumbnail: string | null): Promise<void> => {
    await updatePresentation({ ...presentation, thumbnail });
  };
