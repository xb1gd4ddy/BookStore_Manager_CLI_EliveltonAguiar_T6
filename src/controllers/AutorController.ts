import { AutorService } from '../services/AutorService';
import { lerNumero, lerTexto } from '../utils/ConsoleHelper';

export class AutorController {
  private service = new AutorService();

  public async cadastrar(): Promise<void> {
    try {
      const nome = await lerTexto('Nome do autor: ');
      const nacionalidade = await lerTexto('Nacionalidade: ');
      const autor = await this.service.cadastrar(nome, nacionalidade);
      console.log('Autor cadastrado com sucesso:', autor);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async listar(): Promise<void> {
    try {
      const autores = await this.service.listar();
      console.table(autores);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async consultar(): Promise<void> {
    try {
      const id = await lerNumero('ID do autor: ');
      const autor = await this.service.buscarPorId(id);
      console.table([autor]);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async atualizar(): Promise<void> {
    try {
      const id = await lerNumero('ID do autor para atualizar: ');
      const nome = await lerTexto('Novo nome: ');
      const nacionalidade = await lerTexto('Nova nacionalidade: ');
      const autor = await this.service.atualizar(id, nome, nacionalidade);
      console.log('Autor atualizado:', autor);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async remover(): Promise<void> {
    try {
      const id = await lerNumero('ID do autor para remover: ');
      await this.service.remover(id);
      console.log('Autor removido com sucesso.');
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }
}
