import { IconButton } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import type { Dispatch, SetStateAction } from 'react';

interface Props {
  darkMode: boolean;
  setDarkMode: Dispatch<SetStateAction<boolean>>;
}

const ThemeToggle = ({ darkMode, setDarkMode }: Props) => {
  return (
    <IconButton
      onClick={() => setDarkMode((prev) => !prev)}
      color="inherit"
    >
      {darkMode ? <Brightness7 /> : <Brightness4 />}
    </IconButton>
  );
};

export default ThemeToggle;
