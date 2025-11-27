export interface Villanos {
    nombre: string;
    alias: string;
    nivelmaldad: number;
    crimenesfallidos: number;
    fechanacimiento: string;
    peligroso: boolean;
}

export interface VillanoDetalle {
    id: number;
    nombre: string;
    alias: string;
    nivelmaldad: number;
    crimenesfallidos: number;
    fechanacimiento: string;
    enbusca: boolean;
    peligroso: boolean;
    habilidad: {
        nombre: string;
        poder: number;
        capa: boolean;
    }[];
    descripcion: string;
    archienemigo: string;
}