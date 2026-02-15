import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable({
  providedIn: 'root',
})
export class ControleEditora {
  
  editoras: Array<Editora> = [
    {codEditora: 1, nome: "Alta Books"},
    {codEditora: 2, nome: "Pearson"},
    {codEditora: 3, nome: "Addison Wesley"},
  ];

  constructor() {}
  getEditoras(): Array<Editora> {
    return this.editoras; 
  }
  getNomeEditora(codEditora: number): string | undefined {
    const editorafiltrada = this.editoras.filter(e => e.codEditora === codEditora);
    return editorafiltrada.length > 0 ? editorafiltrada[0].nome : undefined;
  }
}