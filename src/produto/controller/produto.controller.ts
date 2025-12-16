import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ProdutoService } from "../services/produto.services";
import { Produto } from "../entities/produto.entity";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";

@ApiTags('Produto')
@Controller("/produtos")
@ApiBearerAuth()
export class ProdutoController{
    constructor(private readonly produtoService: ProdutoService){}

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll():Promise<Produto[]>{
        return this.produtoService.findAll();
    }
    
    @Get('/:id_medicamento')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id_medicamento', ParseIntPipe) id_medicamento: number): Promise<Produto> {
        return this.produtoService.findById(id_medicamento);
    }

    @Get('/nome/:nome')
     @HttpCode(HttpStatus.OK)
    findAllByNome(@Param('nome') nome: string): Promise<Produto[]> {
        return this.produtoService.findAllByNome(nome);
    }
    
    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.create(produto);
    }

    @Put('/:id_medicamento')
    @HttpCode(HttpStatus.OK)
    update(@Param('id_medicamento', ParseIntPipe) id_medicamento: number, @Body() produto: Produto): Promise<Produto> {
        return this.produtoService.update(id_medicamento, produto);
    }

    @Delete('/:id_medicamento')
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param('id_medicamento', ParseIntPipe) id_medicamento: number){
        return this.produtoService.delete(id_medicamento);
    }


}