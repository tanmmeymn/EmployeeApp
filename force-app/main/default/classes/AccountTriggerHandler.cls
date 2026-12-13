public class AccountTriggerHandler {
    
    
    public static void updateDesc(List<Account> accList){
        
        for(Account acc: accList){
        	acc.Description='Before insert Trigger Event';
        }
    }
    
    public static void updateRating(List<Account>accList){
        
        for(Account acc: accList){
            if(acc.Industry=='Media'){
                acc.Rating='Hot';
                
            }
        }
    }
    
    public static void createContact(List<Account> accList){
        List<Contact> conList= new List<Contact>();
        for (Account acc :accList){
            contact con = new contact();
            con.FirstName ='Test';
            con.LastName =acc.name;
            con.AccountId =acc.Id;
            conList.add(con);
        } 
        insert conList;
    }

}