import { useState } from 'react';
import type {ChangeEvent } from 'react';
import { Button, Input, Box } from '@mui/material';
import type { FileData } from '../types/FileData';

interface Props {
  onUpload: (file: FileData) => void;
}

const FileUpload = ({ onUpload }: Props) => {
  const [file, setFile] = useState<File | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) return alert('يرجى اختيار ملف أولاً');

    const reader = new FileReader();
    reader.onload = () => {
      const content = reader.result as string;

      const fileData: FileData = {
        id: Date.now,
      name: file.name,
     size: file.size,
      type: file.type,
     createdAt: new Date().toISOString(),
      
      rawFile: file,
      };

      onUpload(fileData);
      setFile(null);
    };

    reader.readAsDataURL(file); // تحويل إلى base64
  };

  return (
    <Box display="flex" gap={2} flexWrap="wrap">
      <Input type="file" onChange={handleChange} />
      <Button variant="contained" onClick={handleUpload} disabled={!file}>
        رفع الملف
      </Button>
    </Box>
  );
};

export default FileUpload;
