trigger AccountTrigger on Account (before insert, after insert) {
    if(Trigger.isInsert){
        if(Trigger.isBefore){
            AccountTriggerHandler.updateDesc(Trigger.New);
            AccountTriggerHandler.updateRating(Trigger.New);
        } 
        else if(Trigger.isAfter){
            AccountTriggerHandler.createContact(Trigger.New);
        }
        
    }
}