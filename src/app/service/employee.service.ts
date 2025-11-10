import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employee } from '../model/Employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  apiUrl='http://localhost:3000/employees';
  constructor(private http:HttpClient){
  }
  getEmployees(){
    return this.http.get<Employee[]>(this.apiUrl);
  }
  getEmployee(id:number){
    return this.http.get<Employee>(this.apiUrl+'/'+id);
  }
  addEmployee(employee:Employee){
    return this.http.post(this.apiUrl,employee);
  }
  updateEmployee(employee:Employee){
    return this.http.put<Employee>(this.apiUrl+'/'+employee.id,employee);
  }
  deleteEmployee(id:number){
    return this.http.delete<Employee>(this.apiUrl+'/'+id);
  }
}
