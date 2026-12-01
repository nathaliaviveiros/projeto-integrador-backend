import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { usuariosService } from './usuario.service.js';
import { criaUsuarioDTO } from './dto/criaUsuario.dto.js';
import { alteraUsuarioDTO } from './dto/alteraUsuario.dto.js';
import { LoginUsuarioDTO } from './dto/login.dto.js';

@Controller('/usuario')
export class UsuarioController {
  constructor(private usuarios: usuariosService) { }

  @Post('/cadastro')
  async cadastroUsuario(@Body() dadosUsuario: criaUsuarioDTO) {
    let retorno = this.usuarios.cadastrarUsuario(dadosUsuario);
    if (retorno) {
      return {
        message: 'Cadastro efetuado com sucesso!',
        id: retorno,
      };
    } else {
      return {
        message: 'cadastro não efetuado',
        id: null,
      };
    }
  }

  @Post('/login')
  async loginUsuario(@Body() login: LoginUsuarioDTO) {
    const usuario = await this.usuarios.validaLogin(login.email, login.senha);
    if (usuario) {
      return {
        message: 'Login efetuado com sucesso',
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email,
          role: "USUARIO",
          cpf: usuario.cpf,
          dataNascimento: usuario.dataNascimento,
          telefone: usuario.telefone,
        },
      };
    } else {
      return {
        message: 'Email ou senha incorretos',
        usuario: null,
      };
    }
  }


  @Get()
  async retornarUsuarios() {
    return {
      message: 'Consulta de todos os usuarios efetuada',
      usuarios: this.usuarios.retornarUsuarios(),
    };
  }

  @Get('/:id')
  async retornarUsuarioID(@Param('id') id: string) {
    // fazer consulta por id
    let resultado = this.usuarios.retornarUsuarioPorID(id);

    if (resultado) {
      return {
        message: 'usuario com id unico localizado',
        id: resultado,
      };
    } else {
      return {
        message: 'usuario não localizado',
        id: null,
      };
    }
  }

  @Put('/:id')
  async atualizaUsuario(
    @Param('id') id: string,
    @Body() novosDados: alteraUsuarioDTO,
  ) {
    const retorno = await this.usuarios.atualizaUsuario(id, novosDados);
    if (retorno) {
      return {
        message: 'usuario atualizado',
        id: retorno,
      };
    } else {
      return {
        message: 'usuario não atualizado',
        id: null,
      };
    }
  }

  @Delete('/:id')
  async removeUsuario(@Param('id') id: string) {
    const usuarioRemovido = await this.usuarios.apagaUsuarioPorId(id);
    return {
      usuario: usuarioRemovido,
      message: 'Usuario removido.',
    };
  }
}