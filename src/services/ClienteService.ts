import { Cliente, ICliente } from '../models/Entities';
import { ClienteRepository } from '../repositories/ClienteRepository';

export class ClienteService {
  private repo = new ClienteRepository();

  public async cadastrar(nome: string, email: string): Promise<ICliente> {
    if (!email.includes('@')) throw new Error('E-mail inválido.');
    const existente = await this.repo.buscarPorEmail(email);
    if (existente) throw new Error(`Já existe um cliente cadastrado com o e-mail ${email}.`);

    const cliente = new Cliente(nome, email);
    return await this.repo.criar(cliente);
  }

  public async listar(): Promise<ICliente[]> {
    return await this.repo.listarTodos();
  }

  public async buscarPorId(id: number): Promise<ICliente> {
    const cliente = await this.repo.buscarPorId(id);
    if (!cliente) throw new Error(`Cliente com ID ${id} não encontrado.`);
    return cliente;
  }

  public async atualizar(id: number, nome: string, email: string): Promise<ICliente> {
    await this.buscarPorId(id);
    if (!email.includes('@')) throw new Error('E-mail inválido.');
    const existente = await this.repo.buscarPorEmail(email);
    if (existente && existente.id !== id) {
      throw new Error(`O e-mail ${email} já está em uso por outro cliente.`);
    }

    const atualizado = await this.repo.atualizar(id, nome, email);
    if (!atualizado) throw new Error('Falha ao atualizar cliente.');
    return atualizado;
  }

  public async remover(id: number): Promise<void> {
    await this.buscarPorId(id);
    try {
      await this.repo.remover(id);
    } catch {
      throw new Error('Não é possível remover este cliente pois há empréstimos vinculados a ele.');
    }
  }
}
