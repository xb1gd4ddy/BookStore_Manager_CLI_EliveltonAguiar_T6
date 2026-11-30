import { LivroService } from '../services/LivroService';
import { lerNumero, lerTexto } from '../utils/ConsoleHelper';

export class LivroController {
  private service = new LivroService();

  public async cadastrar(): Promise<void> {
    try {
      const titulo = await lerTexto('Título do livro: ');
      const ano = await lerNumero('Ano de publicação: ');
      const quantidade = await lerNumero('Quantidade disponível: ');
      const autorId = await lerNumero('ID do autor: ');
      const livro = await this.service.cadastrar(titulo, ano, quantidade, autorId);
      console.log('Livro cadastrado com sucesso:', livro);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async listar(): Promise<void> {
    try {
      const livros = await this.service.listar();
      console.table(livros);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async consultar(): Promise<void> {
    try {
      const id = await lerNumero('ID do livro: ');
      const livro = await this.service.buscarPorId(id);
      console.table([livro]);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async atualizar(): Promise<void> {
    try {
      const id = await lerNumero('ID do livro para atualizar: ');
      const titulo = await lerTexto('Novo título: ');
      const ano = await lerNumero('Novo ano de publicação: ');
      const quantidade = await lerNumero('Nova quantidade disponível: ');
      const autorId = await lerNumero('Novo ID do autor: ');
      const livro = await this.service.atualizar(id, titulo, ano, quantidade, autorId);
      console.log('Livro atualizado:', livro);
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }

  public async remover(): Promise<void> {
    try {
      const id = await lerNumero('ID do livro para remover: ');
      await this.service.remover(id);
      console.log('Livro removido com sucesso.');
    } catch (erro: any) {
      console.error('Erro:', erro.message);
    }
  }
}
