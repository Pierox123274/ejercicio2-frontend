import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Injector } from '@angular/core';
import { catchError, from, Observable, switchMap } from 'rxjs';

import { environment } from '../../environments/environment';
import { Persona, PersonaCreate, PersonaUpdate } from '../models';

@Injectable({ providedIn: 'root' })
export class PersonaService {
  private readonly http = inject(HttpClient);
  private readonly injector = inject(Injector);
  private readonly baseUrl = `${environment.apiUrl}/personas`;

  list(): Observable<Persona[]> {
    return this.request(
      () => this.http.get<Persona[]>(this.baseUrl),
      (firestore) => firestore.list(),
    );
  }

  get(docIdentidad: string): Observable<Persona> {
    return this.request(
      () => this.http.get<Persona>(`${this.baseUrl}/${docIdentidad}`),
      (firestore) => firestore.get(docIdentidad),
    );
  }

  create(persona: PersonaCreate): Observable<Persona> {
    return this.request(
      () => this.http.post<Persona>(this.baseUrl, persona),
      (firestore) => firestore.create(persona),
    );
  }

  update(docIdentidad: string, persona: PersonaUpdate): Observable<Persona> {
    return this.request(
      () => this.http.put<Persona>(`${this.baseUrl}/${docIdentidad}`, persona),
      (firestore) => firestore.update(docIdentidad, persona),
    );
  }

  delete(docIdentidad: string): Observable<void> {
    return this.request(
      () => this.http.delete<void>(`${this.baseUrl}/${docIdentidad}`),
      (firestore) => firestore.delete(docIdentidad),
    );
  }

  private request<T>(
    httpCall: () => Observable<T>,
    firestoreCall: (service: import('./persona-firestore.service').PersonaFirestoreService) => Observable<T>,
  ): Observable<T> {
    if (environment.useFirestore) {
      return this.firestore(firestoreCall);
    }

    const request = httpCall();
    if (!environment.useFirestoreFallback) {
      return request;
    }

    return request.pipe(catchError(() => this.firestore(firestoreCall)));
  }

  private firestore<T>(
    firestoreCall: (service: import('./persona-firestore.service').PersonaFirestoreService) => Observable<T>,
  ): Observable<T> {
    return from(import('./persona-firestore.service')).pipe(
      switchMap(({ PersonaFirestoreService }) =>
        firestoreCall(this.injector.get(PersonaFirestoreService)),
      ),
    );
  }
}
