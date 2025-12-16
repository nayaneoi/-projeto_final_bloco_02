import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { ApiProperty } from "@nestjs/swagger";


@Entity({name: 'tb_medicamento'}) 
export class Produto {

    @PrimaryGeneratedColumn()
    id_medicamento: number;

    @IsNotEmpty() // Define que o valor do Atributo não pode ser vazio
    @Column({length: 100, nullable: false})
    @ApiProperty()
    nome: string

    @IsNotEmpty() 
    @Column({length: 1000, nullable: false})
    @ApiProperty()
    bula: string

    @IsNotEmpty()
    @Column("decimal", { precision: 10, scale: 2, nullable: false })
    @ApiProperty()
    preco: number;

    @IsNotEmpty()
    @Column("int", { nullable: false })
    @ApiProperty()
    estoque: number;
    static categoria: any;

    
    @ManyToOne(()=> Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    categoria: Categoria
    
}