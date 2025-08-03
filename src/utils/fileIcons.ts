import { createElement, type ReactElement } from 'react';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import TableChartIcon from '@mui/icons-material/TableChart';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

export const getFileIcon = (type: string): ReactElement => {
  if (type.includes('pdf')) return createElement(PictureAsPdfIcon, { color: 'error' });
  if (type.includes('word') || type.includes('doc'))
    return createElement(DescriptionIcon, { color: 'primary' });
  if (type.includes('excel') || type.includes('sheet'))
    return createElement(TableChartIcon, { color: 'success' });
  return createElement(InsertDriveFileIcon);
};
