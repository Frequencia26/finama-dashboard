import { Box, Card as CardMui, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, type CardProps } from "@mui/material"
import { pieArcLabelClasses, PieChart } from "@mui/x-charts";
import { displayPercentage } from "../../../utils/displayPercentage";
import type Resposta from "../../../types/Resposta";
import type Pergunta from "../../../types/Pergunta";

interface Parameters extends CardProps {
    sequencia: number;
    pergunta: Pergunta;
    respostas: Resposta[];
}

export default function CardGrafico({ sequencia, pergunta, respostas, ...props }: Parameters) {
    const respostasSet = [...new Set(respostas.map(o => o.resposta))];
    const respostaDigitada = pergunta.tipo_pergunta === 3 || pergunta.tipo_pergunta === 4;

    return (
        <CardMui sx={{
            border: '1px solid #a8a8a8ff',
            padding: 4,
            borderRadius: 3
        }}
            {...props}
        >
            <Stack spacing={2}>
                <Typography fontWeight='bold' fontSize={19}>
                    {sequencia} - {pergunta.pergunta.replaceAll('[?]', '')}
                </Typography>
                <Typography>
                    {respostas.length} respostas
                </Typography>
                {
                    !respostaDigitada ? <>
                        <TableContainer component={Paper}>
                            <Table size="small" border={1} sx={{ borderColor: '#c2c2c2ff' }}>
                                <TableHead>
                                    <TableRow sx={{ bgcolor: '#ecececff' }}>
                                        {
                                            respostasSet.map((o, i) =>
                                                <TableCell key={i}>{o}</TableCell>
                                            )
                                        }
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    <TableRow>
                                        {
                                            respostasSet.map((s, i) =>
                                                <TableCell key={i}>
                                                    {((respostas
                                                        .filter(r => r.resposta === s).length
                                                        / respostas.length * 100) || 0)
                                                        .toLocaleString('pt-br', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}%
                                                </TableCell>
                                            )
                                        }
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                        <PieChart
                            series={[
                                {
                                    data: respostasSet.map((o, i) => ({
                                        id: i,
                                        value: (respostas.filter(r => r.resposta === o).length / respostas.length * 100) || 0,
                                        label: o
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
                                    fontSize: 12
                                }
                            }}
                            localeText={{
                                noData: 'Nenhum dado para mostrar.'
                            }}
                        />
                    </> :
                        <Stack spacing={2} sx={{ height: 200, overflowY: 'auto' }}>
                            {
                                respostas.map((o, i) =>
                                    <CardMui key={i} sx={{ padding: 1, flexShrink: 0 }}>
                                        <Typography>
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