import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'tb_categorias'}) // Tabela da classe categorias 
export class Categoria {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty() 
    @Column({length: 50, nullable: false})
    categoria: string

    @IsNotEmpty() 
    @Column({length: 100, nullable: false})
    descricao: string

}