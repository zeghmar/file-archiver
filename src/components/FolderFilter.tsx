// components/FolderFilter.tsx
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

interface Props {
  folders: string[];
  selected: string;
  onChange: (value: string) => void;
}

const FolderFilter = ({ folders, selected, onChange }: Props) => {
  return (
    <FormControl fullWidth size="small">
      <InputLabel id="folder-filter-label">المجلد</InputLabel>
      <Select
        labelId="folder-filter-label"
        value={selected}
        label="المجلد"
        onChange={(e) => onChange(e.target.value)}
      >
        <MenuItem value="">الكل</MenuItem>
        {folders.map((folder) => (
          <MenuItem key={folder} value={folder}>
            {folder}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default FolderFilter;
