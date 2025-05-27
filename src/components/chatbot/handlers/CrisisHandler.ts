
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class CrisisHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("crisis") ||
      lowerCaseMessage.includes("emergency") ||
      lowerCaseMessage.includes("suicidal") ||
      lowerCaseMessage.includes("kill myself") ||
      lowerCaseMessage.includes("hurt myself") ||
      lowerCaseMessage.includes("end my life") ||
      lowerCaseMessage.includes("suicide")
    ) {
      this.handleCrisis();
    }
  }
  
  handleCrisis() {
    const message = "If you're experiencing a mental health crisis or emergency, please call 988 (National Suicide Prevention Lifeline) or text HOME to 741741 to reach the Crisis Text Line. If it's a life-threatening emergency, please call 911 or go to your nearest emergency room.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {
        widget: "crisisResources"
      })
    );
  }
}
