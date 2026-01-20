import { Backdrop, CircularProgress, Grid, Stack, Typography } from "@mui/material"
import logo from '../../resources/logo-finama.png'
import theme from "../../styles/theme"
import { useLocation, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import type Curso from "../../types/Curso"
import axios from "../../axios/createAxios"
import Card from "../Home/components/Card"
import Alert from "../Home/components/Alert"
import type Docente from "../../types/Docente"

export default function Professores() {
    const [isAlertOpen, setAlertOpen] = useState(false);
    const [alertText, setAlertText] = useState('');
    const [isFetching, setFetching] = useState(false);
    const navigate = useNavigate();

    const { state } = useLocation();
    const curso = state as Curso;
    const [docentes, setDocentes] = useState<Docente[]>([]);

    function setErrorText(error: string) {
        setAlertOpen(true); setAlertText(error);
    }

    useEffect(() => {
        setFetching(true);
        axios.get('/docentes/curso/' + curso.id_curso)
            .then(res => {
                if (res.data)
                    setDocentes(res.data.sort((a: Docente, b: Docente) => a.nome_docente > b.nome_docente ? 1 : -1));
            })
            .catch(() => setErrorText('Houve algum erro ao buscar professores!'))
            .finally(() => setFetching(false));
    }, []);

    return (
        <Stack alignItems='center'>
            <img src={logo} style={{ maxWidth: 750 }} />
            <Typography fontWeight='bold' fontSize={30} color={theme.palette.primary.main}>
                PROFESSORES - {curso.nome_curso}
            </Typography>

            <Grid container marginTop={3} width='100%'>
                <Grid size={{ xs: 1, sm: 3 }} />
                <Grid container size={{ xs: 10, sm: 6 }} spacing={4}>
                    {
                        docentes.map(o =>
                            <Grid size={6}>
                                <Card
                                    title={`Para acessar os resultados de ${o.nome_docente}, clique no botão abaixo.`}
                                    buttonText={o.nome_docente}
                                    onClick={() => navigate('/resultados', { state: { cargo: 1, titulo: o.nome_docente, filtro: { id_curso: curso.id_curso, id_docente: o.id_docente }, agrupamento: 5 } })}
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