
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class FAQHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("faq") ||
      lowerCaseMessage.includes("frequently asked") ||
      lowerCaseMessage.includes("common question")
    ) {
      this.handleFAQRequest();
    }
  }
  
  handleFAQRequest() {
    const message = "Here are some frequently asked questions about therapy services:";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {
        widget: "commonFAQs"
      })
    );
  }
}
