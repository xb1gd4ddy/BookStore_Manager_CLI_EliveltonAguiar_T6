import { EmprestimoService } from '../services/EmprestimoService';
import { lerNumero } from '../utils/ConsoleHelper';

export class EmprestimoController {
  private service = new EmprestimoService();

  public async realizarEmprestimo(): Promise<void> {
    try {
      const livroId = await lerNumero('ID do livro: ');
      const clienteId = await lerNumero('ID do cliente: ');
      const emprestimo = await this.service.realizarEmprestimo(livroId, clienteId);
      console.log('Empréstimo registrado com sucesso:', emprestimo);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async registrarDevolucao(): Promise<void> {
    try {
      const emprestimoId = await lerNumero('ID do empréstimo: ');
      const devolvido = await this.service.registrarDevolucao(emprestimoId);
      console.log('Devolução registrada com sucesso:', devolvido);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async listarTodos(): Promise<void> {
    try {
      const lista = await this.service.listarTodos();
      console.table(lista);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async exibirRelatorio(tipo: number): Promise<void> {
    try {
      const dados = await this.service.gerarRelatorio(tipo);
      console.table(dados);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }
}
