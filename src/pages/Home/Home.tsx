import { Backdrop, CircularProgress, Grid, Stack, Typography } from "@mui/material"
import logo from '../../resources/logo-finama.png'
import theme from "../../styles/theme"
import Card from "./components/Card"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import type Curso from "../../types/Curso"
import axios from "../../axios/createAxios"
import Alert from "./components/Alert"
import Button from "../../components/Button"

export default function Home() {
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [isAlertOpen, setAlertOpen] = useState(false);
    const [alertText, setAlertText] = useState('');
    const [isFetching, setFetching] = useState(false);
    const navigate = useNavigate();

    function setErrorText(error: string) {
        setAlertOpen(true); setAlertText(error);
    }

    useEffect(() => {
        setFetching(true);
        axios.get('/cursos')
            .then(res => {
                if (res.data)
                    setCursos(res.data);
            })
            .catch(() => setErrorText('Houve algum erro ao buscar cursos!'))
            .finally(() => setFetching(false));
    }, []);

    return (<>
        <Stack alignItems='center' marginBottom={5}>
            <img src={logo} style={{ maxWidth: 750, width: '100%' }} />
            <Typography fontWeight='bold' fontSize={30} color={theme.palette.primary.main}>
                RESULTADOS
            </Typography>
            <Typography fontWeight='bold' fontSize={24}>
                Veja os resultados da pesquisa CPA 2025.2
            </Typography>
            <Grid container marginTop={3} width='100%'>
                <Grid size={{ sm: 1, md: 3 }} />

                <Grid container size={{ sm: 10, md: 6 }} spacing={4} justifyContent='center'>
                    <Grid size={{ sm: 12, md: 6 }}>
                        <Card
                            title='Acesse o resultado geral da pesquisa com dados acumulados de todos os cursos.'
                            buttonText='Resultado Geral'
                            onClick={() => navigate('/geral')}
                        />
                    </Grid>
                    {
                        cursos.map(o =>
                            <Grid size={{ sm: 12, md: 6 }}>
                                <Card
                                    title={`Acesse o resultado da pesquisa com dados para o curso de ${o.nome_curso}.`}
                                    buttonText={o.nome_curso}
                                    onClick={() => navigate('/resultados', { state: { cargo: 1, titulo: o.nome_curso, filtro: { id_curso: o.id_curso }, curso: o } })}
                                />
                            </Grid>
                        )
                    }
                    <Grid size={{ sm: 12, md: 6 }}>
                        <Card
                            title='Acesse o resultado da pesquisa com respostas dos professores.'
                            buttonText='Docentes'
                            onClick={() => navigate('/resultados', { state: { cargo: 2, titulo: 'Professores' } })}
                        />
                    </Grid>
                    <Grid size={{ sm: 12, md: 6 }}>
                        <Card>
                            <Button onClick={() => window.open('https://finama.pages.dev')}>
                                ACESSAR FORMULÁRIO
                            </Button>
                            <Button onClick={() => window.open('https://adm-finama.pages.dev')}>
                                ACESSAR SISTEMA DE ADMINISTRADOR
                            </Button>
                        </Card>
                    </Grid>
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
        <Typography textAlign='right'>
            versão 1.0.0
        </Typography>
    </>
    )
}