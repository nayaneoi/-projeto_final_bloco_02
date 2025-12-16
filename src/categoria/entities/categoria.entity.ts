import { IsNotEmpty } from "class-validator";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";
import { ApiProperty } from "@nestjs/swagger";


@Entity({name: 'tb_categorias'}) // Tabela da classe categorias 
export class Categoria {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty() // Define que o valor do Atributo não pode ser vazio
    @Column({length: 50, nullable: false})
    @ApiProperty()
    categoria: string

    @IsNotEmpty() 
    @Column({length: 100, nullable: false})
    @ApiProperty()
    descricao: string

    @OneToMany(()=> Produto, (produto)=> produto.categoria)
    produto: Produto[];

}
