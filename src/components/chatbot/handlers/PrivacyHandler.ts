
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class PrivacyHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("privacy") ||
      lowerCaseMessage.includes("confidential") ||
      lowerCaseMessage.includes("hipaa") ||
      lowerCaseMessage.includes("secure") ||
      lowerCaseMessage.includes("data") ||
      lowerCaseMessage.includes("information")
    ) {
      this.handlePrivacyQuestion();
    }
  }
  
  handlePrivacyQuestion() {
    const message = "I take your privacy and confidentiality very seriously. All therapy sessions and client information are protected under HIPAA (Health Insurance Portability and Accountability Act) regulations.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {
        widget: "privacyNotice"
      })
    );
  }
}
