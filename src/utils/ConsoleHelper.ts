import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

export const rl = readline.createInterface({ input, output });

export async function lerTexto(pergunta: string): Promise<string> {
  const resposta = (await rl.question(pergunta)).trim();
  if (!resposta) {
    throw new Error('O campo não pode ficar vazio.');
  }
  return resposta;
}

export async function lerNumero(pergunta: string): Promise<number> {
  const resposta = (await rl.question(pergunta)).trim();
  const numero = Number(resposta);
  if (!resposta || Number.isNaN(numero) || !Number.isInteger(numero)) {
    throw new Error('Digite um número inteiro válido.');
  }
  return numero;
}
