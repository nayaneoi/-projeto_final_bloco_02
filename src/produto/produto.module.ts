import { forwardRef, Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Produto } from "./entities/produto.entity";
import { ProdutoController } from "./controller/produto.controller";
import { ProdutoService } from "./services/produto.services";
import { CategoriaModule } from "../categoria/categoria.module";

@Module({
    imports: [TypeOrmModule.forFeature([Produto]),
             forwardRef(()=> CategoriaModule)],
    providers: [ProdutoService],
    controllers: [ProdutoController],
    exports: [ProdutoService]
})
export class ProdutoModule {}