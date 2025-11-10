import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddEmployee } from '../add-employee/add-employee';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { EmployeeService } from '../../service/employee.service';
import { Employee as EmployeeModel } from '../../model/Employee';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-employee',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatTableModule,
    CommonModule
  ],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee implements OnInit, OnDestroy {

  dataSource = new MatTableDataSource<EmployeeModel>([]);
  displayedColumns: string[] = ['id', 'name', 'doj', 'role', 'salary','action'];
  empList:EmployeeModel[] = [];
  subscription:Subscription = new Subscription();

  constructor(private dialog:MatDialog, private employeeService:EmployeeService ,private toastr: ToastrService){
 
  }

  ngOnInit(): void {
this.getEmployees();
  }
  getEmployees(){
  let sub =  this.employeeService.getEmployees().subscribe((data:EmployeeModel[])=>{
      this.dataSource.data = data as EmployeeModel[];
    })
    this.subscription.add(sub);
  }

  addEmployee(){
    this.openAddEmployeeDialog(0);
    
  }
  editEmployee(employee:number){
   this.openAddEmployeeDialog(employee);
  }
  deleteEmployee(id:number){
    let sub= this.employeeService.deleteEmployee(id).subscribe((data)=>{
      this.toastr.success('Employee deleted successfully','Success');
      this.getEmployees();
    
    })
    this.subscription.add(sub)
  }


  openAddEmployeeDialog(employId:number){
    this.dialog.open(AddEmployee,{
      width:'50%',
      enterAnimationDuration:"1000ms",
      exitAnimationDuration:'1000ms',
      data:{
        code:employId
      }

    }).afterClosed().subscribe((result:EmployeeModel)=>{
this.getEmployees();
    })
  }


  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }


}
