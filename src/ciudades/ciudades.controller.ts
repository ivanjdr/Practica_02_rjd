import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateCiudadDto } from './dto/create-ciudad.dto';
import { Ciudad } from './models/ciudad';
import { CiudadesService } from './ciudades.service';

@Controller('ciudades')
export class CiudadesController {

    constructor(private ciudadService:CiudadesService){}

    @Get()
    getAll():Ciudad[]{
        return this.ciudadService.getAllCiudades();
    }

    @Get(':id')
    getOne(@Param('id') id:string):Ciudad{
        return this.ciudadService.getCiudadById(Number(id));
    }

    @Post()
    create(@Body() nuevaCiudad:CreateCiudadDto):Ciudad{
        return this.ciudadService.createCiudad(nuevaCiudad);
    }

    @Put(':id')
    update(
        @Param('id') id:string,
        @Body() ciudadActualizada:CreateCiudadDto
    ):Ciudad{
        return this.ciudadService.updateCiudad(Number(id), ciudadActualizada);
    }

    @Delete(':id')
    delete(@Param('id') id:string):void{
        this.ciudadService.deleteCiudad(Number(id));
    }

}