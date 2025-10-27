import { Injectable } from '@angular/core';
import { of, delay } from 'rxjs';

export interface Fiscalization {
  name: string;
  responsible: string;
  visitDate: string;
  city: string;
  type: string;
  region: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class FiscalizationService {

  constructor() {}

  getFiscalizations() {
    const latestFiscalizations: Fiscalization[] = [
      {
        name: 'Academia da Superação e Vitória',
        responsible: 'José Luiz',
        visitDate: '19/09/2025',
        city: 'Vitória – ES',
        type: 'Postura',
        region: '#01',
        status: 'Concluída'
      },
      {
        name: 'Academia Ativação',
        responsible: 'Maria Aparecida',
        visitDate: '10/09/2025',
        city: 'Colatina – ES',
        type: 'Orientação',
        region: '#03',
        status: 'Retorno Agendado'
      },
      {
        name: 'Espaço Modela Corpo',
        responsible: 'Vitória Celeste',
        visitDate: '09/09/2025',
        city: 'Guarapari – ES',
        type: 'Postura',
        region: '#02',
        status: 'Autuada'
      }
    ];

    const upcomingFiscalizations: Fiscalization[] = [
      {
        name: 'Academia da Saúde de Linhares',
        responsible: 'José Luiz',
        visitDate: '20/09/2025',
        city: 'Linhares – ES',
        type: 'Postura',
        region: '#01',
        status: 'Agendada'
      },
      {
        name: 'Studio Motivação',
        responsible: 'Aparecido Luiz',
        visitDate: '21/09/2025',
        city: 'Colatina – ES',
        type: 'Orientação',
        region: '#03',
        status: 'Retorno'
      },
      {
        name: 'Espaço Corpo e Mente',
        responsible: 'Antônio Leite',
        visitDate: '29/09/2025',
        city: 'Guarapari – ES',
        type: 'Postura',
        region: '#02',
        status: 'Agendada'
      }
    ];

    return of({
      latestFiscalizations,
      upcomingFiscalizations
    }).pipe(delay(1500));
  }
}
