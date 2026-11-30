import { IEmprestimo } from '../models/Entities';
import { ClienteRepository } from '../repositories/ClienteRepository';
import { EmprestimoRepository } from '../repositories/EmprestimoRepository';
import { LivroRepository } from '../repositories/LivroRepository';

export class EmprestimoService {
  private repo = new EmprestimoRepository();
  private livroRepo = new LivroRepository();
  private clienteRepo = new ClienteRepository();

  public async realizarEmprestimo(livroId: number, clienteId: number): Promise<IEmprestimo> {
    const livro = await this.livroRepo.buscarPorId(livroId);
    if (!livro) throw new Error(`Livro com ID ${livroId} não encontrado.`);
    if (livro.quantidade_disponivel <= 0) {
      throw new Error(`O livro "${livro.titulo}" não possui exemplares disponíveis para empréstimo.`);
    }

    const cliente = await this.clienteRepo.buscarPorId(clienteId);
    if (!cliente) throw new Error(`Cliente com ID ${clienteId} não encontrado.`);

    const emprestimo = await this.repo.registrar(livroId, clienteId);
    await this.livroRepo.atualizarEstoque(livroId, -1);
    return emprestimo;
  }

  public async registrarDevolucao(emprestimoId: number): Promise<IEmprestimo> {
    const emprestimo = await this.repo.buscarPorId(emprestimoId);
    if (!emprestimo) throw new Error(`Empréstimo com ID ${emprestimoId} não encontrado.`);
    if (emprestimo.data_devolucao) {
      throw new Error(`O empréstimo #${emprestimoId} já foi devolvido anteriormente.`);
    }

    const devolvido = await this.repo.registrarDevolucao(emprestimoId);
    await this.livroRepo.atualizarEstoque(emprestimo.livro_id, 1);
    return devolvido!;
  }

  public async listarTodos(): Promise<any[]> {
    return await this.repo.listarTodos();
  }

  public async gerarRelatorio(tipo: number): Promise<any[]> {
    switch (tipo) {
      case 1:
        return await this.repo.relatorioLivrosDisponiveis();
      case 2:
        return await this.repo.relatorioLivrosEmprestados();
      case 3:
        return await this.repo.relatorioLivrosPorAutor();
      case 4:
        return await this.repo.relatorioEmprestimosPorLivro();
      case 5:
        return await this.repo.relatorioClientesComEmprestimosAtivos();
      default:
        throw new Error('Opção de relatório inválida.');
    }
  }
}
