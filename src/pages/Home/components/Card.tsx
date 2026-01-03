import { Card as CardMui, Stack, Typography, type CardProps } from "@mui/material"
import Button from "../../../components/Button";

interface Parameters extends CardProps {
    title?: string;
    buttonText?: string;
    onClick?: () => any;
}

export default function Card({ title, buttonText, onClick, ...props }: Parameters) {
    return (
        <CardMui {...props} sx={{
            border: '1px solid #a8a8a8ff',
            padding: 4,
            borderRadius: 3,
            height: '70%',
            boxShadow: 'none',
            ...props.sx
        }}>
            <Stack spacing={2} height='100%' justifyContent='center'>
                {
                    !props.children ? <>
                        <Typography>
                            {title}
                        </Typography>
                        <Button onClick={onClick}>
                            {buttonText}
                        </Button>
                    </> : props.children
                }
            </Stack>
        </CardMui>
    )
}