export interface IAutor {
  id?: number;
  nome: string;
  nacionalidade: string;
}

export class Autor implements IAutor {
  public readonly id?: number;
  public nome: string;
  public nacionalidade: string;

  constructor(nome: string, nacionalidade: string, id?: number) {
    this.id = id;
    this.nome = nome;
    this.nacionalidade = nacionalidade;
  }

  public resumo(): string {
    return `[#${this.id}] ${this.nome} (${this.nacionalidade})`;
  }
}

export interface ILivro {
  id?: number;
  titulo: string;
  ano_publicacao: number;
  quantidade_disponivel: number;
  autor_id: number;
}

export class Livro implements ILivro {
  public readonly id?: number;
  public titulo: string;
  public ano_publicacao: number;
  private _quantidade_disponivel: number;
  public autor_id: number;

  constructor(
    titulo: string,
    ano_publicacao: number,
    quantidade_disponivel: number,
    autor_id: number,
    id?: number
  ) {
    this.id = id;
    this.titulo = titulo;
    this.ano_publicacao = ano_publicacao;
    this._quantidade_disponivel = quantidade_disponivel;
    this.autor_id = autor_id;
  }

  public get quantidade_disponivel(): number {
    return this._quantidade_disponivel;
  }

  public estaDisponivel(): boolean {
    return this._quantidade_disponivel > 0;
  }
}

export interface ICliente {
  id?: number;
  nome: string;
  email: string;
}

export class Cliente implements ICliente {
  public readonly id?: number;
  public nome: string;
  public email: string;

  constructor(nome: string, email: string, id?: number) {
    this.id = id;
    this.nome = nome;
    this.email = email;
  }
}

export interface IEmprestimo {
  id?: number;
  livro_id: number;
  cliente_id: number;
  data_emprestimo?: Date;
  data_devolucao?: Date | null;
}

export class Emprestimo implements IEmprestimo {
  public readonly id?: number;
  public livro_id: number;
  public cliente_id: number;
  public data_emprestimo?: Date;
  public data_devolucao?: Date | null;

  constructor(
    livro_id: number,
    cliente_id: number,
    id?: number,
    data_emprestimo?: Date,
    data_devolucao?: Date | null
  ) {
    this.id = id;
    this.livro_id = livro_id;
    this.cliente_id = cliente_id;
    this.data_emprestimo = data_emprestimo;
    this.data_devolucao = data_devolucao;
  }

  public estaAtivo(): boolean {
    return this.data_devolucao === null || this.data_devolucao === undefined;
  }
}
