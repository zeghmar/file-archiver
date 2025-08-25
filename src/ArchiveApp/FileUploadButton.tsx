import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  MenuItem,
} from '@mui/material';
import { useRef, useState } from 'react';

interface Props {
  onFileSelect: (file: File, folder: string) => void;
  folders: string[];
}

const FileUploadButton = ({ onFileSelect, folders }: Props) => {
  const [open, setOpen] = useState(false);
  const [folder, setFolder] = useState('');
  const [newFolder, setNewFolder] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => setOpen(true);

  const handleConfirm = () => {
    const finalFolder = newFolder.trim() || folder;
    setOpen(false);
    setTimeout(() => {
      fileInputRef.current?.click();
    }, 0);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const finalFolder = newFolder.trim() || folder;
    if (file) {
      onFileSelect(file, finalFolder); // ممكن يكون folder = ""
      setFolder('');
      setNewFolder('');
    }
  };

  return (
    <>
      <Button variant="contained" onClick={handleClick}>
        إضافة ملف
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>اختر مجلدًا أو أدخل مجلدًا جديدًا (اختياري)</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            label="المجلدات"
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
            sx={{ mb: 2 }}
          >
            <MenuItem value="">بدون مجلد</MenuItem>
            {folders.map((f) => (
              <MenuItem key={f} value={f}>
                {f}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="مجلد جديد"
            value={newFolder}
            onChange={(e) => setNewFolder(e.target.value)}
            placeholder="يمكن تركه فارغًا"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>إلغاء</Button>
          <Button onClick={handleConfirm}>تأكيد</Button>
        </DialogActions>
      </Dialog>

      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
    </>
  );
};

export default FileUploadButton;
