import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { EmpresaService } from './empresas.service';

@Controller('empresas')
export class EmpresaController {
  constructor(private service: EmpresaService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() data) {
    return this.service.create(data);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.service.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.service.delete(id);
  }
}