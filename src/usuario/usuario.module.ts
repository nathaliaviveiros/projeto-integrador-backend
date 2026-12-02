import { Module } from '@nestjs/common';
import { UsuarioController } from './usuario.controller.js';
import { usuariosService } from './usuario.service.js';
import { usuarioProviders } from './usuario.providers.js';
import { dataBaseModule } from '../database/database.module.js';
 
@Module({
  imports: [dataBaseModule],
  controllers: [UsuarioController],
  providers: [...usuarioProviders, usuariosService],
})
export class UsuarioModule {}