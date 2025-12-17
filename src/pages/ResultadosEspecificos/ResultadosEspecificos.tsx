import { Backdrop, CircularProgress, Grid, Stack, Typography } from "@mui/material"
import theme from "../../styles/theme"
import HomeCard from "../Home/components/Card"
import Button from "../../components/Button"
import CardGrafico from "./components/CardGrafico"
import { useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import Alert from "../Home/components/Alert"
import axios from "../../axios/createAxios"
import type Pergunta from "../../types/Pergunta"
import type Resposta from "../../types/Resposta"

export default function ResultadosEspecificos() {
    const [isAlertOpen, setAlertOpen] = useState(false);
    const [alertText, setAlertText] = useState('');
    const [isFetching, setFetching] = useState(false);
    const { state } = useLocation();

    const [perguntas, setPerguntas] = useState<Pergunta[]>([]);
    const [respostas, setRespostas] = useState<Resposta[]>([]);

    function setErrorText(error: string) {
        setAlertOpen(true); setAlertText(error);
    }

    useEffect(() => {
        (async () => {
            try {
                setFetching(true);
                const resPerguntas = await axios.get('/perguntas/1');

                if (resPerguntas.data) {
                    const perguntas = resPerguntas.data as Pergunta[];
                    setPerguntas(perguntas);

                    const resRespostas = await axios.post('/respostas/filtrarperguntas', { perguntas: perguntas.map(o => o.id_pergunta), ...state.filtro });
                    if (resRespostas.data)
                        setRespostas(resRespostas.data);
                }
            } catch {
                setErrorText('Falha ao buscar perguntas!');
            } finally {
                setFetching(false);
            }
        })();
    }, []);

    return (
        <Stack alignItems='center' marginTop={7}>
            <Typography fontWeight='bold' fontSize={30} color={theme.palette.primary.main}>
                RESULTADOS - {state.titulo}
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
                    {
                        perguntas.map((o, i) =>
                            <Grid key={i} size={12}>
                                <CardGrafico
                                    sequencia={i + 1}
                                    pergunta={o}
                                    respostas={respostas.filter(e => e.id_pergunta === o.id_pergunta)}
                                />
                            </Grid>
                        )
                    }
                </Grid>
                <Grid size={{ xs: 1, sm: 3 }} />
            </Grid>
            <Alert
                open={isAlertOpen}
                message={alertText}
            />
            <Backdrop open={isFetching}>
                <CircularProgress />
            </Backdrop>
        </Stack>
    )
}