import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import FileUploadButton from './FileUploadButton';

interface Props {
  onFileSelected: (file: File, folder: string) => void;
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  folders: string[];
}

const Header = ({ onFileSelected, darkMode, setDarkMode, folders }: Props) => {
  return (
    <AppBar position="static">
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6">أرشفة الملفات</Typography>
        <div style={{ display: 'flex', gap: 8 }}>
          <FileUploadButton onFileSelect={onFileSelected} folders={folders} />
          <IconButton onClick={() => setDarkMode(!darkMode)} color="inherit">
            <Brightness4Icon />
          </IconButton>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
