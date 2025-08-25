import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import axios from "axios";
import type { User } from "../types/User";

interface Props {
  user: User; // المستخدم الذي سجل الدخول
  onLogout: () => void; // 🔥 أضفنا تسجيل الخروج
}

const Dashboard = ({ user, onLogout }: Props) => {
  const [users, setUsers] = useState<User[]>([]);
  const [open, setOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    role: "user",
  });

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users");
      const data = res.data as User[];
      setUsers(data);
    } catch (err) {
      console.error("خطأ في جلب المستخدمين:", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:5000/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("خطأ في الحذف:", err);
    }
  };

  const handleAdd = async () => {
    try {
      await axios.post("http://localhost:5000/register", newUser);
      setOpen(false);
      setNewUser({ username: "", password: "", role: "user" });
      fetchUsers();
    } catch (err) {
      console.error("خطأ في الإضافة:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        لوحة التحكم
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        مرحباً {user.username} 👋 (الدور: {user.role})
      </Typography>

      {/* 🔥 زر تسجيل الخروج */}
      <Button
        variant="outlined"
        color="secondary"
        onClick={onLogout}
        sx={{ mb: 2 }}
      >
        تسجيل الخروج
      </Button>

      <Button
        variant="contained"
        color="primary"
        onClick={() => setOpen(true)}
        sx={{ mb: 2, ml: 2 }}
      >
        إضافة مستخدم جديد
      </Button>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>المعرف</TableCell>
              <TableCell>اسم المستخدم</TableCell>
              <TableCell>الدور</TableCell>
              <TableCell>إجراءات</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.id}</TableCell>
                <TableCell>{u.username}</TableCell>
                <TableCell>{u.role}</TableCell>
                <TableCell>
                  <Button color="error" onClick={() => handleDelete(u.id)}>
                    حذف
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* نافذة إضافة مستخدم */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>إضافة مستخدم جديد</DialogTitle>
        <DialogContent>
          <TextField
            label="اسم المستخدم"
            fullWidth
            margin="normal"
            value={newUser.username}
            onChange={(e) =>
              setNewUser({ ...newUser, username: e.target.value })
            }
          />
          <TextField
            label="كلمة المرور"
            type="password"
            fullWidth
            margin="normal"
            value={newUser.password}
            onChange={(e) =>
              setNewUser({ ...newUser, password: e.target.value })
            }
          />
          <TextField
            label="الدور"
            fullWidth
            margin="normal"
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            placeholder="user أو admin"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>إلغاء</Button>
          <Button onClick={handleAdd} variant="contained">
            إضافة
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
