import { Injectable } from '@angular/core'; 
import { Livro } from './livro'; 

const baseURL = "http://localhost:3030/livros";

interface LivroMongo {
    _id: string | null;
    codEditora: number;
    titulo: string;
    resumo: string;
    autores: string[];
}

@Injectable({
    providedIn: 'root' 
})
export class ControleLivros {

    async obterLivros(): Promise<Array<Livro>> {
        const response = await fetch(baseURL);
        const livrosMongo: Array<LivroMongo> = await response.json();
        return livrosMongo.map(lm => new Livro(
            lm._id, 
            lm.codEditora, 
            lm.titulo, 
            lm.resumo, 
            lm.autores
        ));
    }

    async incluir(livro: Livro): Promise<boolean> {
        const livroMongo: LivroMongo = {
            _id: null,
            codEditora: livro.codEditora,
            titulo: livro.titulo,
            resumo: livro.resumo,
            autores: livro.autores
        };
        const response = await fetch(baseURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(livroMongo)
        });
        return response.ok;
    }

    async excluir(id: string): Promise<boolean> {
        const response = await fetch(`${baseURL}/${id}`, {
            method: 'DELETE'
        });
        return response.ok;
    }
}