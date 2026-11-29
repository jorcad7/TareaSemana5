import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { ICliente } from '../interfases/icliente';

@Service()
export class Cliente {
    
    ruta:string = 'http://localhost/htdocs/TareaSemana5/backend/api.php';

    private readonly _http= inject(HttpClient)

    todos():Observable<ICliente[]>{
          return this._http.get<ICliente[]>(this.ruta)
    }
}