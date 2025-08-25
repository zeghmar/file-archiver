import {
  Box,
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Tooltip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DownloadIcon from '@mui/icons-material/Download';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import type { FileData } from '../types/FileData';

interface Props {
  file: FileData;
  onDelete: (id: string) => void;
  onPreview: (file: FileData) => void;
}

const FileCard = ({ file, onDelete, onPreview }: Props) => {
  const formatSize = (size: number) => {
    return size < 1024
      ? `${size} B`
      : size < 1024 * 1024
      ? `${(size / 1024).toFixed(1)} KB`
      : `${(size / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString();

  const downloadFile = () => {
    const url = URL.createObjectURL(file.rawFile);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getFileIcon = () => {
    if (file.type.includes('pdf')) return <PictureAsPdfIcon fontSize="large" color="error" />;
    return <InsertDriveFileIcon fontSize="large" color="primary" />;
  };

  return (
    <Card
      sx={{
        width: '100%',
        minWidth: 150,
        maxWidth: 180,
        p: 1,
        boxShadow: 2,
        borderRadius: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      <CardContent sx={{ p: 1 }}>
        <Box display="flex" justifyContent="center" mb={1}>
          {getFileIcon()}
        </Box>

        <Typography variant="subtitle2" noWrap title={file.name} textAlign="center">
          {file.name}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          textAlign="center"
          mt={1}
          sx={{ fontSize: '0.7rem' }}
        >
          📁 {file.folder} &nbsp; | &nbsp; 💾 {formatSize(file.size)} &nbsp; | &nbsp; 🕒 {formatDate(file.createdAt)}
        </Typography>
      </CardContent>

      <CardActions sx={{ justifyContent: 'space-around', px: 1, pb: 0 }}>
        <Tooltip title="معاينة">
          <IconButton onClick={() => onPreview(file)} size="small">
            <VisibilityIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="تحميل">
          <IconButton onClick={downloadFile} size="small">
            <DownloadIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="حذف">
          <IconButton onClick={() => onDelete(file.id)} size="small">
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
};

export default FileCard;
