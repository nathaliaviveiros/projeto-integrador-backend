import * as bcrypt from 'bcrypt';

export class Ong {
  id: string;
  nome: string;
  razaosocial: string;
  cnpj: string;
  email: string;
  senha: string;
  telefone: string;
  cidade: string;
  endereco: string;
  isOng:boolean;
  dataCriacao:Date

  constructor(
    id: string,
    nome: string,
    razaosocial: string,
    cnpj: string,
    email: string,
    senha: string,
    telefone: string,
    cidade: string,
    endereco: string,
    isOng:boolean,
    dataCriacao:Date
  ) {
    this.id = id;
    this.nome = nome;
    this.razaosocial = razaosocial;
    this.cnpj = cnpj;
    this.email = email;
    this.senha = senha;
    this.telefone = telefone;
    this.cidade = cidade;
    this.endereco = endereco;
    this.isOng = isOng;
    this.dataCriacao = dataCriacao
  }

  trocaSenha(senha: string) {
    const saltOrRounds = 10;
    this.senha = bcrypt.hashSync(senha, saltOrRounds);
  }

  login(senha: string) {
    return bcrypt.compareSync(senha, this.senha)
  }

}