
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class GreetingHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("hello") ||
      lowerCaseMessage.includes("hi") ||
      lowerCaseMessage.includes("hey") ||
      lowerCaseMessage === "hello" ||
      lowerCaseMessage === "hi" ||
      lowerCaseMessage === "hey"
    ) {
      this.handleGreeting();
    }
  }
  
  handleGreeting() {
    const message = "Hello! Welcome to A Healthier You Counseling Center. How can I help you today?";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {
        widget: "quickReplyOptions"
      })
    );
  }
}
