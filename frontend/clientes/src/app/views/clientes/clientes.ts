import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Cliente } from '../../services/cliente';
import { ICliente } from '../../interfases/icliente';
import { RouterLink } from '@angular/router';


@Component({
  imports: [RouterLink],
  selector: 'app-clientes',
  styleUrl: './clientes.css',
  templateUrl: './clientes.html',
})
export class Clientes implements OnInit {

  ListaClientes: ICliente[] = []

  constructor(
   private _clienteServicio:Cliente, 
   private _cdr:ChangeDetectorRef
  
  ) { }

  ngOnInit(): void {
    this._clienteServicio.todos().subscribe(
      {
        next: datos => {
          this.ListaClientes = datos
          console.table(this.ListaClientes)
          this._cdr.detectChanges()
        },
        error: error => console.log(error)
       
      }
    )
  }
}
