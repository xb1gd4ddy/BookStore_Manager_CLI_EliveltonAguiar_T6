import { ClienteService } from '../services/ClienteService';
import { lerNumero, lerTexto } from '../utils/ConsoleHelper';

export class ClienteController {
  private service = new ClienteService();

  public async cadastrar(): Promise<void> {
    try {
      const nome = await lerTexto('Nome do cliente: ');
      const email = await lerTexto('E-mail do cliente: ');
      const cliente = await this.service.cadastrar(nome, email);
      console.log('Cliente cadastrado com sucesso:', cliente);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async listar(): Promise<void> {
    try {
      const clientes = await this.service.listar();
      console.table(clientes);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async consultar(): Promise<void> {
    try {
      const id = await lerNumero('ID do cliente: ');
      const cliente = await this.service.buscarPorId(id);
      console.table([cliente]);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async atualizar(): Promise<void> {
    try {
      const id = await lerNumero('ID do cliente para atualizar: ');
      const nome = await lerTexto('Novo nome: ');
      const email = await lerTexto('Novo e-mail: ');
      const cliente = await this.service.atualizar(id, nome, email);
      console.log('Cliente atualizado:', cliente);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async remover(): Promise<void> {
    try {
      const id = await lerNumero('ID do cliente para remover: ');
      await this.service.remover(id);
      console.log('Cliente removido com sucesso.');
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }
}
