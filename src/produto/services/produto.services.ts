import { forwardRef, HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Produto } from "../entities/produto.entity";
import { DeleteResult, ILike, Repository } from "typeorm";
import { CategoriaService } from "../../categoria/services/categoria.service";

@Injectable()
export class ProdutoService{
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,

        @Inject(forwardRef(() => CategoriaService))
        private categoriaService: CategoriaService,

    ){}

    async findAll(): Promise<Produto[]>{ //retorna a lista de categorias
        return await this.produtoRepository.find({
            relations:{
                categoria: true
            }
        });
    }

    async findById(id_medicamento: number): Promise<Produto>{ //retorna uma categorica com base no id informado
        let produto = await this.produtoRepository.findOne({
            where: {
                id_medicamento
            }
        });
        if(!produto)
            throw new HttpException('Medicamento não encontrado!', HttpStatus.NOT_FOUND);
        return produto;
    }

    async findAllByNome(nome: string): Promise<Produto[]>{ //retorna uma categorica com base no id informado
        return await this.produtoRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            },
            relations: {
                categoria: true
            }
        })
    }

    async create(produto: Produto): Promise<Produto>{
        if (produto.categoria) {
            const categoriaEncontrada = await this.categoriaService.findById(
                produto.categoria.id
            );
            
        if (!categoriaEncontrada) {
            throw new HttpException(
                'Categoria não encontrada!', HttpStatus.NOT_FOUND);
            }

            produto.categoria = categoriaEncontrada;
        }
        
        return await this.produtoRepository.save(produto);
        
    }

    async update(id_medicamento: number, produto: Produto): Promise<Produto>{
        const produtoEncontrado = await this.findById(id_medicamento);
        
        if (produto.categoria?.id) {
            const categoriaEncontrada = await this.categoriaService.findById(
                produto.categoria.id
            );
            
            produtoEncontrado.categoria = categoriaEncontrada;
        }
        
        return this.produtoRepository.save({
            ...produtoEncontrado,
            ...produto

        });
    }

    async delete(id_medicamento: number): Promise<DeleteResult>{
        await this.findById(id_medicamento)
        return await this.produtoRepository.delete(id_medicamento);
    }

    
}