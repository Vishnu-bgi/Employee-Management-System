import {
Component,
EventEmitter,
Input,
OnChanges,
Output
} from '@angular/core';


import {
CommonModule
} from '@angular/common';


import {
FormBuilder,
FormGroup,
ReactiveFormsModule,
Validators
} from '@angular/forms';



import {
MatFormFieldModule
} from '@angular/material/form-field';


import {
MatInputModule
} from '@angular/material/input';


import {
MatButtonModule
} from '@angular/material/button';


import {
MatSelectModule
} from '@angular/material/select';


import {
MatDatepickerModule
} from '@angular/material/datepicker';


import {
MatNativeDateModule
} from '@angular/material/core';


import {
MatSnackBar,
MatSnackBarModule
} from '@angular/material/snack-bar';



import {
Employee
} from '../../models/model';


import {
EmployeeService
} from '../../services/service';




@Component({

selector:'app-employee-form',

standalone:true,


imports:[

CommonModule,

ReactiveFormsModule,

MatFormFieldModule,

MatInputModule,

MatButtonModule,

MatSelectModule,

MatDatepickerModule,

MatNativeDateModule,

MatSnackBarModule

],


templateUrl:'./employee-form.html',

styleUrl:'./employee-form.css'

})


export class EmployeeFormComponent
implements OnChanges {



@Input()

employee:Employee|null=null;



@Output()

closeForm=new EventEmitter<void>();



employeeForm!:FormGroup;



today=new Date();




constructor(

private fb:FormBuilder,

private service:EmployeeService,

private snack:MatSnackBar

){



this.employeeForm=this.fb.group({


employeeName:[

'',

[

Validators.required,

Validators.pattern('^[A-Za-z ]+$')

]

],



email:[

'',

[

Validators.required,

Validators.email

]

],




mobile:[

'',

[

Validators.required,

Validators.pattern('^[0-9]{10}$')

]

],




department:[

'',

Validators.required

],




designation:[

'',

Validators.required

],




joiningDate:[

'',

Validators.required

],




salary:[

'',

[

Validators.required,

Validators.min(1)

]

],




status:[

'Active',

Validators.required

]


});


}




ngOnChanges(){



if(this.employee){



this.employeeForm.patchValue(

this.employee

);



}

else{


this.employeeForm.reset({

status:'Active'

});


}



}




saveEmployee(){



if(this.employeeForm.invalid){



this.employeeForm.markAllAsTouched();



return;



}





const formValue=

this.employeeForm.value;




if(this.employee){



this.service.updateEmployee({


...this.employee,

...formValue


});



this.snack.open(

'Employee Updated Successfully',

'Close',

{

duration:3000

}

);



}

else{


this.service.addEmployee({


id:Date.now(),

...formValue


});



this.snack.open(

'Employee Added Successfully',

'Close',

{

duration:3000

}

);



}





this.closeForm.emit();





this.employeeForm.reset({

status:'Active'

});



}



}
// 