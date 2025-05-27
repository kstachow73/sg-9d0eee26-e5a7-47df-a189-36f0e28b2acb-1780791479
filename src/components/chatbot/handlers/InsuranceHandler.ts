
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class InsuranceHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("insurance") ||
      lowerCaseMessage.includes("covered") ||
      lowerCaseMessage.includes("coverage") ||
      lowerCaseMessage.includes("blue cross") ||
      lowerCaseMessage.includes("aetna") ||
      lowerCaseMessage.includes("cigna") ||
      lowerCaseMessage.includes("united") ||
      lowerCaseMessage.includes("medicare") ||
      lowerCaseMessage.includes("medicaid") ||
      lowerCaseMessage.includes("bcbs") ||
      lowerCaseMessage.includes("pay") ||
      lowerCaseMessage.includes("cost") ||
      lowerCaseMessage.includes("fee") ||
      lowerCaseMessage.includes("price") ||
      lowerCaseMessage.includes("afford")
    ) {
      this.handleInsuranceQuestion();
    }
  }
  
  handleInsuranceQuestion() {
    const message = "I accept many major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, United Healthcare, Medicare, and Medicaid. I also offer self-pay options with a sliding scale fee structure for those without insurance coverage.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {})
    );
    
    setTimeout(() => {
      const followUpMessage = "Would you like to verify your insurance coverage or learn more about my fees?";
      
      this.actionProvider.addMessageToState(
        this.actionProvider.createChatBotMessage(followUpMessage, {
          widget: "insuranceVerification",
        })
      );
    }, 1000);
  }
}
