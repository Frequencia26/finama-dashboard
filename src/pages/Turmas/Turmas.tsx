import { Backdrop, CircularProgress, Grid, Stack, Typography } from "@mui/material"
import logo from '../../resources/logo-finama.png'
import theme from "../../styles/theme"
import { useLocation, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import type Curso from "../../types/Curso"
import axios from "../../axios/createAxios"
import Card from "../Home/components/Card"
import Alert from "../Home/components/Alert"
import type Turma from "../../types/Turma"

export default function Turmas() {
    const [isAlertOpen, setAlertOpen] = useState(false);
    const [alertText, setAlertText] = useState('');
    const [isFetching, setFetching] = useState(false);
    const navigate = useNavigate();

    const { state } = useLocation();
    const curso = state as Curso;
    const [turmas, setTurmas] = useState<Turma[]>([]);

    function setErrorText(error: string) {
        setAlertOpen(true); setAlertText(error);
    }

    useEffect(() => {
        setFetching(true);
        axios.get('/turmas/' + curso.id_curso)
            .then(res => {
                if (res.data)
                    setTurmas(res.data);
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
                    {
                        turmas.map(o =>
                            <Grid size={6}>
                                <Card
                                    title={`Para acessar os resultados de ${o.nome_turma}, clique no botão abaixo.`}
                                    buttonText={o.nome_turma}
                                    onClick={() => navigate('/resultados', { state: { cargo: 1, titulo: o.nome_turma, filtro: { id_curso: o.id_curso, id_turma: o.id_turma } } })}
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