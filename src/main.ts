import { pool, testarConexao } from './database/connection';
import { MenuPrincipal } from './menus/MenuPrincipal';
import { rl } from './utils/ConsoleHelper';

async function bootstrap(): Promise<void> {
  try {
    await testarConexao();
    console.log('Conectado ao PostgreSQL com sucesso.');
    const menu = new MenuPrincipal();
    await menu.iniciar();
  } catch (erro: any) {
    console.error('Falha crítica ao iniciar a aplicação:', erro.message);
  } finally {
    rl.close();
    await pool.end();
  }
}

bootstrap();
