import { LightningElement } from 'lwc';

export default class EmployeeCard_Day1 extends LightningElement {
    //the varialbe that we create inside this scope are known as Properties.
    
    empName='Tanmmey Nadgeerr';
    empDesignation='Developer';
    department='IT';
    empExperience='4.5years';
    project='LWC & Integration'; 
//conditional rendering 
    isActive=false;
    isOnLeave=false;


    handleActive(){
        console.log('Active button is Clicked');
        this.isActive=true;
        this.isOnLeave=false;
    }
    handleOnLeave(){
        console.log('On Leave button is Clicked');
        this.isOnLeave=true;
        this.isActive=false;
    }
    handleInActive(){
        console.log('On Leave button is Clicked');
        this.isOnLeave=false;
        this.isActive=false;
    }
}