import { pool } from '../database/connection';
import { Cliente, ICliente } from '../models/Entities';

export class ClienteRepository {
  public async criar(cliente: Cliente): Promise<ICliente> {
    const { rows } = await pool.query<ICliente>(
      'INSERT INTO clientes (nome, email) VALUES ($1, $2) RETURNING *',
      [cliente.nome, cliente.email]
    );
    return rows[0];
  }

  public async listarTodos(): Promise<ICliente[]> {
    const { rows } = await pool.query<ICliente>('SELECT * FROM clientes ORDER BY id ASC');
    return rows;
  }

  public async buscarPorId(id: number): Promise<ICliente | null> {
    const { rows } = await pool.query<ICliente>('SELECT * FROM clientes WHERE id = $1', [id]);
    return rows[0] || null;
  }

  public async buscarPorEmail(email: string): Promise<ICliente | null> {
    const { rows } = await pool.query<ICliente>('SELECT * FROM clientes WHERE email = $1', [email]);
    return rows[0] || null;
  }

  public async atualizar(id: number, nome: string, email: string): Promise<ICliente | null> {
    const { rows } = await pool.query<ICliente>(
      'UPDATE clientes SET nome = $1, email = $2 WHERE id = $3 RETURNING *',
      [nome, email, id]
    );
    return rows[0] || null;
  }

  public async remover(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM clientes WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
