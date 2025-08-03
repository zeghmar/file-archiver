import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';

interface Props {
  filter: 'all' | 'pdf' | 'word' | 'excel';
  setFilter: (value: 'all' | 'pdf' | 'word' | 'excel') => void;
}

const FilterSelect = ({ filter, setFilter }: Props) => {
  const handleChange = (e: SelectChangeEvent) => {
    setFilter(e.target.value as 'all' | 'pdf' | 'word' | 'excel');
  };

  return (
    <FormControl fullWidth>
      <InputLabel id="filter-label">نوع الملف</InputLabel>
      <Select
        labelId="filter-label"
        value={filter}
        label="نوع الملف"
        onChange={handleChange}
      >
        <MenuItem value="all">📄 الكل</MenuItem>
        <MenuItem value="pdf">📕 PDF</MenuItem>
        <MenuItem value="word">📝 Word</MenuItem>
        <MenuItem value="excel">📊 Excel</MenuItem>
      </Select>
    </FormControl>
  );
};

export default FilterSelect;
