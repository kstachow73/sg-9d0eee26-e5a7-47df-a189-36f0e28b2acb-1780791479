
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class TelehealthHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("telehealth") ||
      lowerCaseMessage.includes("teletherapy") ||
      lowerCaseMessage.includes("virtual") ||
      lowerCaseMessage.includes("video") ||
      lowerCaseMessage.includes("online") ||
      lowerCaseMessage.includes("remote") ||
      lowerCaseMessage.includes("zoom") ||
      lowerCaseMessage.includes("distance")
    ) {
      this.handleTelehealthQuestion();
    }
  }
  
  handleTelehealthQuestion() {
    const message = "I offer secure, HIPAA-compliant telehealth therapy sessions for clients throughout Michigan. Telehealth provides the same quality care as in-person sessions, with the added convenience of attending from your home or other private location.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {})
    );
    
    setTimeout(() => {
      const followUpMessage = "For telehealth sessions, you'll need:";
      const requirements = "• A private, quiet space\n• A reliable internet connection\n• A device with a camera and microphone (computer, tablet, or smartphone)\n• A secure client portal account (I'll help you set this up)";
      
      this.actionProvider.addMessageToState(
        this.actionProvider.createChatBotMessage(followUpMessage)
      );
      
      setTimeout(() => {
        this.actionProvider.addMessageToState(
          this.actionProvider.createChatBotMessage(requirements)
        );
        
        setTimeout(() => {
          const finalMessage = "Would you like to schedule a telehealth session or learn more about how it works?";
          
          this.actionProvider.addMessageToState(
            this.actionProvider.createChatBotMessage(finalMessage, {
              widget: "schedulingOptions"
            })
          );
        }, 1000);
      }, 1000);
    }, 1000);
  }
}
