import { useState } from "react";
import {
  Button,
  TextField,
  Box,
  Typography,
  Paper,
  Alert,
} from "@mui/material";
import axios from "axios";
import type { User } from "../types/User";
import type { LoginResponse } from "../types/LoginResponse";

interface Props {
  onLogin: (user: User) => void;
}

const Login = ({ onLogin }: Props) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post<LoginResponse>("http://localhost:5000/login", {
        username,
        password,
      });

      const data = res.data; // الآن data صار LoginResponse وليس unknown

      if (data.success && data.user && data.token) {
        localStorage.setItem("token", data.token);
        onLogin(data.user);
      } else {
        setError(data.message || "خطأ في تسجيل الدخول");
      }
    } catch (err) {
      console.error("❌ Login error:", err);
      setError("فشل الاتصال بالسيرفر");
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
    >
      <Paper sx={{ p: 4, minWidth: 300 }}>
        <Typography variant="h6" mb={2} textAlign="center">
          تسجيل الدخول
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="اسم المستخدم"
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            fullWidth
            label="كلمة المرور"
            type="password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <Alert severity="error" sx={{ mt: 1 }}>
              {error}
            </Alert>
          )}

          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            دخول
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Login;
