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
import type ServerResponse from "../../types/ServerResponse"

export default function ResultadosGerais() {
    const [isAlertOpen, setAlertOpen] = useState(false);
    const [alertText, setAlertText] = useState('');
    const [isFetching, setFetching] = useState(false);
    const [visualizacao, setVisualizacao] = useState(2);

    const [cursos, setCursos] = useState<Curso[]>([]);
    const [respostas, setRespostas] = useState<{ resposta: Resposta[], body: ServerResponse[] }>({ resposta: [], body: [] });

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

                    const resRespostas = await axios.post('/respostas/filtrarperguntas/1', { perguntas: perguntas.map(o => o.id_pergunta) });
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
        <Stack alignItems='center' marginTop={7} sx={{ '@media print': { marginTop: 0 } }}>
            <Typography textAlign='center' fontWeight='bold' fontSize={30} color={theme.palette.primary.main} sx={{ '@media print': { color: 'black', fontSize: 22 } }}>
                RESULTADOS - CURSO
            </Typography>

            <Grid container marginTop={3} width='100%' sx={{ '@media print': { marginTop: 0 } }}>
                <Grid size={{ sm: 1, md: 3 }} />

                <Grid container size={{ sm: 10, md: 6 }} spacing={4} sx={{ '@media print': { gap: 2 } }}>
                    <Grid size={12}>
                        <Card sx={{
                            border: '1px solid #a8a8a8ff',
                            padding: 4,
                            borderRadius: 3,
                            displayPrint: 'none'
                        }}>
                            <Stack spacing={2} alignItems='center'>
                                <Typography textAlign='center'>
                                    Para imprimir o resultado geral, clique no botão abaixo.
                                </Typography>
                                <Grid container>
                                    <Button onClick={() => window.print()}>
                                        Imprimir Página
                                    </Button>
                                </Grid>
                            </Stack>
                        </Card>
                    </Grid>

                    {
                        respostas.body.map((o, i) =>
                            <Grid key={i} size={12}>
                                <CardGrafico
                                    sequencia={i + 1}
                                    cursos={cursos}
                                    respostas={o}
                                    visualizacao={visualizacao}
                                    setVisualizacao={setVisualizacao}
                                />
                            </Grid>
                        )
                    }
                </Grid>

                <Grid size={{ sm: 1, md: 3 }} />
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