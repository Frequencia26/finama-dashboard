import { Backdrop, CircularProgress, Grid, Stack, Typography } from "@mui/material"
import theme from "../../styles/theme"
import HomeCard from "../Home/components/Card"
import Button from "../../components/Button"
import CardGrafico from "./components/CardGrafico"
import { useLocation, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import Alert from "../Home/components/Alert"
import axios from "../../axios/createAxios"
import type Pergunta from "../../types/Pergunta"
import type Resposta from "../../types/Resposta"
import type ServerResponse from "../../types/ServerResponse"

export default function ResultadosEspecificos() {
    const [isAlertOpen, setAlertOpen] = useState(false);
    const [alertText, setAlertText] = useState('');
    const [isFetching, setFetching] = useState(false);
    const [visualizacao, setVisualizacao] = useState(2);
    const { state } = useLocation();
    const navigate = useNavigate();

    const [respostas, setRespostas] = useState<{ resposta: Resposta[], body: ServerResponse[] }>({ resposta: [], body: [] });

    const isMainPage = state?.cargo === 1 && !state?.filtro?.id_turma && !state?.agrupamento;

    function setErrorText(error: string) {
        setAlertOpen(true); setAlertText(error);
    }

    useEffect(() => {
        (async () => {
            try {
                setFetching(true);
                const resPerguntas = await axios.get('/perguntas/' + state.cargo);

                if (resPerguntas.data) {
                    const perguntas = resPerguntas.data as Pergunta[];

                    const resRespostas = await axios.post('/respostas/filtrarperguntas/0', { perguntas: perguntas.map(o => o.id_pergunta), ...state.filtro });
                    console.log(resRespostas);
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
        <Stack alignItems='center' marginTop={7} sx={{ '@media print': { marginTop: 0 } }}>
            <Typography textAlign='center' fontWeight='bold' fontSize={30} color={theme.palette.primary.main} sx={{ '@media print': { color: 'black', fontSize: 22 } }}>
                RESULTADOS - {state.titulo}
            </Typography>

            <Grid container marginTop={3} width='100%'>
                <Grid size={{ sm: 1, md: 3 }} />

                <Grid container size={{ sm: 10, md: 6 }} spacing={4}>
                    {
                        isMainPage &&
                        <Grid size={6} sx={{ displayPrint: 'none' }}>
                            <HomeCard sx={{ minHeight: 100 }}>
                                <Typography>
                                    Acesse os resultados por turma ou professores da disciplina de Direito.
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Button fullWidth onClick={() => navigate('/turmas', { state: state.curso })}>
                                            Turmas
                                        </Button>
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Button fullWidth onClick={() => navigate('/professores', { state: state.curso })}>
                                            Professores
                                        </Button>
                                    </Grid>
                                </Grid>
                            </HomeCard>
                        </Grid>
                    }
                    <Grid size={isMainPage ? 6 : 12} sx={{ displayPrint: 'none' }}>
                        <HomeCard sx={{
                            border: '1px solid #a8a8a8ff',
                            padding: 4,
                            borderRadius: 3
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
                        </HomeCard>
                    </Grid>
                    {
                        respostas.body.map((o, i) =>
                            <Grid key={i} size={12}>
                                <CardGrafico
                                    sequencia={i + 1}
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