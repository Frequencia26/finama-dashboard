import { Snackbar, type SnackbarProps } from "@mui/material";

interface Parameters extends SnackbarProps {
}

export default function Alert({ ...props }: Parameters) {
    return (
        <Snackbar
            autoHideDuration={5000}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            slotProps={{ content: { sx: { bgcolor: '#ff4141ff', fontWeight: 500 } } }}
            {...props}
        />
    )
}