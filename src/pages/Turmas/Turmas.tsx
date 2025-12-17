import { Backdrop, CircularProgress, Grid, Stack, Typography } from "@mui/material"
import logo from '../../resources/logo-finama.png'
import theme from "../../styles/theme"
import { useLocation, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import type Curso from "../../types/Curso"
import axios from "../../axios/createAxios"
import Card from "../Home/components/Card"
import Alert from "../Home/components/Alert"

export default function Turmas() {
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [isAlertOpen, setAlertOpen] = useState(false);
    const [alertText, setAlertText] = useState('');
    const [isFetching, setFetching] = useState(false);
    const navigate = useNavigate();

    const { state } = useLocation();
    const curso = state as Curso;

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

    return (
        <Stack alignItems='center'>
            <img src={logo} style={{ maxWidth: 750 }} />
            <Typography fontWeight='bold' fontSize={30} color={theme.palette.primary.main}>
                TURMAS - {curso.nome_curso}
            </Typography>
            <Grid container marginTop={3} width='100%'>
                <Grid size={{ xs: 1, sm: 3 }} />
                <Grid container size={{ xs: 10, sm: 6 }} spacing={4}>
                    <Grid size={6}>
                        <Card
                            title='Acesse o resultado geral da pesquisa com dados acumulados de todos os cursos.'
                            buttonText='Resultado Geral'
                            onClick={() => navigate('/geral')}
                        />
                    </Grid>
                    {
                        cursos.map(o =>
                            <Grid size={6}>
                                <Card
                                    title={`Acesse o resultado da pesquisa com dados para o curso de ${o.nome_curso}.`}
                                    buttonText={o.nome_curso}
                                    onClick={() => navigate('/resultados', { state: { titulo: o.nome_curso, filtro: { id_curso: o.id_curso } } })}
                                />
                            </Grid>
                        )
                    }
                    <Grid size={6}>
                        <Card
                            title='Acesse o resultado da pesquisa com respostas dos professores.'
                            buttonText='Docentes'
                            onClick={() => navigate('/resultados')}
                        />
                    </Grid>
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