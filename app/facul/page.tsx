'use client';
import { useEffect, useState } from "react";
import Cards from "../components/Cards";
import Hero from "../components/Hero";
import Navbar from "../components/navbar";
import Nave from "../components/nave";
export default function Facul() {
    const [categoria, setCategoria] = useState('');

    useEffect(() => {
        const categoria = localStorage.getItem('categoria');
        if (categoria) {
            setCategoria(categoria);
        }
    }, []);
    return (
        <section>
            {
                categoria === 'adm' ? 
                <Nave texto="ADM" />:
                <Navbar texto="usuário" />
            }
            <Hero />
            <Cards />
        </section>
    )
}
