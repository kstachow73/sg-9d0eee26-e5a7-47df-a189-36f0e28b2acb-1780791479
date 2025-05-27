
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class ContactHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("contact") ||
      lowerCaseMessage.includes("email") ||
      lowerCaseMessage.includes("phone") ||
      lowerCaseMessage.includes("call") ||
      lowerCaseMessage.includes("reach") ||
      lowerCaseMessage.includes("talk to") ||
      lowerCaseMessage.includes("message") ||
      lowerCaseMessage.includes("get in touch")
    ) {
      this.handleContactRequest();
    }
  }
  
  handleContactRequest() {
    const message = "You can contact me in several ways:\n\n• Phone: (866) 227-2708\n• Email: help@ahycc.com\n• Address: 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439\n\nOr you can fill out the contact form below, and I'll get back to you as soon as possible.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {
        widget: "contactForm"
      })
    );
  }
}
