import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { Usuario } from './usuario.entity.js';
import { v4 as uuid } from 'uuid';
import { alteraUsuarioDTO } from './dto/alteraUsuario.dto.js';
import { criaUsuarioDTO } from './dto/criaUsuario.dto.js';
import { UsuarioValidator } from './validator/usuario.validator.js';


@Injectable()
export class usuariosService {
  #usuarios: Usuario[] = [];

  cadastrarUsuario(dadosUsuario: criaUsuarioDTO) {

    UsuarioValidator.validar(dadosUsuario, this.#usuarios);

    let usuario = new Usuario(
      uuid(),
      dadosUsuario.nome,
      dadosUsuario.email,
      dadosUsuario.senha,
      dadosUsuario.confirmarSenha,
      dadosUsuario.cpf,
      dadosUsuario.dataNascimento,
      dadosUsuario.telefone,
      dadosUsuario.isUsuario,
      new Date()
    );

    this.#usuarios.push(usuario);
    return usuario.id;
  }

  retornarUsuarios() {
    return this.#usuarios;
  }

  retornarUsuarioPorID(id: string) {
    const possivelusuario = this.#usuarios.find(
      usuarioSalvo => usuarioSalvo.id === id
    )
    if (!possivelusuario) {
      throw new BadRequestException('Usuario não localizado')
    }
    return possivelusuario;
  }

  async atualizaUsuario(id: string, dadosAtualizacao: alteraUsuarioDTO) {
    let possivelUsuario = this.retornarUsuarioPorID(id);
    Object.entries(dadosAtualizacao).forEach(([chave, valor]) => {
      if (chave == 'id') {
        return;
      } else if (valor === undefined) {
        return;
      } else if (chave === undefined) {
        possivelUsuario.trocaSenha(valor)
      }
      (possivelUsuario as any)[chave] = valor;
    }
    )
    return possivelUsuario.id;
  }

  async apagaUsuarioPorId(id: string) {
    let possivelUsuario = this.retornarUsuarioPorID(id)

    this.#usuarios = this.#usuarios.filter(
      usuarioSalvo => usuarioSalvo.id !== id
    )
  }

  async buscaEmail(email: string) {
    const possivelUsuario = this.#usuarios.find(
      usuario => usuario.email === email
    );
    if (!possivelUsuario) {
      throw new BadRequestException('Usuário não localizado!');
    }
    return possivelUsuario;
  }

  async validaLogin(email: string, senha: string) {
    const possivelUsuario = await this.buscaEmail(email)
    if (possivelUsuario.login(senha)) {
      return possivelUsuario;
    } else {
      return null;
    }
  }

}