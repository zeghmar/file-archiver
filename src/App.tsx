import { useState } from 'react';
import { Container, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Header from './components/Header';
import FileList from './components/FileList';
import FilePreviewDialog from './components/FilePreviewDialog';
import type { FileData } from './types/FileData';
import { v4 as uuidv4 } from 'uuid';

const App = () => {
  const [files, setFiles] = useState<FileData[]>([]);
  const [previewFile, setPreviewFile] = useState<FileData | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
    },
  });

  const handleFileUpload = (file: File, folder: string) => {
    const newFile: FileData = {
      id: uuidv4(),
      name: file.name,
      type: file.type,
      size: file.size,
      folder,
      createdAt: new Date().toISOString(),
      rawFile: file,
    };
    setFiles(prev => [...prev, newFile]);
  };

  const handleDelete = (id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id));
  };

  const handlePreview = (file: FileData) => {
    setPreviewFile(file);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header
        onFileSelected={handleFileUpload}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        folders={[...new Set(files.map(f => f.folder))]}
      />
      <Container sx={{ mt: 2 }}>
        <FileList files={files} onDelete={handleDelete} onPreview={handlePreview} />
      </Container>
      {previewFile && (
        <FilePreviewDialog file={previewFile} onClose={() => setPreviewFile(null)} />
      )}
    </ThemeProvider>
  );
};

export default App;
