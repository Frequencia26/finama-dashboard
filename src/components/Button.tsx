import { Button as ButtonMui, type ButtonProps } from "@mui/material";

interface Parameters extends ButtonProps { }

export default function Button({ ...props }: Parameters) {
    return (
        <ButtonMui variant='contained' {...props}>
        </ButtonMui>
    )
}