import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ICliente } from '../../../interfases/icliente';
import { Cliente } from '../../../services/cliente';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-nuevo-cliente',
  styleUrl: './nuevo-cliente.css',
  templateUrl: './nuevo-cliente.html',
})

export class NuevoCliente {

  frmClientes: FormGroup;

  constructor(private fb: FormBuilder, private readonly _clienteServicio:Cliente, 
    private readonly router:Router) {
    this.frmClientes = fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required]
    })
  }

  grabar() {
    if (this.frmClientes.invalid) {
      this.frmClientes.markAllAsTouched();
      return
    }
    const cliente:ICliente = this.frmClientes.value

    this._clienteServicio.insertar(cliente).subscribe(
    {
      next : dato =>{
      if(dato.estado){
        alert('Se guardo con éxito')
        this.frmClientes.reset();
        this.router.navigate(['/'])
      }
    },
     error: error =>{
      console.log(error)
      alert('Ocurrio un error al guardar')
       }
     }
    );

  }
}