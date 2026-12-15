public class EmployeeDirectoryController {
    @AuraEnabled(cacheable =true)
    public static List<Employee_Details__c>getEmpDetails(String department){

        try{
            List<Employee_Details__c>empData = new List<Employee_Details__c>();
            if (string.isBlank(department)){
                system.debug('department in IF block=='+department);
                empData=[SELECT Id,Name,Employee_Name__c, City__c ,Phone__c,Email__c,Department__c 
                FROM Employee_Details__c ORDER BY Name];
            }
            else{
                system.debug('department in else block=='+department);
                empData = [SELECT Id,Name,Employee_Name__c, City__c ,Phone__c,Email__c,Department__c 
                FROM Employee_Details__c  where Department__c=:department ORDER BY Name];
            }
            

            system.debug('sizeof empDetails=='+empData.size());
            return empData;

        }catch(Exception e)
        {
            system.debug('error is ===>'+e.getMessage());
            throw new AuraHandledException(e.getMessage());
        }

        
    } 

    @AuraEnabled
    public static void  createEmployeeRecord(Employee_Details__c empRec){
        try{
            if(empRec!= null){
                INSERT empRec;
                system.debug('Record has been sucessfully inserted through the apex class method');
            }
            else {
                system.debug('No data is present to insert ');
            }

        }catch(exception e){
            throw  new AuraHandledException(e.getMessage());
        }
        


    }

    @AuraEnabled
    public static void  updateEmployeeRecord(Employee_Details__c empUpdatedRec){
        try{
            if(empUpdatedRec!= null){
                UPDATE empUpdatedRec;
                system.debug('Record has been sucessfully updated through the apex class method');
            }
            else {
                system.debug('No data is present to update ');
            }

        }catch(exception e){
            throw  new AuraHandledException(e.getMessage());
        }
        


    }
    @AuraEnabled
    public static void deletEmployeeRecord (Id deleteEmpRecId){
        try{
            if(deleteEmpRecId!= null){
                Employee_Details__c empRecord= [SELECT Id from Employee_Details__c where Id=:deleteEmpRecId limit 1 ];
                DELETE empRecord;
            }

        } catch(exception e){
            throw  new AuraHandledException(e.getMessage());
        }
    }
}