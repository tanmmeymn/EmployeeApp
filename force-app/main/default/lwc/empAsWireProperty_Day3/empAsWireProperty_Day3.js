import { LightningElement, wire } from 'lwc';
import getEmpDetails from '@salesforce/apex/EmployeeDirectoryController.getEmpDetails';
import createEmployeeRecord from '@salesforce/apex/EmployeeDirectoryController.createEmployeeRecord';
import updateEmployeeRecord from '@salesforce/apex/EmployeeDirectoryController.updateEmployeeRecord';

import deletEmployeeRecord from'@salesforce/apex/EmployeeDirectoryController.deletEmployeeRecord';
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { refreshApex } from '@salesforce/apex';
import EMPLOYEEDETAILS_OBJECT from '@salesforce/schema/Employee_Details__c';
import DEPARTMENT_FIELD from '@salesforce/schema/Employee_Details__c.Department__c';
import { getObjectInfo, getPicklistValues } from 'lightning/uiObjectInfoApi';
import { NavigationMixin } from 'lightning/navigation';
import LightningConfirm from 'lightning/confirm';

const ROW_ACTIONS = [

    { label: 'View', name: 'view', iconName: 'utility:preview' },
    { label: 'Edit', name: 'edit', iconName: 'utility:edit' },
    { label: 'Delete', name: 'delete', iconName: 'utility:delete' },
    { label: 'Send Eamil', name: 'sendEmail', iconName: 'utility:email' }

]

const tablecolumns = [
    { label: 'Emp Code', fieldName: 'Name' },
    { label: 'Emp Name', fieldName: 'Employee_Name__c' },
    { label: 'Emp City', fieldName: 'City__c' },
    { label: 'Emp Phone', fieldName: 'Phone__c' },
    { label: 'Emp Email', fieldName: 'Email__c' },
    { label: 'Emp Department', fieldName: 'Department__c' },
    /*
    {
    //implemented for PRevioud Scenario
        label: 'Action', type: 'button', initialWidth: 130,
        typeAttributes: {
            //label: 'View', name: 'View', iconName: 'utility:preview', iconPostion: 'left', variant: 'brand'
        }    
    }*/
    // impletation for new scenario
    {
        type: 'action',
        typeAttributes: {
            rowActions: ROW_ACTIONS
        }
    }

];

export default class EmpAsWireProperty_Day3 extends NavigationMixin(LightningElement) {
    columns = tablecolumns
    selectedDept = '';
    employeeRecs;      // holds the records returned by Apex
    error;             // holds the error, if any
    isLoaded = false;  // true once the wire has finished for the current department
    
    showForm = false;
    employee = { Employee_Name__c: '', Department__c: '', Phone__c: '', Email__c: '' };
    wiredResultData;
    isEditMode= false;


    get modalTitle(){
        return this.isEditMode?'Update Employee':'Add Employee';
    }

    get buttonLabel(){
        return this.isEditMode?'Update':'Create';
    }
    /* 
    // For hard coded picklist values-----static data
    deptOptions = [
        { label: 'All', value: '' },
        { label: 'Marketing', value: 'Marketing' },
        { label: 'HR', value: 'HR' },
        { label: 'IT', value: 'IT' },
        { label: 'Finance', value: 'Finance' },
        { label: 'Security', value: 'Security' }
    ]
    */

    @wire(getObjectInfo, {
        objectApiName: EMPLOYEEDETAILS_OBJECT
    }) employeeObjectInfo;

    //fetch picklist vakue dynamically
    @wire(getPicklistValues, {
        recordTypeId: '$employeeObjectInfo.data.defaultRecordTypeId',
        fieldApiName: DEPARTMENT_FIELD
    }) wireDeptValues({ data, error }) {
        if (data) {
            this.deptOptions = [
                {
                    label: 'All', value: ''
                },
                ...data.values
            ];
        }
        else if (error) {
            console.log('Error is ==>', error);
        }
    }


    





    handleDept(event) {
        console.log('Department Selected is ==', event.detail.value)
        this.isLoaded = false;   // show spinner until the new result arrives
        this.selectedDept = event.detail.value;

    }

    //@wire (getEmpDetails) empData;// record list ---- non parameterized 

    //record list parameterized non parameterized
    /*
    @wire (getEmpDetails,{
        department:'$selectedDept'
    }) empData;
    */

    // wire as a function so data and error are stored separately
    @wire(getEmpDetails, {
        department: '$selectedDept'
    }) wiredEmployees(result) {
        this.wiredResultData = result;


        if (result.data) {
            // YOUR LOGIC: append the department to the employee name
            this.employeeRecs = result.data.map(emp => {
                return {
                    ...emp, Employee_Name__c:
                        emp.Employee_Name__c +
                        '(' +
                        (emp.Department__c ? emp.Department__c : 'Not Assigned')
                        + ')'
                };
            });
            this.error = undefined;
            this.isLoaded = true;
        } else if (result.error) {
            this.employeeRecs = undefined;
            this.error = result.error;
            this.isLoaded = true;
        }
    }

