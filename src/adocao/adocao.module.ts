import { Module } from '@nestjs/common';
import { AdocaoController } from './adocao.controller.js';
import { adocaoService } from './adocao.service.js';

 
@Module({
  imports: [],
  controllers: [AdocaoController],
  providers: [adocaoService],
})
export class AdocaoModule {}