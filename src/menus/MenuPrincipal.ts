import { AutorController } from '../controllers/AutorController';
import { ClienteController } from '../controllers/ClienteController';
import { EmprestimoController } from '../controllers/EmprestimoController';
import { LivroController } from '../controllers/LivroController';
import { lerTexto } from '../utils/ConsoleHelper';

export class MenuPrincipal {
  private autorCtrl = new AutorController();
  private livroCtrl = new LivroController();
  private clienteCtrl = new ClienteController();
  private emprestimoCtrl = new EmprestimoController();

  public async iniciar(): Promise<void> {
    let rodando = true;
    while (rodando) {
      console.log('\n=== BOOKSTORE MANAGER CLI ===');
      console.log('1. Autores');
      console.log('2. Livros');
      console.log('3. Clientes');
      console.log('4. Empréstimos');
      console.log('5. Relatórios');
      console.log('0. Encerrar aplicação');

      try {
        const opcao = await lerTexto('Escolha uma opção: ');
        switch (opcao) {
          case '1':
            await this.menuAutores();
            break;
          case '2':
            await this.menuLivros();
            break;
          case '3':
            await this.menuClientes();
            break;
          case '4':
            await this.menuEmprestimos();
            break;
          case '5':
            await this.menuRelatorios();
            break;
          case '0':
            rodando = false;
            console.log('Encerrando sistema...');
            break;
          default:
            console.log('Opção inválida.');
        }
      } catch (erro: any) {
        console.error('Erro:', erro.message);
      }
    }
  }

  private async menuAutores(): Promise<void> {
    console.log('\n--- GERENCIAR AUTORES ---');
    console.log('1. Cadastrar | 2. Listar | 3. Consultar por ID | 4. Atualizar | 5. Remover | 0. Voltar');
    const op = await lerTexto('Opção: ');
    if (op === '1') await this.autorCtrl.cadastrar();
    else if (op === '2') await this.autorCtrl.listar();
    else if (op === '3') await this.autorCtrl.consultar();
    else if (op === '4') await this.autorCtrl.atualizar();
    else if (op === '5') await this.autorCtrl.remover();
  }

  private async menuLivros(): Promise<void> {
    console.log('\n--- GERENCIAR LIVROS ---');
    console.log('1. Cadastrar | 2. Listar | 3. Consultar por ID | 4. Atualizar | 5. Remover | 0. Voltar');
    const op = await lerTexto('Opção: ');
    if (op === '1') await this.livroCtrl.cadastrar();
    else if (op === '2') await this.livroCtrl.listar();
    else if (op === '3') await this.livroCtrl.consultar();
    else if (op === '4') await this.livroCtrl.atualizar();
    else if (op === '5') await this.livroCtrl.remover();
  }

  private async menuClientes(): Promise<void> {
    console.log('\n--- GERENCIAR CLIENTES ---');
    console.log('1. Cadastrar | 2. Listar | 3. Consultar por ID | 4. Atualizar | 5. Remover | 0. Voltar');
    const op = await lerTexto('Opção: ');
    if (op === '1') await this.clienteCtrl.cadastrar();
    else if (op === '2') await this.clienteCtrl.listar();
    else if (op === '3') await this.clienteCtrl.consultar();
    else if (op === '4') await this.clienteCtrl.atualizar();
    else if (op === '5') await this.clienteCtrl.remover();
  }

  private async menuEmprestimos(): Promise<void> {
    console.log('\n--- EMPRÉSTIMOS ---');
    console.log('1. Realizar empréstimo | 2. Registrar devolução | 3. Consultar empréstimos | 0. Voltar');
    const op = await lerTexto('Opção: ');
    if (op === '1') await this.emprestimoCtrl.realizarEmprestimo();
    else if (op === '2') await this.emprestimoCtrl.registrarDevolucao();
    else if (op === '3') await this.emprestimoCtrl.listarTodos();
  }

  private async menuRelatorios(): Promise<void> {
    console.log('\n--- RELATÓRIOS ---');
    console.log('1. Livros disponíveis');
    console.log('2. Livros emprestados');
    console.log('3. Livros cadastrados por autor');
    console.log('4. Quantidade de empréstimos por livro');
    console.log('5. Clientes com empréstimos ativos');
    console.log('0. Voltar');
    const op = Number(await lerTexto('Opção: '));
    if (op >= 1 && op <= 5) {
      await this.emprestimoCtrl.exibirRelatorio(op);
    }
  }
}
