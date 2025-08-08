import {createContext} from "react";
import {Tema} from "@/app/Models/Tema";

export const ContextTemas=createContext({
    tema:[] as Tema[],
    agregarTema:(item:Tema)=>{}
})