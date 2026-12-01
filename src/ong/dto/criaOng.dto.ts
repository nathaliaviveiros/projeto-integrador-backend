import { IsBoolean, IsDefined, IsEmail, IsNotEmpty, IsNumber, IsString, MinLength } from 'class-validator';

export class criaOngDTO {

  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  razaosocial: string;

  @IsString()
  @IsNotEmpty()
  cnpj: string;

  @IsEmail()
  @IsString()
  @IsNotEmpty()
  email!: string;

  @MinLength(6)
  @IsString()
  @IsNotEmpty()
  senha: string;

  @MinLength(6)
  @IsString()
  @IsNotEmpty()
  confirmarSenha: string;

  @IsString()
  @IsNotEmpty()
  telefone: string;

  @IsString()
  @IsNotEmpty()
  cidade: string;

  @IsString()
  @IsNotEmpty()
  endereco: string;

  @IsBoolean()
  @IsNotEmpty()
  @IsDefined()
  isOng: boolean

}