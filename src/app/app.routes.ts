import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Employee } from './component/employee/employee';

export const routes: Routes = [
    {
    path:'',redirectTo:'employee',pathMatch:'full'
    },
   {
    path:'employee', component:Employee
   } 
]
