'use client'

import {contextTema} from "@/app/Provider/TemaProvider";

export const TablaTemas = () => {

    const {tema} = contextTema()

    return (
        <>
            <h2>Lista de Temas</h2>

            <table border={1}>
                <thead>
                <th>id Tema</th>
                <th>Titulo</th>
                <th>Interesante</th>
                </thead>
                <tbody>
                {
                    tema.map((tema)=>(
                        <tr key={tema.id}>
                            <td>{tema.id}</td>
                            <td>{tema.titulo}</td>

                            <td>
                                <label className="switch">
                                    <input
                                        type="checkbox"
                                        checked={tema.interesante}
                                    />
                                    <span className="slider round"></span>
                                </label>
                            </td>



                        </tr>

                    ))
                }
                </tbody>
            </table>
        </>
    )

}