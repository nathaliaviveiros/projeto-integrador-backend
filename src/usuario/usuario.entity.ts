import * as bcrypt from 'bcrypt';

export class Usuario {
  id: string;
  nome: string;
  email: string;
  senha: string;
  confirmarSenha: string
  cpf: string;
  dataNascimento: string;
  telefone: string;
  isUsuario: boolean;
  dataCriacao: Date;

  constructor(
    id: string,
    nome: string,
    email: string,
    senha: string,
    confirmarSenha: string,
    cpf: string,
    dataNascimento: string,
    telefone: string,
    isUsuario: boolean,
    dataCriacao: Date
  ) {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.criarSenha(senha);
    this.confirmarSenha = confirmarSenha;
    this.cpf = cpf;
    this.dataNascimento = dataNascimento;
    this.telefone = telefone;
    this.isUsuario = isUsuario;
    this.dataCriacao = dataCriacao
  }

  criarSenha(senha: string) {
    const saltOrRounds = 10;
    this.senha = bcrypt.hashSync(senha, saltOrRounds);
  }

  trocaSenha(senha: string) {
    const saltOrRounds = 10;
    this.senha = bcrypt.hashSync(senha, saltOrRounds);
  }

  login(senha: string) {
    return bcrypt.compareSync(senha, this.senha)
  }

}