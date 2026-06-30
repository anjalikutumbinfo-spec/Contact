import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Contact {

  firstName: string;
  lastName: string;
  contactNo: string;
  alternativeNo: string;
  description: string;
  email: string;
  // age: number;

}

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private apiUrl = "http://localhost:8080/api/contact";

  constructor(private http: HttpClient) { }

  saveContact(contact: Contact): Observable<any> {

    return this.http.post(this.apiUrl, contact);

  }

}
