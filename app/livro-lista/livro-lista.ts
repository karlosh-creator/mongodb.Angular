import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Livro } from '../livro'; 
import { Editora } from '../editora';
import { ControleEditora } from '../controle-editora';
import { ControleLivros } from '../controle-livros';

@Component({
  selector: 'app-livro-lista',
  templateUrl: './livro-lista.html',
  styleUrls: ['./livro-lista.css']
})
export class LivroListaComponent implements OnInit {
  public editoras: Array<Editora> = [];
  public livros: Array<Livro> = [];

  constructor(
    private servEditoras: ControleEditora,
    private servLivros: ControleLivros, // Adicionada a vírgula aqui
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.editoras = this.servEditoras.getEditoras();
    this.carregarLivros();
  }

  carregarLivros(): void {
    this.servLivros.obterLivros().then((dados) => {
      this.livros = dados;
      this.cd.detectChanges(); // Comando essencial para a lista aparecer de primeira
    }).catch(err => console.error("Erro ao carregar livros:", err));
  }

  excluir = (id: string | null): void => {
    if (id) {
      this.servLivros.excluir(id).then((sucesso) => {
        if (sucesso) {
          this.carregarLivros(); // Usa o método carregarLivros que já tem o detectChanges
        }
      });
    }
  }

  obterNome = (codEditora: number): string => {
    return this.servEditoras.getNomeEditora(codEditora) || 'Editora não encontrada';
  }
}