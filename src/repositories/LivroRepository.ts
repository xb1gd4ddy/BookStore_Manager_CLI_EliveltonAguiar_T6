import { pool } from '../database/connection';
import { ILivro, Livro } from '../models/Entities';

export class LivroRepository {
  public async criar(livro: Livro): Promise<ILivro> {
    const { rows } = await pool.query<ILivro>(
      `INSERT INTO livros (titulo, ano_publicacao, quantidade_disponivel, autor_id)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [livro.titulo, livro.ano_publicacao, livro.quantidade_disponivel, livro.autor_id]
    );
    return rows[0];
  }

  public async listarTodos(): Promise<any[]> {
    const { rows } = await pool.query(
      `SELECT l.id, l.titulo, l.ano_publicacao, l.quantidade_disponivel, a.nome AS autor
       FROM livros l
       INNER JOIN autores a ON l.autor_id = a.id
       ORDER BY l.id ASC`
    );
    return rows;
  }

  public async buscarPorId(id: number): Promise<ILivro | null> {
    const { rows } = await pool.query<ILivro>('SELECT * FROM livros WHERE id = $1', [id]);
    return rows[0] || null;
  }

  public async atualizar(
    id: number,
    titulo: string,
    ano: number,
    quantidade: number,
    autorId: number
  ): Promise<ILivro | null> {
    const { rows } = await pool.query<ILivro>(
      `UPDATE livros
       SET titulo = $1, ano_publicacao = $2, quantidade_disponivel = $3, autor_id = $4
       WHERE id = $5 RETURNING *`,
      [titulo, ano, quantidade, autorId, id]
    );
    return rows[0] || null;
  }

  public async atualizarEstoque(id: number, delta: number): Promise<void> {
    await pool.query(
      'UPDATE livros SET quantidade_disponivel = quantidade_disponivel + $1 WHERE id = $2',
      [delta, id]
    );
  }

  public async remover(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM livros WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
