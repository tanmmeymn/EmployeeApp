import { LightningElement } from 'lwc';

export default class EmployeeRegistration_Day2 extends LightningElement {
    empName='';
    empEmail='';
    empPhone='';
    empSalary='';
    empJoiningDate='';
    empDept='';
    empAddress='';
    isChecked=false;
    isActive=false;
    deptOptions=[
        {label:'Engineering',value:'Engeering'},
        {label:'Medical',value:'Medical'},
        {label:'IT',value:'IT'},
        {label:'Finance',value:'Finance'},
    ]


    handleName(event){
        console.log('handleName clicked');
        this.empName=event.target.value;
        console.log('Name Typed by user is ', this.empName);
    }

    handleEmail(event){
        this.empEmail=event.target.value;
        console.log('handleEmail');
        console.log('Email Typed by user is ', this.empEmail);

    }

    handlePhoneChange(){
        this.empPhone=event.target.value;
        console.log('phone Typed by user is ', this.empPhone);  

    }
    handleSalary(){
        this.empSalary=event.target.value;
        console.log('Salary Typed by user is ', this.empSalary);  

    }
    handleDate(){
        this.empJoiningDate=event.target.value;
        console.log('Date Typed by user is ', this.empJoiningDate);  
    }
    handleDept(){
        this.empDept=event.detail.value;
        console.log('Dept Typed by user is ', this.empDept); 
    }

    handleAddress(){
        this.empAddress=event.target.value;
        console.log('Address Typed by user is ', this.empAddress); 
    }
    handleCheckbox(){
        this.isChecked=event.target.checked;
        console.log('checkbox clicked ', this.isChecked); 
    }
    handleToggle(){
        this.isActive=event.target.checked;
        console.log('Toggle clicked ', this.isActive); 

    }
    handleSave(){
        console.log('save button is clicked'); 
        alert('Dummy test, no logic required');
    }
    handleRest(){
        console.log('Reset button is clicked'); 
        this.empName='';
        this.empEmail='';
        this.empPhone='';
        this.empSalary='';
        this.empJoiningDate='';
        this.empDept='';
        this.empAddress='';
        this.isChecked=false;
        this.isActive= false;

    }
    handleDelete(){
        console.log('Delete button is clicked'); 
    }
}