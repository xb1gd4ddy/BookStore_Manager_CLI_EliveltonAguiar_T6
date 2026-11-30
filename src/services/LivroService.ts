import { ILivro, Livro } from '../models/Entities';
import { AutorRepository } from '../repositories/AutorRepository';
import { LivroRepository } from '../repositories/LivroRepository';

export class LivroService {
  private repo = new LivroRepository();
  private autorRepo = new AutorRepository();

  public async cadastrar(
    titulo: string,
    ano: number,
    quantidade: number,
    autorId: number
  ): Promise<ILivro> {
    if (quantidade < 0) throw new Error('A quantidade disponível não pode ser negativa.');
    const autor = await this.autorRepo.buscarPorId(autorId);
    if (!autor) throw new Error(`Autor com ID ${autorId} não existe. Cadastre o autor primeiro.`);

    const livro = new Livro(titulo, ano, quantidade, autorId);
    return await this.repo.criar(livro);
  }

  public async listar(): Promise<any[]> {
    return await this.repo.listarTodos();
  }

  public async buscarPorId(id: number): Promise<ILivro> {
    const livro = await this.repo.buscarPorId(id);
    if (!livro) throw new Error(`Livro com ID ${id} não encontrado.`);
    return livro;
  }

  public async atualizar(
    id: number,
    titulo: string,
    ano: number,
    quantidade: number,
    autorId: number
  ): Promise<ILivro> {
    await this.buscarPorId(id);
    if (quantidade < 0) throw new Error('A quantidade disponível não pode ser negativa.');
    const autor = await this.autorRepo.buscarPorId(autorId);
    if (!autor) throw new Error(`Autor com ID ${autorId} não encontrado.`);

    const atualizado = await this.repo.atualizar(id, titulo, ano, quantidade, autorId);
    if (!atualizado) throw new Error('Falha ao atualizar livro.');
    return atualizado;
  }

  public async remover(id: number): Promise<void> {
    await this.buscarPorId(id);
    try {
      await this.repo.remover(id);
    } catch {
      throw new Error('Não é possível remover este livro pois há empréstimos vinculados a ele.');
    }
  }
}
