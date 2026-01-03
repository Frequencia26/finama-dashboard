import type Pergunta from "./Pergunta"

export default interface ServerResponse {
    idPergunta: number,
    pergunta: Pergunta,
    respostasSet: {
        resposta: string;
        quantidade: number;
        porcentagem: string;
        porcentagemNum: number;
    }[],
    totalRespostas: number,
    cursos?: {
        curso: number;
        total: number;
        respostas: {
            resposta: string;
            quantidade: number;
            porcentagem: string;
            porcentagemNum: number;
        }[]
    }[]
}