import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ICliente } from '../../../interfases/icliente';
import { Cliente } from '../../../services/cliente';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-nuevo-cliente',
  styleUrl: './nuevo-cliente.css',
  templateUrl: './nuevo-cliente.html',
})

export class NuevoCliente implements OnInit {

  frmClientes: FormGroup;
  id: number = 0;

  constructor(private fb: FormBuilder, private readonly _clienteServicio:Cliente, 
    private readonly router:Router, private readonly parametros:ActivatedRoute,
    private readonly _cdr: ChangeDetectorRef
  ){
    this.frmClientes = fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required]
    })
  }

  ngOnInit(): void {
    const id = Number(this.parametros.snapshot.paramMap.get('id'));
    if (!Number.isInteger(id) || id <= 0) {
      return;
    }

    this.id = id;
    this._clienteServicio.uno(this.id).subscribe({
      next: cliente =>{
        if (!cliente) {
          alert('No se encontró el cliente solicitado');
          this.router.navigate(['/']);
          return;
        }
        this.frmClientes.patchValue(cliente);
        this._cdr.detectChanges();
      },
      error: error =>{
        console.error(error);
        alert('Ocurrió un error al cargar la información');
      }
    })
  }

  grabar() {
    if (this.frmClientes.invalid) {
      this.frmClientes.markAllAsTouched();
      return
    }
    const cliente: ICliente = {
      ...this.frmClientes.value,
      ...(this.id > 0 ? { id: this.id } : {})
    };
    const operacion = this.id > 0
      ? this._clienteServicio.editar(cliente)
      : this._clienteServicio.insertar(cliente);

    operacion.subscribe(
    {
      next : respuesta =>{
      if (!respuesta.estado) {
        alert('No se pudo guardar el cliente');
        return;
      }

      alert(this.id > 0 ? 'Se actualizó con éxito' : 'Se guardó con éxito');
      this.router.navigate(['/']);
    },
     error: error =>{
      console.error(error);
      alert('Ocurrió un error al guardar');
       }
     }
    );

  }
}