    // true only when at least one record came back
    get hasData() {
        return !!(this.employeeRecs && this.employeeRecs.length > 0);
    }

    // true when the call succeeded but returned zero records
    get showNoResult() {
        return this.isLoaded && !this.error && !!this.employeeRecs && this.employeeRecs.length === 0;
    }

    // true when the Apex call failed
    get hasError() {
        return !!this.error;
    }

    // text shown in the no-result box
    get noResultMessage() {
        return this.selectedDept
            ? `No employees found for the ${this.selectedDept} department.`
            : 'No employees found.';
    }

    handleForm() {
        this.showForm = true;
        this.isEditMode=false;
        this.employee = { Employee_Name__c: '', Department__c: '', Phone__c: '', Email__c: '' };
        console.log('Add Employee Button is clicked,show form');
        console.log('Form  showing now ====', this.showForm);
    }

    handleInputChange(event) {
        const fieldName = event.target.name;
        const fieldValue = event.target.value;

        console.log('fieldName is ==', fieldName);
        console.log('fieldValue is ==', fieldValue);
        this.employee = { ...this.employee, [fieldName]: fieldValue };
        console.log('Employee Reord==', this.employee);
        console.log('Employee Reord size==', this.employee.length);


    }

    handleCloseModal() {
        console.log('Modal Close button is clicked');
        this.showForm = false;

    }

    // on click on create method thi willbe called
    handleSaveEmployeeRec() {
        if( !this.isEditMode){
            console.log('Create Employee button is clicked');
        createEmployeeRecord({
            empRec: this.employee
        }).then(() => {
            this.showToast('SUCCESS', 'Employee Created Successfully', 'success');
            this.showForm = false;
            this.employee = { Employee_Name__c: '', Department__c: '', Phone__c: '', Email__c: '' };
            return refreshApex(this.wiredResultData);
        }).catch(error => {
            this.showToast('ERROR', error.body.message, 'error');
        });
        }
        else{
            console.log('Update  Employee button is clicked');
            updateEmployeeRecord({
                empUpdatedRec:this.employee
            }).then(() => {
            this.showToast('SUCCESS', 'Employee Updated Successfully', 'success');
            this.showForm = false;
            this.employee = { Employee_Name__c: '', Department__c: '', Phone__c: '', Email__c: '' };
            return refreshApex(this.wiredResultData);
        }).catch(error => {
            this.showToast('ERROR', error.body.message, 'error');
        });
        }
        
    }

    showToast(title, message, variant) {

        const evt = new ShowToastEvent({ title, message, variant });
        this.dispatchEvent(evt);
    }


    handleRowAction(event) {
        console.log('handleRowAction button is clicked ');
        const actionName = event.detail.action.name;
        console.log('actionName is ====', actionName);


        const selectedEmp = event.detail.row;
        console.log('Record Name is---->', selectedEmp.Employee_Name__c);
        // implemented for Old Viev button Scenario\
        /*
        if (actionName === 'view') {
            // call the method which will navigate the record 

            this.navigateToEmpRecord(selectedEmp.Id);
        }
            */

        // new scenario
        switch (actionName) {
            case 'view': this.navigateToEmpRecord(selectedEmp.Id);
                break;
            case 'edit':
                //this.showToast('INFO', 'Edit functionality will be implemented','Info');
                this.isEditMode= true;
                this.employee={...selectedEmp};
                this.showForm=true;
                break;
            case 'delete':
                //this.showToast('INFO', 'Delete functionality will be implemented','Info');
                this.handleDeleteEmployee(selectedEmp.Id)
                break;
            case 'sendEmail':
                this.showToast('INFO', 'Send Email functionality will be implemented','Info');
                break;

                default:
                    this.showToast('ERROR', 'Unknown Error ','Error');


        }
    }
    // Delete method
    async handleDeleteEmployee(recordId){
        const result = await LightningConfirm.open({
            message: 'Are you sure, you want to delete the Employee record?',
            label: 'Confirm deletion?',
            theme: 'header',
        });
        console.log('confirm result', result);
        if(result){
            this.deleteEmployee(recordId);// call apex call method to delete the record
        }
    }

    deleteEmployee(recordId){
        deletEmployeeRecord({
            deleteEmpRecId:recordId
        })
        .then(()=>{
            this.showToast('Record Deleted ', 'Employee Record Deleted ', 'success');
            return refreshApex(this.wiredResultData);
    }).catch(error=>{
        this.showToast('ERROR', error.body.message, 'error');
                console.log('Error is ', error);

    })
        }

    navigateToEmpRecord(recordId) {
        this[NavigationMixin.Navigate]({
            type: "standard__recordPage",
            attributes: {
                recordId: recordId,
                actionName: "view",
            }
        });

        /*
            .then(() => {
    
                //this.employee={ Employee_Name__c: '', Department__c: '', Phone__c: '', Email__c: '' };
                return refreshApex(this.wiredResultData);
            }).catch(error => {
                //this.showToast('ERROR', error.body.message, 'error');
                console.log('Error is ', error);
            });*/

    }
}



