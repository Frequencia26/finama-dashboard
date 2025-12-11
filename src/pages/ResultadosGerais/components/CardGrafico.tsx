import { Card as CardMui, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, type CardProps } from "@mui/material"
import { pieArcLabelClasses, PieChart } from "@mui/x-charts";
import { displayPercentage } from "../../../utils/displayPercentage";

interface Parameters extends CardProps {
    title: string;
    buttonText: string;
    onClick?: () => {};
}

export default function CardGrafico({ title, buttonText, onClick, ...props }: Parameters) {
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
                    {title}
                </Typography>
                <TableContainer component={Paper}>
                    <Table size="small" border={1} sx={{ borderColor: '#c2c2c2ff' }}>
                        <TableHead>
                            <TableRow sx={{ bgcolor: '#ecececff' }}>
                                <TableCell>Cursos</TableCell>
                                <TableCell>Muito Insatisfeito</TableCell>
                                <TableCell>Insatisfeito</TableCell>
                                <TableCell>Neutro</TableCell>
                                <TableCell>Satisfeito</TableCell>
                                <TableCell>Muito Satisfeito</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 'bold' }}>Direito</TableCell>
                                <TableCell>33,90%</TableCell>
                                <TableCell>9,57%</TableCell>
                                <TableCell>9,57%</TableCell>
                                <TableCell>26,09%</TableCell>
                                <TableCell>20,87%</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
                <PieChart
                    series={[
                        {
                            data: [
                                { id: 0, value: 33.9, label: 'Muito Insatisfeito' },
                                { id: 1, value: 9.57, label: 'Insatisfeito' },
                                { id: 2, value: 9.57, label: 'Neutro' },
                                { id: 2, value: 26.09, label: 'Satisfeito' },
                                { id: 2, value: 20.87, label: 'Muito Satisfeito' },
                            ],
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
                />
            </Stack>
        </CardMui>
    )
}