import { Card as CardMui, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, type CardProps } from "@mui/material"
import { pieArcLabelClasses, PieChart } from "@mui/x-charts";
import { displayPercentage } from "../../../utils/displayPercentage";
import type Curso from "../../../types/Curso";
import type Pergunta from "../../../types/Pergunta";
import type ServerResponse from "../../../types/ServerResponse";

interface Parameters extends CardProps {
    sequencia: number;
    pergunta: Pergunta;
    cursos: Curso[];
    respostas: ServerResponse;
}

export default function CardGrafico({ sequencia, pergunta, cursos, respostas, ...props }: Parameters) {
    const respostasSet = respostas.respostasSet;
    const tableMediaPrint = { fontSize: {xs: 8, sm: 12, md: 14}, '@media print': { fontSize: 9 } };

    return (
        <CardMui sx={{
            border: '1px solid #a8a8a8ff',
            padding: 4,
            borderRadius: 3,
            '@media print': {
                borderColor: 'black',
                breakInside: 'avoid'
            }
        }}
            {...props}
        >
            <Stack spacing={2} sx={{ '@media print': { gap: 0 } }}>
                <Typography fontWeight='bold' fontSize={19} sx={{ '@media print': { fontSize: 14, lineHeight: 1.2 } }}>
                    {sequencia} - {pergunta.pergunta.replaceAll('[?]', '')}
                </Typography>
                <Typography sx={{ '@media print': { fontSize: 10, lineHeight: 0 } }}>
                    {respostas.totalRespostas} respostas
                </Typography>
                {
                    (pergunta.tipo_pergunta !== 3 && pergunta.tipo_pergunta !== 4) ? <>
                        <TableContainer component={Paper}>
                            <Table size="small" border={1} sx={{ borderColor: '#c2c2c2ff' }}>
                                <TableHead>
                                    <TableRow sx={{ bgcolor: '#ecececff' }}>
                                        <TableCell sx={tableMediaPrint}>Cursos</TableCell>
                                        {
                                            respostasSet.map(o =>
                                                <TableCell sx={tableMediaPrint}>{o}</TableCell>
                                            )
                                        }
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {
                                        cursos.map((o, i) =>
                                            <TableRow key={i}>
                                                <TableCell sx={{ fontWeight: 'bold', ...tableMediaPrint }}>{o.nome_curso}</TableCell>
                                                {
                                                    respostasSet.map(s =>
                                                        <TableCell sx={tableMediaPrint}>
                                                            {((respostas
                                                                .filter(r => r.id_curso === o.id_curso && r.resposta === s).length
                                                                / respostas.filter(r => r.id_curso === o.id_curso).length * 100) || 0)
                                                                .toLocaleString('pt-br', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}%
                                                        </TableCell>
                                                    )
                                                }
                                            </TableRow>
                                        )
                                    }
                                    <TableRow sx={{ bgcolor: '#cfcfcfff' }}>
                                        <TableCell sx={{ fontWeight: 'bold', ...tableMediaPrint }}>Todos os cursos</TableCell>
                                        {
                                            respostasSet.map(s =>
                                                <TableCell sx={{ fontWeight: 'bold', ...tableMediaPrint }}>
                                                    {((respostas.filter(r => r.resposta === s).length / respostas.length * 100) || 0)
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
                    </> : respostas.map(o =>
                        <CardMui sx={{ padding: 1 }}>
                            <Typography>
                                {o.resposta}
                            </Typography>
                        </CardMui>
                    )
                }
            </Stack>
        </CardMui>
    )
}