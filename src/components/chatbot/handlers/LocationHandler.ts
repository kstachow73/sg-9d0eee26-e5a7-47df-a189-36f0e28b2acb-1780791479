
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class LocationHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("location") ||
      lowerCaseMessage.includes("address") ||
      lowerCaseMessage.includes("office") ||
      lowerCaseMessage.includes("where") ||
      lowerCaseMessage.includes("directions") ||
      lowerCaseMessage.includes("find you") ||
      lowerCaseMessage.includes("grand blanc") ||
      lowerCaseMessage.includes("michigan") ||
      lowerCaseMessage.includes("mi")
    ) {
      this.handleLocationQuestion();
    }
  }
  
  handleLocationQuestion() {
    const message = "My office is located at:";
    const address = "10751 S. Saginaw Street, Suite L\nGrand Blanc, MI 48439";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message)
    );
    
    setTimeout(() => {
      this.actionProvider.addMessageToState(
        this.actionProvider.createChatBotMessage(address)
      );
      
      setTimeout(() => {
        const followUpMessage = "I'm conveniently located in Grand Blanc, Michigan, serving clients throughout Genesee County and surrounding areas. I also offer telehealth services for clients throughout Michigan.";
        
        this.actionProvider.addMessageToState(
          this.actionProvider.createChatBotMessage(followUpMessage, {
            widget: "locationMap"
          })
        );
      }, 1000);
    }, 1000);
  }
}
