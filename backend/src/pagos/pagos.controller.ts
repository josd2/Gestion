import { Body, Controller, Get, Post } from "@nestjs/common";
import { PagoService } from "./pagos.service";

@Controller('pagos')
export class PagoController {
  constructor(private service: PagoService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() data) {
    return this.service.create(data);
  }
}