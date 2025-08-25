import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import FileUploadButton from "./FileUploadButton";
import type { User } from "../types/User";

interface Props {
  onFileSelected: (file: File, folder: string) => void;
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  folders: string[];
  user: User;
  onLogout: () => void;
}

const Header = ({ onFileSelected, darkMode, setDarkMode, folders, user, onLogout }: Props) => {
  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">
          مرحباً {user.username} 👋 ({user.role})
        </Typography>

        <div style={{ display: "flex", gap: "10px" }}>
          <FileUploadButton onFileSelect={onFileSelected} folders={folders} />
          <Button color="inherit" onClick={onLogout}>
            تسجيل الخروج
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
