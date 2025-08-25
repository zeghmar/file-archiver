import { useState } from "react";
import { TextField, Button, Paper, Box } from "@mui/material";
import axios from "axios";
import type { User } from "../types/User";

interface Props {
  onAdd: (user: User) => void;
}

const UserForm = ({ onAdd }: Props) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post<{ success: boolean; user: User }>(
        "http://localhost:5000/users",
        { username, password }
      );
      if (res.data.success) {
        onAdd(res.data.user);
        setUsername("");
        setPassword("");
      }
    } catch (err) {
      console.error("خطأ في إضافة المستخدم:", err);
    }
  };

  return (
    <Paper sx={{ p: 2 }}>
      <form onSubmit={handleSubmit}>
        <Box display="flex" gap={2}>
          <TextField
            label="اسم المستخدم"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <TextField
            label="كلمة المرور"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" variant="contained">
            إضافة
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default UserForm;
