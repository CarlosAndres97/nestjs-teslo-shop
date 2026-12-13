import { BadRequestException, Controller, Get, Param, Post, Res, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import type { Express, Response } from 'express'
import { FilesService } from './files.service';
import { fileFilterHelper } from './helpers/fileFilter.helper';
import { fileNamerHelper } from './helpers/fileNamer.helper';
import { ConfigService } from '@nestjs/config';

@Controller('files')
export class FilesController {
  constructor(
    private readonly filesService: FilesService,
    private readonly configService: ConfigService,
  ) {}

  @Get('product/:imageName')
  findProductImage(
    @Res() res: Response,
    @Param('imageName') imageName: string
  ){

    const path = this.filesService.getStaticProductImage(imageName);

    return res.sendFile(path);
  }


  @Post('product')
  @UseInterceptors( FileInterceptor('file',{
    fileFilter: fileFilterHelper,
    storage: diskStorage({
      destination: './static/products',
      filename: fileNamerHelper
    })
  }) )
  uploadProductImage( 
    @UploadedFile() file: Express.Multer.File
   ){

    if(!file){
      throw new BadRequestException('Make sure that file is an image')
    }

  const secureUrl = `${this.configService.get('HOST_API')}/files/product/${file.filename}`


    return { secureUrl };
  }



}
