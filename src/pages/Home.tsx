import { Stack, Typography } from "@mui/material"
import logo from '../resources/logo-finama.png'
import theme from "../styles/theme"

export default function Home() {
    return (
        <Stack alignItems='center'>
            <img src={logo} style={{ maxWidth: 750 }} />
            <Typography fontWeight='bold' fontSize={30} color={theme.palette.primary.main}>
                RESULTADOS
            </Typography>
            <Typography fontWeight='bold' fontSize={24}>
                Veja os resultados da pesquisa CPA 2024.1
            </Typography>
        </Stack>
    )
}