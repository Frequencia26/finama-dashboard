import { Grid, Stack, Typography } from "@mui/material"
import theme from "../../styles/theme"
import HomeCard from "../Home/components/Card"
import Button from "../../components/Button"
import CardGrafico from "../ResultadosEspecificos/components/CardGrafico"

export default function ResultadosEspecificos() {
    return (
        <Stack alignItems='center' marginTop={7}>
            <Typography fontWeight='bold' fontSize={30} color={theme.palette.primary.main}>
                RESULTADOS - CURSO
            </Typography>
            <Grid container marginTop={3} width='100%'>
                <Grid size={{ xs: 1, sm: 3 }} />
                <Grid container size={{ xs: 10, sm: 6 }} spacing={4}>
                    <Grid size={6}>
                        <HomeCard sx={{ minHeight: 100 }}>
                            <Typography>
                                Acesse os resultados por turma ou professores da disciplina de Direito.
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid size={6}>
                                    <Button fullWidth>
                                        Turmas
                                    </Button>
                                </Grid>
                                <Grid size={6}>
                                    <Button fullWidth>
                                        Professores
                                    </Button>
                                </Grid>
                            </Grid>
                        </HomeCard>
                    </Grid>
                    <Grid size={6}>
                        <HomeCard
                            title='Para imprimir os resultados, clique no botão abaixo.'
                            buttonText='Imprimir página'
                            sx={{ minHeight: 100 }}
                        />
                    </Grid>

                    <Grid size={12}>
                        <CardGrafico
                            title="1 - Avalie o desempenho do administrador(a) do grupo da sua turma ao responder às perguntas no WhatsApp"
                            buttonText="seio la"
                        />
                    </Grid>
                </Grid>
                <Grid size={{ xs: 1, sm: 3 }} />
            </Grid>
        </Stack>
    )
}