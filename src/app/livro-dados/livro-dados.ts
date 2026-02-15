import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Livro } from '../livro';
import { Editora } from '../editora';
import { ControleEditora } from '../controle-editora';
import { ControleLivros } from '../controle-livros';

@Component({
  selector: 'app-livro-dados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './livro-dados.html',
  styleUrl: './livro-dados.css',
  providers: [ControleEditora, ControleLivros]
})
export class LivroDadosComponent implements OnInit {
  public livro: Livro = new Livro("", 0, '', '', []);
  
  public autoresForm: string = "";
  public editoras: Array<Editora> = [];

  constructor(
    private servEditora: ControleEditora, 
    private servLivros: ControleLivros,  
    private router: Router
  ) {}

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
  }

  incluir = () => {
    this.livro.autores = this.autoresForm.split('\n');
    this.servLivros.incluir(this.livro).then(sucesso => {
      if (sucesso) {
        this.router.navigateByUrl('/lista');
      } else {
        alert("Erro ao incluir o livro no banco de dados.");
      }
    });
  };
}