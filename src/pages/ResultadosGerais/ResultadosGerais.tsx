import { Backdrop, CircularProgress, Grid, Stack, Typography } from "@mui/material"
import theme from "../../styles/theme"
import CardGrafico from "./components/CardGrafico"
import Card from "../Home/components/Card"
import Button from "../../components/Button"
import { useEffect, useState } from "react"
import axios from "../../axios/createAxios"
import type Pergunta from "../../types/Pergunta"
import Alert from "../Home/components/Alert"
import type Curso from "../../types/Curso"
import type Resposta from "../../types/Resposta"

export default function ResultadosGerais() {
    const [isAlertOpen, setAlertOpen] = useState(false);
    const [alertText, setAlertText] = useState('');
    const [isFetching, setFetching] = useState(false);

    const [perguntas, setPerguntas] = useState<Pergunta[]>([]);
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [respostas, setRespostas] = useState<Resposta[]>([]);

    function setErrorText(error: string) {
        setAlertOpen(true); setAlertText(error);
    }

    useEffect(() => {
        (async () => {
            try {
                setFetching(true);
                const resPerguntas = await axios.get('/perguntas/1');
                const resCursos = await axios.get('/cursos');

                if (resPerguntas.data) {
                    const perguntas = resPerguntas.data as Pergunta[];
                    setPerguntas(perguntas);

                    const resRespostas = await axios.post('/respostas/filtrarperguntas', { perguntas: perguntas.map(o => o.id_pergunta) });
                    if (resRespostas.data)
                        setRespostas(resRespostas.data);
                }
                if (resCursos.data)
                    setCursos(resCursos.data);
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
                RESULTADOS - CURSO
            </Typography>

            <Grid container marginTop={3} width='100%'>
                <Grid size={{ xs: 1, sm: 3 }} />

                <Grid container size={{ xs: 10, sm: 6 }} spacing={4}>
                    <Grid size={12}>
                        <Card sx={{
                            border: '1px solid #a8a8a8ff',
                            padding: 4,
                            borderRadius: 3,
                        }}>
                            <Stack spacing={2} alignItems='center'>
                                <Typography textAlign='center'>
                                    Para imprimir o resultado geral, clique no botão abaixo.
                                </Typography>
                                <Grid container>
                                    <Button onClick={() => { }}>
                                        Imprimir Página
                                    </Button>
                                </Grid>
                            </Stack>
                        </Card>
                    </Grid>

                    {
                        perguntas.map((o, i) =>
                            <Grid key={i} size={12}>
                                <CardGrafico
                                    sequencia={i + 1}
                                    pergunta={o}
                                    cursos={cursos}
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