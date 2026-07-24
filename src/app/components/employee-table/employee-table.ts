import {
  AfterViewInit,
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  MatTableDataSource,
  MatTableModule
} from '@angular/material/table';

import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';

import { MatButtonModule } from '@angular/material/button';

import { MatIconModule } from '@angular/material/icon';

import { MatInputModule } from '@angular/material/input';

import { MatFormFieldModule } from '@angular/material/form-field';

import {
  MatSnackBar,
  MatSnackBarModule
} from '@angular/material/snack-bar';


import { Employee } from '../../models/model';

import { EmployeeService } from '../../services/service';



@Component({

selector:'app-employee-table',

standalone:true,


imports:[

CommonModule,

MatTableModule,

MatSortModule,

MatButtonModule,

MatIconModule,

MatInputModule,

MatFormFieldModule,

MatSnackBarModule

],


templateUrl:'./employee-table.html',

styleUrl:'./employee-table.css'

})


export class EmployeeTableComponent
implements OnInit, AfterViewInit {


@Output()
addEmployee =
new EventEmitter<void>();


@Output()
editEmployee =
new EventEmitter<Employee>();


@Output()
viewEmployee =
new EventEmitter<Employee>();



displayedColumns:string[]=[

'employeeName',

'email',

'mobile',

'department',

'designation',

'joiningDate',

'salary',

'status',

'action'

];



dataSource =
new MatTableDataSource<Employee>();



@ViewChild(MatSort)
sort!:MatSort;



constructor(

private service:EmployeeService,

private snack:MatSnackBar

){}



ngOnInit(){


this.service.employees$

.subscribe(data=>{


this.dataSource.data=data;


});


}



ngAfterViewInit(){


this.dataSource.sort=this.sort;


}



applyFilter(event:Event){


const value =

(event.target as HTMLInputElement)

.value;


this.dataSource.filter =

value.trim().toLowerCase();


}



view(emp:Employee){


this.viewEmployee.emit(emp);


}



edit(emp:Employee){


this.editEmployee.emit(emp);


}



delete(id:number){


const confirmDelete =
confirm(
'Are you sure you want to delete this employee?'
);


if(!confirmDelete){

return;

}


this.service.deleteEmployee(id);



this.snack.open(

'Employee Deleted Successfully',

'Close',

{

duration:3000

}

);


}


}
