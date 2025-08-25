import { useState } from "react";
import { Box, Container, Grid, CssBaseline } from "@mui/material";
import FileCard from "./FileCard";
import FileUploadButton from "./FileUploadButton";
import FolderFilter from "./FolderFilter";
import Header from "./Header";
import FilePreviewDialog from "./FilePreviewDialog";
import type { FileData } from "../types/FileData";
import type { User } from "../types/User";
import { v4 as uuidv4 } from "uuid";

interface Props {
  user: User;
  onLogout: () => void;
}

const ArchiveApp = ({ user, onLogout }: Props) => {
  const [darkMode, setDarkMode] = useState(false);
  const [files, setFiles] = useState<FileData[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string>("");
  const [previewFile, setPreviewFile] = useState<FileData | null>(null);

  const handleFileSelected = (file: File, folder: string) => {
    const newFile: FileData = {
      id: uuidv4(),
      name: file.name,
      size: file.size,
      type: file.type,
      createdAt: new Date().toISOString(),
      folder: folder || "بدون مجلد",
      rawFile: file,
    };
    setFiles((prev) => [...prev, newFile]);
  };

  const handleDelete = (id: string) => {
    setFiles((prev) => prev.filter((file) => file.id !== id));
  };

  const handlePreview = (file: FileData) => {
    setPreviewFile(file);
  };

  const folders = Array.from(new Set(files.map((file) => file.folder)));
  const filteredFiles = selectedFolder
    ? files.filter((file) => file.folder === selectedFolder)
    : files;

  return (
    <>
      <CssBaseline />
      <Header
        onFileSelected={handleFileSelected}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        folders={folders}
        user={user}
        onLogout={onLogout}
      />

      <Container sx={{ mt: 2 }}>
        <FolderFilter
          folders={folders}
          selected={selectedFolder}
          onChange={setSelectedFolder}
        />

        <Grid container spacing={0.5} mt={1}>
          {filteredFiles.map((file) => (
            <Grid item xs={6} sm={4} md={3} lg={2.4} xl={2.4} key={file.id}>
              <FileCard
                file={file}
                onDelete={handleDelete}
                onPreview={handlePreview}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      <FilePreviewDialog
        file={previewFile}
        onClose={() => setPreviewFile(null)}
      />
    </>
  );
};

export default ArchiveApp;
