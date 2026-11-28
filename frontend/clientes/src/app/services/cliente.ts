import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class Cliente {
    
    ruta:string = 'http://localhost/htdocs/TareaSemana5/backend/api.php';

    private readonly _http= inject(HttpClient)

    todos():Observable<any[]>{
          return this._http.get<any[]>(this.ruta)
    }
}