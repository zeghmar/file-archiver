import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableRow
} from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { getDocument } from 'pdfjs-dist/build/pdf';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker?url';
import * as mammoth from 'mammoth';
import * as XLSX from 'xlsx';
import type { FileData } from '../types/FileData';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

interface Props {
  file: FileData | null;
  onClose: () => void;
}

const FilePreviewDialog = ({ file, onClose }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPdf, setIsPdf] = useState(false);
  const [wordContent, setWordContent] = useState<string>('');
  const [excelContent, setExcelContent] = useState<any[][]>([]);

  useEffect(() => {
    if (!file) return;

    // عرض PDF
    if (file.type === 'application/pdf' && canvasRef.current) {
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

    // عرض Word
    if (file.name.endsWith('.docx')) {
      file.rawFile.arrayBuffer().then((arrayBuffer) => {
        mammoth.extractRawText({ arrayBuffer })
          .then((result) => setWordContent(result.value))
          .catch(() => setWordContent('تعذر قراءة ملف Word'));
      });
    }

    // عرض Excel
    if (file.name.endsWith('.xls') || file.name.endsWith('.xlsx')) {
      file.rawFile.arrayBuffer().then((arrayBuffer) => {
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];
        setExcelContent(json);
      });
    }

  }, [file]);

  if (!file) return null;

  const isImage = file.type.startsWith('image/');

  return (
    <Dialog open={!!file} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>معاينة الملف - {file.name}</DialogTitle>
      <DialogContent dividers>

        {/* عرض الصور */}
        {isImage && (
          <Box display="flex" justifyContent="center">
            <img
              src={URL.createObjectURL(file.rawFile)}
              alt={file.name}
              style={{ maxWidth: '100%', maxHeight: '500px' }}
            />
          </Box>
        )}

        {/* عرض PDF */}
        {isPdf && (
          <Box display="flex" justifyContent="center">
            <canvas ref={canvasRef} />
          </Box>
        )}

        {/* عرض Word */}
        {wordContent && (
          <Typography whiteSpace="pre-wrap" sx={{ fontSize: '0.9rem' }}>
            {wordContent}
          </Typography>
        )}

        {/* عرض Excel */}
        {excelContent.length > 0 && (
          <Table size="small">
            <TableBody>
              {excelContent.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <TableCell key={cellIndex}>{cell}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {/* إذا لم يتمكن من العرض */}
        {!isImage && !isPdf && !wordContent && excelContent.length === 0 && (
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
