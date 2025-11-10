import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { EmployeeService } from '../../service/employee.service';
import { Employee } from '../../model/Employee';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-add-employee',
  imports: [
    MatCardModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    MatIconModule,


  ],
  providers:[provideNativeDateAdapter()],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee implements OnInit, OnDestroy{
  subscription:Subscription = new Subscription();
  title='Add Employee'
  dialogData:any;
  isEdit=false
  constructor(private dialogRef:MatDialogRef<AddEmployee>,
    private employeeService:EmployeeService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService
  ){

  }
  ngOnInit(){
    this.dialogData = this.data;
    if(this.dialogData.code>0){
      this.isEdit=true
      this.title='Edit Employee';
      let sub = this.employeeService.getEmployee(this.dialogData.code).subscribe((data:Employee)=>{
     if(data){
      this.empForm.setValue({
        id:data.id,
        name:data.name,
        doj:data.doj,
        role:data.role,
        salary:data.salary,
      })
     }
    })
    this.subscription.add(sub);
  }
 
  }

  empForm= new FormGroup({
    id: new FormControl(0),
    name: new FormControl('', Validators.required),
    doj: new FormControl(new Date(), Validators.required),
    role: new FormControl('', Validators.required),
    salary: new FormControl(0, Validators.required),
  })
 
 
  SaveEmployee(){
    if(this.empForm.valid){
    
      let _data:Employee = {
        id: this.empForm.value.id as number,
        name: this.empForm.value.name as string,
        doj: this.empForm.value.doj as Date,
        role: this.empForm.value.role as string,
        salary: this.empForm.value.salary as number,
      }

      if(this.isEdit){
        let sub = this.employeeService.updateEmployee(_data).subscribe(data=>{
          this.toastr.success('Employee updated successfully','Success');
          this.closeDialog();
        })
        this.subscription.add(sub);
      }else{
        let sub = this.employeeService.addEmployee(_data).subscribe(data=>{
          this.toastr.success('Employee added successfully','Success');
          this.closeDialog();
        })
        this.subscription.add(sub);
      }
    }
  }
  closeDialog(){
    this.dialogRef.close();
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

}
