import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ICliente } from '../interfases/icliente';

@Injectable({ providedIn: 'root' })
export class Cliente {
    
    ruta:string = 'http://localhost/TareaSemana5/backend/api.php';

    private readonly _http= inject(HttpClient)

    todos():Observable<ICliente[]>{
          return this._http.get<ICliente[]>(this.ruta)
    }

    uno(id:number):Observable<ICliente | null>{
        return this._http.get<ICliente | null>(this.ruta + '?id=' + id)
    }

    insertar(cliente:ICliente):Observable<{ estado: boolean }>{
        return this._http.post<{ estado: boolean }>(this.ruta,cliente)
    }
    editar(cliente:ICliente):Observable<{ estado: boolean }>{
        return this._http.put<{ estado: boolean }>(this.ruta + '?id=' + cliente.id, cliente)
    }
    eliminar(id:number):Observable<{ estado: boolean }>{
        return this._http.delete<{ estado: boolean }>(this.ruta + '?id=' + id)
    }
}