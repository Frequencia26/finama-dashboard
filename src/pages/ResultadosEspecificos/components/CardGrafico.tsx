import { Card as CardMui, FormControl, Grid, InputLabel, MenuItem, Paper, Select, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, type CardProps } from "@mui/material"
import type ServerResponse from "../../../types/ServerResponse";
import { displayPercentage } from "../../../utils/displayPercentage";
import { pieArcLabelClasses, PieChart } from "@mui/x-charts";

interface Parameters extends CardProps {
    sequencia: number;
    respostas: ServerResponse;
    visualizacao: number;
    setVisualizacao: (value: number) => void;
}

export default function CardGrafico({ sequencia, respostas, visualizacao, setVisualizacao, ...props }: Parameters) {
    const respostasSet = respostas.respostasSet;
    const pergunta = respostas.pergunta;
    const respostaDigitada = pergunta.tipo_pergunta === 3 || pergunta.tipo_pergunta === 4;
    const tableMediaPrint = { '@media print': { fontSize: 9 } };

    return (
        <CardMui sx={{
            border: '1px solid #a8a8a8ff',
            padding: 4,
            borderRadius: 3,
            boxShadow: 'none',
            '@media print': {
                borderColor: 'black',
                breakInside: 'avoid',
                boxShadow: 'none',
            }
        }}
            {...props}
        >
            <Stack spacing={2} sx={{ '@media print': { gap: 0 } }}>
                <Typography fontWeight='bold' fontSize={19} sx={{ '@media print': { fontSize: 14, lineHeight: 1.2 } }}>
                    {sequencia} - {pergunta.pergunta.replaceAll('[?]', '')}
                </Typography>
                <Grid container spacing={1}>
                    <Grid size='auto'>
                        <Typography sx={{ '@media print': { fontSize: 10, lineHeight: 0 } }}>
                            {respostas.totalRespostas} respostas
                        </Typography>
                    </Grid>
                    {
                        !respostaDigitada &&
                        <Grid size={3}>
                            <FormControl fullWidth>
                                <InputLabel>Visualização</InputLabel>
                                <Select size='small' label='Visualização' fullWidth value={visualizacao} onChange={e => setVisualizacao(e.target.value)}>
                                    <MenuItem value={0}>Tabela</MenuItem>
                                    <MenuItem value={1}>Gráfico</MenuItem>
                                    <MenuItem value={2}>Ambos</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    }
                </Grid>
                {
                    !respostaDigitada ? <>
                        {
                            (visualizacao === 0 || visualizacao === 2) &&
                            <TableContainer component={Paper}>
                                <Table size="small" border={1} sx={{ borderColor: '#c2c2c2ff' }}>
                                    <TableHead>
                                        <TableRow sx={{ bgcolor: '#ecececff' }}>
                                            {
                                                respostasSet.map((o, i) =>
                                                    <TableCell key={i} sx={tableMediaPrint}>{o.resposta}</TableCell>
                                                )
                                            }
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        <TableRow>
                                            {
                                                respostasSet.map((o, i) =>
                                                    <TableCell key={i} sx={tableMediaPrint}>
                                                        {o.porcentagem}
                                                    </TableCell>
                                                )
                                            }
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        }
                        {
                            (visualizacao === 1 || visualizacao === 2) &&
                            <PieChart
                                series={[
                                    {
                                        data: respostasSet.map((o, i) => ({
                                            id: i,
                                            value: o.porcentagemNum,
                                            label: o.resposta
                                        })),
                                        arcLabel: 'formattedValue',
                                        arcLabelRadius: 50,
                                        valueFormatter: v => displayPercentage(v.value)
                                    }
                                ]}
                                width={200}
                                sx={{
                                    [`& .${pieArcLabelClasses.root}`]: {
                                        fontWeight: 'bold',
                                        fontFamily: 'Segoe UI, ui-sans-serif, sans-serif',
                                        textShadow: '0 0 2px white',
                                        fontSize: 12,
                                        '@media print': {
                                            fontSize: 8
                                        }
                                    }
                                }}
                                localeText={{
                                    noData: 'Nenhum dado para mostrar.'
                                }}
                            />
                        }
                    </> :
                        <Stack spacing={2} sx={{ height: 200, overflowY: 'auto', '@media print': { gap: 0, height: 'auto' } }}>
                            {
                                respostas.respostasSet.map((o, i) =>
                                    <CardMui key={i} sx={{ padding: 1, flexShrink: 0, border: '1px solid #c2c2c2ff', boxShadow: 'none' }}>
                                        <Typography sx={{ '@media print': { fontSize: 10 } }}>
                                            {o.resposta}
                                        </Typography>
                                    </CardMui>
                                )
                            }
                        </Stack>
                }
            </Stack>
        </CardMui>
    )
}