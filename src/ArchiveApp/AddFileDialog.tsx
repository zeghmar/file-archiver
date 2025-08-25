import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Stack,
} from '@mui/material';
import { useRef, useState } from 'react';
import type { FileData } from '../types/FileData';



interface Props {
  open: boolean;
  onClose: () => void;
  onFileAdded: (file: FileData) => void;
  existingFolders: string[];
}

export default function AddFileDialog({ open, onClose, onFileAdded, existingFolders }: Props) {
  const [folderName, setFolderName] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (!file || !folderName.trim()) return;

    const newFile: FileData = {
      id: crypto.randomUUID(),
      name: file.name,
      type: file.type,
      size: file.size,
      rawFile: file,
      createdAt: new Date().toISOString(),
      folder: folderName.trim(),
    };

    onFileAdded(newFile);
    setFile(null);
    setFolderName('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>إضافة ملف</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            select
            label="اختر مجلد موجود"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            fullWidth
          >
            {existingFolders.map((folder) => (
              <MenuItem key={folder} value={folder}>
                {folder}
              </MenuItem>
            ))}
            <MenuItem value="">-- مجلد جديد --</MenuItem>
          </TextField>

          <TextField
            label="أو اكتب اسم مجلد جديد"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            fullWidth
          />

          <Button
            variant="outlined"
            onClick={() => fileInputRef.current?.click()}
          >
            {file ? `✅ ${file.name}` : 'اختر ملف'}
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            hidden
            onChange={(e) => {
              if (e.target.files?.[0]) {
                setFile(e.target.files[0]);
              }
            }}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>إلغاء</Button>
        <Button onClick={handleAdd} variant="contained" disabled={!file || !folderName.trim()}>
          إضافة
        </Button>
      </DialogActions>
    </Dialog>
  );
}
