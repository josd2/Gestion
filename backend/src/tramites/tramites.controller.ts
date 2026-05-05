import { Body, Controller, Get, Param, Post, Put } from "@nestjs/common";
import { TramiteService } from "./tramites.service";

@Controller('tramites')
export class TramiteController {
  constructor(private service: TramiteService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() data) {
    return this.service.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data) {
    return this.service.update(id, data);
  }

  @Put(':id/estado')
  cambiarEstado(@Param('id') id: number, @Body('estado') estado) {
    return this.service.changeEstado(id, estado);
  }
}