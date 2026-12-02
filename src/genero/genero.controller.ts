import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { GeneroService } from "./genero.service.js";
import { GENERO } from "./genero.entity.js";
import { CriaGeneroDTO } from "./dto/criaGenero.dto.js";
import { AlteraGeneroDTO } from "./dto/atualizaGenero.dto.js";

@Controller('/genero')
export class GeneroController{
    constructor(private readonly generoService: GeneroService) {    }

    @Get('')
    async listarTodos():Promise<GENERO[]>{
        return this.generoService.listarTodos()
    }

    @Post('')
    async criaGenero(@Body() dados:CriaGeneroDTO): Promise<any>{
        return this.generoService.inserir(dados)
    }

    @Put(':id')
    async alteraGenero(@Body() dados:AlteraGeneroDTO, @Param('id') id:string) {
        return this.generoService.alterar(id, dados)
    }

    @Delete(':id')
    async removerGenero(@Param('id') id:string): Promise<any>{
        return this.generoService.remover(id)
    }
}