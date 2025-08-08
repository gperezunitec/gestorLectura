'use client'
import {ReactNode, useContext, useState} from "react";
import {ContextTemas} from "@/app/Context/ContextTemas";
import {Plantilla} from "@/app/Models/Plantilla";
import {Tema} from "@/app/Models/Tema";



export const TemaProvider = ({children}:Plantilla) => {


    const libros = [
        { id: 1, titulo: "Cien años de soledad", interesante: true },
        { id: 2, titulo: "Don Quijote de la Mancha", interesante: false},
        { id: 3, titulo: "1984", interesante: true },
        { id: 4, titulo: "El principito", interesante: true },
        { id: 5, titulo: "Crimen y castigo", interesante: false },
        { id: 6, titulo: "La sombra del viento", interesante: true },
        { id: 7, titulo: "Rayuela", interesante: false },
        { id: 8, titulo: "Los juegos del hambre", interesante: true },
        { id: 9, titulo: "Crepúsculo", interesante: false },
        { id: 10, titulo: "It", interesante: true },
        { id: 11, titulo: "Orgullo y prejuicio", interesante: true },
        { id: 12, titulo: "El código Da Vinci", interesante: false},
        { id: 13, titulo: "El alquimista", interesante: false},
        { id: 14, titulo: "Fahrenheit 451", interesante: true },
        { id: 15, titulo: "Drácula", interesante: true },
        { id: 16, titulo: "Frankenstein", interesante: false },
        { id: 17, titulo: "La vuelta al mundo en 80 días", interesante: true },
        { id: 18, titulo: "Moby Dick", interesante: false },
        { id: 19, titulo: "Viaje al centro de la Tierra", interesante: true },
        { id: 20, titulo: "Harry Potter y la piedra filosofal", interesante: false }
    ];



    const [tema, setTema] = useState<Tema[]>([...libros]);


    function agregarTema(item:Tema){
        setTema([...tema,item])
    }

    return (
        <ContextTemas.Provider value={{tema,agregarTema}}>
            {children}
        </ContextTemas.Provider>
    )

}

export function contextTema(){
    return useContext(ContextTemas)
}