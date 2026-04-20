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

  const updateCurrentSlide = async (updatedSlide: Slide): Promise<void> => {
    const newSlides = slides.map((s, i) => (i === slideIndex ? updatedSlide : s));
    await updatePresentation({ ...presentation, slides: newSlides });
  };

  const centred = (w: number, h: number): { x: number; y: number } => ({
    x: Math.max(0, (100 - w) / 2),
    y: Math.max(0, (100 - h) / 2),
  });

  const handleAddText = async (values: {
    width: number; height: number; content: string; fontSize: number; colour: string; fontFamily: string;
  }): Promise<void> => {
    const { x, y } = centred(values.width, values.height);
    const el: TextElement = {
      id: generateId(), type: 'text', x, y,
      width: values.width, height: values.height,
      content: values.content, fontSize: values.fontSize,
      colour: values.colour, fontFamily: values.fontFamily,
      zIndex: Date.now(),
    };
    await updateCurrentSlide({ ...currentSlide, elements: [...currentSlide.elements, el] });
  };

  const handleAddImage = async (values: {
    width: number; height: number; src: string; alt: string;
  }): Promise<void> => {
    const { x, y } = centred(values.width, values.height);
    const el: ImageElement = {
      id: generateId(), type: 'image', x, y,
      width: values.width, height: values.height,
      src: values.src, alt: values.alt,
      zIndex: Date.now(),
    };
    await updateCurrentSlide({ ...currentSlide, elements: [...currentSlide.elements, el] });
  };

  const handleAddVideo = async (values: {
    width: number; height: number; url: string; autoPlay: boolean;
  }): Promise<void> => {
    const { x, y } = centred(values.width, values.height);
    const el: VideoElement = {
      id: generateId(), type: 'video', x, y,
      width: values.width, height: values.height,
      url: values.url, autoPlay: values.autoPlay,
      zIndex: Date.now(),
    };
    await updateCurrentSlide({ ...currentSlide, elements: [...currentSlide.elements, el] });
  };

  const handleAddCode = async (values: {
    width: number; height: number; content: string; fontSize: number;
  }): Promise<void> => {
    const { x, y } = centred(values.width, values.height);
    const el: CodeElement = {
      id: generateId(), type: 'code', x, y,
      width: values.width, height: values.height,
      content: values.content, fontSize: values.fontSize,
      language: detectLanguage(values.content),
      zIndex: Date.now(),
    };
    await updateCurrentSlide({ ...currentSlide, elements: [...currentSlide.elements, el] });
  };

  const handleDeleteElement = async (elId: string): Promise<void> => {
    const newElements = currentSlide.elements.filter((e) => e.id !== elId);
    await updateCurrentSlide({ ...currentSlide, elements: newElements });
  };

  const handleEditTextSave = async (
    elId: string,
    updates: { width: number; height: number; x: number; y: number; content: string; fontSize: number; colour: string; fontFamily: string; },
  ): Promise<void> => {
    const newElements = currentSlide.elements.map((e) =>
      e.id === elId ? { ...e, ...updates } : e,
    );
    await updateCurrentSlide({ ...currentSlide, elements: newElements });
    setEditingElement(null);
  };

  const handleEditImageSave = async (
    elId: string,
    updates: { width: number; height: number; x: number; y: number; src: string; alt: string; },
  ): Promise<void> => {
    const newElements = currentSlide.elements.map((e) =>
      e.id === elId ? { ...e, ...updates } : e,
    );
    await updateCurrentSlide({ ...currentSlide, elements: newElements });
    setEditingElement(null);
  };

  const handleEditVideoSave = async (
    elId: string,
    updates: { width: number; height: number; x: number; y: number; url: string; autoPlay: boolean; },
  ): Promise<void> => {
    const newElements = currentSlide.elements.map((e) =>
      e.id === elId ? { ...e, ...updates } : e,
    );
    await updateCurrentSlide({ ...currentSlide, elements: newElements });
    setEditingElement(null);
  };

  const handleEditCodeSave = async (
    elId: string,
    updates: { width: number; height: number; x: number; y: number; content: string; fontSize: number; },
  ): Promise<void> => {
    const newElements = currentSlide.elements.map((e) =>
      e.id === elId && e.type === 'code'
        ? { ...e, ...updates, language: detectLanguage(updates.content) }
        : e,
    );
    await updateCurrentSlide({ ...currentSlide, elements: newElements });
    setEditingElement(null);
  };

  const handleSaveTheme = async (
    slideBg: BackgroundDef | null,
    newDefaultBg: BackgroundDef,
  ): Promise<void> => {
    const updatedSlide = { ...currentSlide, background: slideBg };
    const newSlides = slides.map((s, i) => (i === slideIndex ? updatedSlide : s));
    await updatePresentation({
      ...presentation,
      slides: newSlides,
      defaultBackground: newDefaultBg,
    });
  };

  const wrapAsync = (fn: () => Promise<void>): void => {
    fn().catch((err: unknown) => {
      showError(err instanceof Error ? err.message : 'An error occurred');
    });
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#1a1a2e', display: 'flex', flexDirection: 'column' }}>
      <NavBar onLogout={() => wrapAsync(handleLogout)}>
        <Button
          color="inherit"
          startIcon={<ArrowBackIosNewIcon fontSize="small" />}
          onClick={() => navigate('/dashboard')}
          size="small"
          aria-label="Back to dashboard"
        >
          Dashboard
        </Button>
      </NavBar>

      {/* Title bar */}
      <Box sx={{ bgcolor: '#16213e', px: 2, py: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="h6" sx={{ color: 'white', flexGrow: 1 }}>
          {presentation.name}
        </Typography>
        <Tooltip title="Edit Title">
          <IconButton size="small" onClick={() => setEditTitleOpen(true)}
            aria-label="Edit presentation title" data-testid="edit-title-btn"
            sx={{ color: 'white' }}>
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Update Thumbnail">
          <IconButton size="small" onClick={() => setEditThumbnailOpen(true)}
            aria-label="Update thumbnail" sx={{ color: 'white' }}>
            <PhotoIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete Presentation">
          <IconButton color="error" size="small"
            onClick={() => setDeletePresentationOpen(true)}
            aria-label="Delete presentation" data-testid="delete-presentation-btn">
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
        {/* Toolbar */}
        <Box sx={{
          width: 60, bgcolor: '#0f3460',
          display: 'flex', flexDirection: 'column', alignItems: 'center', py: 2, gap: 1,
        }}>
          <Tooltip title="Add Text" placement="right">
            <IconButton sx={{ color: 'white' }} onClick={() => setAddTextOpen(true)}
              aria-label="Add text element" data-testid="add-text-btn">
              <TextFieldsIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Add Image" placement="right">
            <IconButton sx={{ color: 'white' }} onClick={() => setAddImageOpen(true)}
              aria-label="Add image element">
              <ImageIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Add Video" placement="right">
            <IconButton sx={{ color: 'white' }} onClick={() => setAddVideoOpen(true)}
              aria-label="Add video element">
              <VideoLibraryIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Add Code" placement="right">
            <IconButton sx={{ color: 'white' }} onClick={() => setAddCodeOpen(true)}
              aria-label="Add code element">
              <CodeIcon />
            </IconButton>
          </Tooltip>
          <Divider sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: '80%', my: 1 }} />
          <Tooltip title="Theme & Background" placement="right">
            <IconButton sx={{ color: 'white' }} onClick={() => setThemeOpen(true)}
              aria-label="Open theme picker">
              <PaletteIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Slide Control Panel" placement="right">
            <IconButton sx={{ color: 'white' }} onClick={() => setSlidePanelOpen(true)}
              aria-label="Open slide control panel">
              <ViewListIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Preview" placement="right">
            <IconButton sx={{ color: 'white' }}
              onClick={() => window.open(`/preview/${id}/${slideIndex + 1}`, '_blank', 'noreferrer')}
              aria-label="Preview presentation">
              <PreviewIcon />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Main slide area */}
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Button variant="contained" size="small" startIcon={<AddIcon />}
              onClick={() => wrapAsync(handleAddSlide)}
              aria-label="Add new slide" data-testid="add-slide-btn">
              Add Slide
            </Button>
            <Button variant="outlined" size="small" color="error" startIcon={<DeleteIcon />}
              onClick={() => {
                if (slides.length <= 1) {
                  showError('Cannot delete the only slide. Delete the presentation instead.');
                } else {
                  setDeleteSlideOpen(true);
                }
              }}
              aria-label="Delete current slide">
              Delete Slide
            </Button>
          </Box>

          <Box sx={{ position: 'relative', flexGrow: 1, display: 'flex', alignItems: 'center' }}>
            {slides.length > 1 && (
              <IconButton
                onClick={handlePrev}
                disabled={slideIndex === 0}
                aria-label="Previous slide"
                data-testid="prev-slide-btn"
                sx={{
                  position: 'absolute', left: -8, zIndex: 10,
                  bgcolor: 'white', '&:hover': { bgcolor: 'grey.100' },
                  '&.Mui-disabled': { bgcolor: 'grey.300', opacity: 0.5 },
                }}
              >
                <ArrowBackIosNewIcon />
              </IconButton>
            )}

            <Box sx={{ width: '100%', maxWidth: 900, mx: 'auto' }}>
              <SlideCanvas
                slide={currentSlide}
                slideNumber={slideIndex + 1}
                defaultBackground={defaultBg}
                isPreview={false}
                onDoubleClick={(el) => setEditingElement(el)}
                onDeleteElement={(elId) => wrapAsync(() => handleDeleteElement(elId))}
              />
            </Box>

            {slides.length > 1 && (
              <IconButton
                onClick={handleNext}
                disabled={slideIndex === slides.length - 1}
                aria-label="Next slide"
                data-testid="next-slide-btn"
                sx={{
                  position: 'absolute', right: -8, zIndex: 10,
                  bgcolor: 'white', '&:hover': { bgcolor: 'grey.100' },
                  '&.Mui-disabled': { bgcolor: 'grey.300', opacity: 0.5 },
                }}
              >
                <ArrowForwardIosIcon />
              </IconButton>
            )}
          </Box>

          <Typography variant="caption" sx={{ color: 'grey.400', textAlign: 'center', mt: 1 }}>
            Slide {slideIndex + 1} of {slides.length}
          </Typography>
        </Box>
      </Box>

      {/* Modals */}
      <ConfirmDialog
        open={deletePresentationOpen}
        message="This will permanently delete the presentation and all its slides."
        onConfirm={() => {
          setDeletePresentationOpen(false);
          wrapAsync(handleDeletePresentation);
        }}
        onCancel={() => setDeletePresentationOpen(false)}
      />

      <ConfirmDialog
        open={deleteSlideOpen}
        message="This will permanently delete the current slide."
        onConfirm={() => {
          setDeleteSlideOpen(false);
          wrapAsync(handleDeleteSlide);
        }}
        onCancel={() => setDeleteSlideOpen(false)}
      />

      {editTitleOpen && (
        <EditTitleModal
          key={`title-${presentation.id}`}
          currentTitle={presentation.name}
          onClose={() => setEditTitleOpen(false)}
          onSave={(t) => wrapAsync(() => handleEditTitle(t))}
        />
      )}

      {editThumbnailOpen && (
        <EditThumbnailModal
          key={`thumb-${presentation.id}`}
          onClose={() => setEditThumbnailOpen(false)}
          onSave={(thumb) => wrapAsync(() => handleEditThumbnail(thumb))}
        />
      )}

      <AddTextElementModal
        open={addTextOpen}
        onClose={() => setAddTextOpen(false)}
        onAdd={(v) => wrapAsync(() => handleAddText(v))}
      />
      <AddImageElementModal
        open={addImageOpen}
        onClose={() => setAddImageOpen(false)}
        onAdd={(v) => wrapAsync(() => handleAddImage(v))}
      />
      <AddVideoElementModal
        open={addVideoOpen}
        onClose={() => setAddVideoOpen(false)}
        onAdd={(v) => wrapAsync(() => handleAddVideo(v))}
      />
      <AddCodeElementModal
        open={addCodeOpen}
        onClose={() => setAddCodeOpen(false)}
        onAdd={(v) => wrapAsync(() => handleAddCode(v))}
      />

      {editingElement?.type === 'text' && (
        <EditTextElementModal
          key={editingElement.id}
          element={editingElement}
          onClose={() => setEditingElement(null)}
          onSave={(elId, updates) => wrapAsync(() => handleEditTextSave(elId, updates))}
        />
      )}
      {editingElement?.type === 'image' && (
        <EditImageElementModal
          key={editingElement.id}
          element={editingElement}
          onClose={() => setEditingElement(null)}
          onSave={(elId, updates) => wrapAsync(() => handleEditImageSave(elId, updates))}
        />
      )}
      {editingElement?.type === 'video' && (
        <EditVideoElementModal
          key={editingElement.id}
          element={editingElement}
          onClose={() => setEditingElement(null)}
          onSave={(elId, updates) => wrapAsync(() => handleEditVideoSave(elId, updates))}
        />
      )}
      {editingElement?.type === 'code' && (
        <EditCodeElementModal
          key={editingElement.id}
          element={editingElement}
          onClose={() => setEditingElement(null)}
          onSave={(elId, updates) => wrapAsync(() => handleEditCodeSave(elId, updates))}
        />
      )}

      {themeOpen && (
        <ThemePickerModal
          key={`theme-${currentSlide.id}`}
          currentSlideBackground={currentSlide.background}
          defaultBackground={defaultBg}
          onClose={() => setThemeOpen(false)}
          onSaveSlide={(bg) => wrapAsync(() => handleSaveTheme(bg, presentation.defaultBackground ?? DEFAULT_BACKGROUND))}
          onSaveDefault={(bg) => wrapAsync(() => handleSaveTheme(currentSlide.background, bg))}
        />
      )}

      <SlideControlPanel
        open={slidePanelOpen}
        slides={slides}
        currentSlideIndex={slideIndex}
        defaultBackground={defaultBg}
        onClose={() => setSlidePanelOpen(false)}
        onNavigate={goToSlide}
      />
    </Box>
  );
};

export default EditorPage;
