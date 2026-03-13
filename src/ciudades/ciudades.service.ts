import { Injectable } from '@nestjs/common';
import { Ciudad } from './models/ciudad';
import { CreateCiudadDto } from './dto/create-ciudad.dto';

@Injectable()
export class CiudadesService {

    private ciudades: Ciudad[] = [];
    private idContador: number = 1;

    createCiudad(nuevaCiudad: CreateCiudadDto): Ciudad {

        const ciudad: Ciudad = {
            id: this.idContador,
            nombre: nuevaCiudad.nombre,
            pais: nuevaCiudad.pais,
            poblacion: nuevaCiudad.poblacion
        };

        this.ciudades.push(ciudad);
        this.idContador += 1;

        return ciudad;
    }

    getAllCiudades(): Ciudad[]{
        return this.ciudades;
    }

    getCiudadById(id:number): Ciudad{
        return this.ciudades.find((ciudad)=>ciudad.id==id)!;
    }

    updateCiudad(id:number, ciudad:CreateCiudadDto): Ciudad{

        const ciudadUpdate = this.getCiudadById(id);

        if(ciudadUpdate){
            ciudadUpdate.nombre = ciudad.nombre;
            ciudadUpdate.pais = ciudad.pais;
            ciudadUpdate.poblacion = ciudad.poblacion;
        }

        return ciudadUpdate;
    }

    deleteCiudad(id:number): void{
        this.ciudades = this.ciudades.filter((ciudad)=>ciudad.id!=id);
    }

}
