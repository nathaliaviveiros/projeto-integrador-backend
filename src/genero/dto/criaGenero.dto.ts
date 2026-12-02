import { IsNotEmpty, IsString } from 'class-validator';

export class CriaGeneroDTO {
  @IsString()
  @IsNotEmpty({ message: 'Nome não pode ser vazio' })
  nome: string;

  @IsString()
  @IsNotEmpty({ message: 'Descrição não pode ser vazio' })
  descricao: string;
}
