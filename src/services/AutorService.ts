import { Autor, IAutor } from '../models/Entities';
import { AutorRepository } from '../repositories/AutorRepository';

export class AutorService {
  private repo = new AutorRepository();

  public async cadastrar(nome: string, nacionalidade: string): Promise<IAutor> {
    const autor = new Autor(nome, nacionalidade);
    return await this.repo.criar(autor);
  }

  public async listar(): Promise<IAutor[]> {
    return await this.repo.listarTodos();
  }

  public async buscarPorId(id: number): Promise<IAutor> {
    const autor = await this.repo.buscarPorId(id);
    if (!autor) throw new Error(`Autor com ID ${id} não encontrado.`);
    return autor;
  }

  public async atualizar(id: number, nome: string, nacionalidade: string): Promise<IAutor> {
    await this.buscarPorId(id);
    const atualizado = await this.repo.atualizar(id, nome, nacionalidade);
    if (!atualizado) throw new Error('Falha ao atualizar autor.');
    return atualizado;
  }

  public async remover(id: number): Promise<void> {
    await this.buscarPorId(id);
    try {
      await this.repo.remover(id);
    } catch {
      throw new Error('Não é possível remover este autor pois há livros vinculados a ele.');
    }
  }
}
