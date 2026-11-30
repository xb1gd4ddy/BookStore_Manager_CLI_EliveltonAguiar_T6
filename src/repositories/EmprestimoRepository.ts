import { pool } from '../database/connection';
import { IEmprestimo } from '../models/Entities';

export class EmprestimoRepository {
  public async registrar(livroId: number, clienteId: number): Promise<IEmprestimo> {
    const { rows } = await pool.query<IEmprestimo>(
      'INSERT INTO emprestimos (livro_id, cliente_id) VALUES ($1, $2) RETURNING *',
      [livroId, clienteId]
    );
    return rows[0];
  }

  public async buscarPorId(id: number): Promise<IEmprestimo | null> {
    const { rows } = await pool.query<IEmprestimo>('SELECT * FROM emprestimos WHERE id = $1', [id]);
    return rows[0] || null;
  }

  public async registrarDevolucao(id: number): Promise<IEmprestimo | null> {
    const { rows } = await pool.query<IEmprestimo>(
      'UPDATE emprestimos SET data_devolucao = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *',
      [id]
    );
    return rows[0] || null;
  }

  public async listarTodos(): Promise<any[]> {
    const { rows } = await pool.query(
      `SELECT e.id, l.titulo AS livro, c.nome AS cliente, e.data_emprestimo, e.data_devolucao
       FROM emprestimos e
       INNER JOIN livros l ON e.livro_id = l.id
       INNER JOIN clientes c ON e.cliente_id = c.id
       ORDER BY e.id DESC`
    );
    return rows;
  }

  // Relatório 1: Livros disponíveis
  public async relatorioLivrosDisponiveis(): Promise<any[]> {
    const { rows } = await pool.query(
      `SELECT l.id, l.titulo, a.nome AS autor, l.quantidade_disponivel
       FROM livros l
       INNER JOIN autores a ON l.autor_id = a.id
       WHERE l.quantidade_disponivel > 0
       ORDER BY l.titulo ASC`
    );
    return rows;
  }

  // Relatório 2: Livros emprestados (ativos)
  public async relatorioLivrosEmprestados(): Promise<any[]> {
    const { rows } = await pool.query(
      `SELECT e.id AS emprestimo_id, l.titulo AS livro, c.nome AS cliente, e.data_emprestimo
       FROM emprestimos e
       INNER JOIN livros l ON e.livro_id = l.id
       INNER JOIN clientes c ON e.cliente_id = c.id
       WHERE e.data_devolucao IS NULL
       ORDER BY e.data_emprestimo ASC`
    );
    return rows;
  }

  // Relatório 3: Livros cadastrados por autor
  public async relatorioLivrosPorAutor(): Promise<any[]> {
    const { rows } = await pool.query(
      `SELECT a.nome AS autor, COUNT(l.id)::int AS total_livros
       FROM autores a
       LEFT JOIN livros l ON a.id = l.autor_id
       GROUP BY a.id, a.nome
       ORDER BY total_livros DESC, a.nome ASC`
    );
    return rows;
  }

  // Relatório 4: Quantidade de empréstimos por livro
  public async relatorioEmprestimosPorLivro(): Promise<any[]> {
    const { rows } = await pool.query(
      `SELECT l.titulo AS livro, COUNT(e.id)::int AS total_emprestimos
       FROM livros l
       LEFT JOIN emprestimos e ON l.id = e.livro_id
       GROUP BY l.id, l.titulo
       ORDER BY total_emprestimos DESC, l.titulo ASC
       LIMIT 10`
    );
    return rows;
  }

  // Relatório 5: Clientes com empréstimos ativos
  public async relatorioClientesComEmprestimosAtivos(): Promise<any[]> {
    const { rows } = await pool.query(
      `SELECT c.id, c.nome, c.email, COUNT(e.id)::int AS emprestimos_ativos
       FROM clientes c
       INNER JOIN emprestimos e ON c.id = e.cliente_id
       WHERE e.data_devolucao IS NULL
       GROUP BY c.id, c.nome, c.email
       ORDER BY emprestimos_ativos DESC`
    );
    return rows;
  }
}
