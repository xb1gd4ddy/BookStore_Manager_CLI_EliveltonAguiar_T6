import { pool } from '../database/connection';
import { Autor, IAutor } from '../models/Entities';

export class AutorRepository {
  public async criar(autor: Autor): Promise<IAutor> {
    const { rows } = await pool.query<IAutor>(
      'INSERT INTO autores (nome, nacionalidade) VALUES ($1, $2) RETURNING *',
      [autor.nome, autor.nacionalidade]
    );
    return rows[0];
  }

  public async listarTodos(): Promise<IAutor[]> {
    const { rows } = await pool.query<IAutor>('SELECT * FROM autores ORDER BY id ASC');
    return rows;
  }

  public async buscarPorId(id: number): Promise<IAutor | null> {
    const { rows } = await pool.query<IAutor>('SELECT * FROM autores WHERE id = $1', [id]);
    return rows[0] || null;
  }

  public async atualizar(id: number, nome: string, nacionalidade: string): Promise<IAutor | null> {
    const { rows } = await pool.query<IAutor>(
      'UPDATE autores SET nome = $1, nacionalidade = $2 WHERE id = $3 RETURNING *',
      [nome, nacionalidade, id]
    );
    return rows[0] || null;
  }

  public async remover(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM autores WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
