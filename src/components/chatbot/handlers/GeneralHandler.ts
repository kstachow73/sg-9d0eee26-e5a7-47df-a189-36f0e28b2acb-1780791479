
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class GeneralHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    // This is a fallback handler for messages that don't match other patterns
    // Only respond if no other handler has responded
    
    // Check if this is the first message or a greeting
    if (message.trim().length < 5) {
      // Very short message, likely just a greeting
      return;
    }
    
    // Generic response for messages that don't match specific patterns
    const response = "Thank you for your message. I provide therapy services for depression, anxiety, trauma, and LGBTQ+ affirming care. How can I help you today?";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(response, {
        widget: "quickReplyOptions"
      })
    );
  }
}
