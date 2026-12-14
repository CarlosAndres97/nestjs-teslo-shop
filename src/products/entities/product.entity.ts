import { BeforeInsert, BeforeUpdate, Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import { ProductImage } from "./product-image.entity";
import { User } from "../../auth/entities/user.entity";

@Entity({ name: 'products' })
export class Product {

  @ApiProperty({
    example: '0bb05b8b-c2bb-4f3b-b0c8-a737e9651739',
    description: 'ProductId',
    uniqueItems: true
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'T-shirt Teslo',
    description: 'Product Title',
    uniqueItems: true
  })
  @Column('text',{
    unique: true,
  })
  title: string;

  @ApiProperty({
    description: 'Product Price',
    uniqueItems: true
  })
  @Column('float',{
    default: 0
  })
  price: number;

  @ApiProperty()
  @Column({
    type: 'text',
    nullable: true,
  })
  description: string;

  @ApiProperty()
  @Column('text',{
    unique: true,
  })
  slug: string;

  @Column('int',{
    default: 0
  })
  stock: number;

  @ApiProperty()
  @Column('text',{
    array: true,
  })
  sizes: string[];

  @ApiProperty()
  @Column('text')
  gender: string;

  @ApiProperty()
  @Column('text',{
    array: true,
    default: []
  })
  tags: string[];

  //images
  @OneToMany(
    () => ProductImage,
    ( producImage ) => producImage.product,
    { cascade: true, eager: true }
  )
  images?: ProductImage[];

  @ManyToOne(
    () => User,
    (user) => user.product,
    { eager: true }
  )
  user: User


  @BeforeInsert()
  checkSlugInsert(){
    if(!this.slug){
      this.slug = this.title
    }
      this.slug = this.slug
        .toLowerCase()
        .replaceAll(' ','_')
        .replaceAll("'",'')
  }

  @BeforeUpdate()
  checkSlugUpdate(){
    this.slug = this.slug
        .toLowerCase()
        .replaceAll(' ','_')
        .replaceAll("'",'')
  }

}
