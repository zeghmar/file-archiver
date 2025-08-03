import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
} from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist/build/pdf';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker?url';

import type { FileData } from '../types/FileData';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;
interface Props {
  file: FileData | null;
  onClose: () => void;
}

const FilePreviewDialog = ({ file, onClose }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPdf, setIsPdf] = useState(false);

  useEffect(() => {
    if (file && file.type === 'application/pdf' && canvasRef.current) {
      setIsPdf(true);
      const renderPdf = async () => {
        const pdf = await getDocument(URL.createObjectURL(file.rawFile)).promise;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = canvasRef.current!;
        const context = canvas.getContext('2d');
        if (!context) return;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: context, viewport }).promise;
      };

      renderPdf();
    } else {
      setIsPdf(false);
    }
  }, [file]);

  if (!file) return null;

  const isImage = file.type.startsWith('image/');
  const isWord = file.name.endsWith('.doc') || file.name.endsWith('.docx');
  const isExcel = file.name.endsWith('.xls') || file.name.endsWith('.xlsx');

  const openInGoogleDocs = () => {
    const blob = new Blob([file.rawFile], { type: file.type });
    const fileUrl = URL.createObjectURL(blob);
    window.open(`https://docs.google.com/viewer?url=${fileUrl}`, '_blank');
  };

  return (
    <Dialog open={!!file} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>معاينة الملف - {file.name}</DialogTitle>
      <DialogContent dividers>
        {isImage && (
          <Box display="flex" justifyContent="center">
            <img
              src={URL.createObjectURL(file.rawFile)}
              alt={file.name}
              style={{ maxWidth: '100%', maxHeight: '500px' }}
            />
          </Box>
        )}

        {isPdf && (
          <Box display="flex" justifyContent="center">
            <canvas ref={canvasRef} />
          </Box>
        )}

        {(isWord || isExcel) && (
          <Box>
            <Typography color="text.secondary">
              لا يمكن عرض هذا الملف مباشرة. يمكنك فتحه في Google Docs أو تحميله.
            </Typography>
            <Button onClick={openInGoogleDocs} sx={{ mt: 2 }} variant="contained">
              فتح في Google Docs
            </Button>
          </Box>
        )}

        {!isImage && !isPdf && !isWord && !isExcel && (
          <Typography color="text.secondary">لا يمكن عرض هذا النوع من الملفات.</Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>إغلاق</Button>
      </DialogActions>
    </Dialog>
  );
};

export default FilePreviewDialog;
