import { Grid, Stack, Typography } from "@mui/material"
import logo from '../../resources/logo-finama.png'
import theme from "../../styles/theme"
import Card from "./components/Card"
import { useNavigate } from "react-router-dom"

export default function Home() {
    const navigate = useNavigate();

    return (
        <Stack alignItems='center'>
            <img src={logo} style={{ maxWidth: 750 }} />
            <Typography fontWeight='bold' fontSize={30} color={theme.palette.primary.main}>
                RESULTADOS
            </Typography>
            <Typography fontWeight='bold' fontSize={24}>
                Veja os resultados da pesquisa CPA 2024.1
            </Typography>
            <Grid container marginTop={3} width='100%'>
                <Grid size={{ xs: 1, sm: 3 }} />
                <Grid container size={{ xs: 10, sm: 6 }} spacing={4}>
                    <Grid size={6}>
                        <Card
                            title='Acesse o resultado geral da pesquisa com dados acumulados de todos os cursos.'
                            buttonText='Resultado Geral'
                        />
                    </Grid>
                    <Grid size={6}>
                        <Card
                            title='Acesse o resultado geral da pesquisa com dados acumulados de todos os cursos.'
                            buttonText='Resultado Geral'
                            onClick={() => navigate('/curso')}
                        />
                    </Grid>
                </Grid>
                <Grid size={{ xs: 1, sm: 3 }} />
            </Grid>
        </Stack>
    )
}