import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
type Option = {
  name: string;
  value: string;
};

type InputType = 'select' | 'text';

type InputProps = {
  label: string;
  placeholder: string;
  type: InputType;
  options?: Option[];
  handleChangeSelect?: (event: SelectChangeEvent) => void;
  valueSelect?: string;
};

function Input({
  label,
  placeholder,
  type,
  options,
  handleChangeSelect,
  valueSelect,
}: InputProps) {
  return (
    <FormControl fullWidth>
      <InputLabel>{label}</InputLabel>
      {type === 'text' && (
        <OutlinedInput label={label} placeholder={placeholder} fullWidth />
      )}
      {type === 'select' && (
        <Select value={valueSelect} onChange={handleChangeSelect} label={label}>
          {options &&
            options.length &&
            options.map((opt) => (
              <MenuItem value={opt.name} key={opt.name}>
                {opt.value}
              </MenuItem>
            ))}
        </Select>
      )}
    </FormControl>
  );
}

export default Input;
