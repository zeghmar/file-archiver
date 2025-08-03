import { Box, Typography } from '@mui/material';
import FileCard from './FileCard';
import type { FileData } from '../types/FileData';

interface Props {
  files: FileData[];
  onDelete: (id: string) => void;
  onPreview: (file: FileData) => void;
}

const FileList = ({ files, onDelete, onPreview }: Props) => {
  if (files.length === 0) {
    return <Typography textAlign="center">لا توجد ملفات حالياً</Typography>;
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '3px',
        justifyContent: 'flex-start',
      }}
    >
      {files.map((file) => (
        <Box
          key={file.id}
          sx={{
            flex: '1 1 calc(20% - 3px)', // 100% / 5 - gap
            maxWidth: 'calc(20% - 3px)',
            minWidth: 180,
          }}
        >
          <FileCard file={file} onDelete={onDelete} onPreview={onPreview} />
        </Box>
      ))}
    </Box>
  );
};

export default FileList;

