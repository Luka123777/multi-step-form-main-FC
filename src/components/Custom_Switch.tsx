import Switch from '@mui/material/Switch';
import type { SwitchProps } from '@mui/material/Switch';

export function Custom_Switch(props: SwitchProps) {
  return (
    <Switch
      {...props} // <-- esto hace que funcionen checked, onChange, className, etc.
      sx={{
        width: 48,
        height: 25,
        padding: 0,

        "& .MuiSwitch-switchBase": {
          padding: 0.5,
          "&.Mui-checked": {
            transform: "translateX(22px)",
            color: "#fff",
            "& + .MuiSwitch-track": {
              backgroundColor: "#02295a",
              opacity: '1'
            },
          },
        },

        "& .MuiSwitch-thumb": {
          width: 16.5,
          height: 16.5,
        },

        "& .MuiSwitch-track": {
          borderRadius: 20,
          backgroundColor: "#ccc",
          opacity: 1,
        },
      }}
    />
  );
}