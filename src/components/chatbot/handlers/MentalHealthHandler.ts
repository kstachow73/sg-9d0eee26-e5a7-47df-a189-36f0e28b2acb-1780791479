
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class MentalHealthHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("mental health") ||
      lowerCaseMessage.includes("wellbeing") ||
      lowerCaseMessage.includes("well-being") ||
      lowerCaseMessage.includes("wellness") ||
      lowerCaseMessage.includes("self care") ||
      lowerCaseMessage.includes("self-care") ||
      lowerCaseMessage.includes("resources") ||
      lowerCaseMessage.includes("coping") ||
      lowerCaseMessage.includes("strategies")
    ) {
      this.handleMentalHealthQuestion();
    }
  }
  
  handleMentalHealthQuestion() {
    const message = "Mental health is just as important as physical health. I offer a variety of resources to support your mental wellbeing, including therapy services, self-care strategies, and educational materials.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {})
    );
    
    setTimeout(() => {
      const followUpMessage = "Would you like to explore some mental health resources or learn more about specific mental health concerns?";
      
      this.actionProvider.addMessageToState(
        this.actionProvider.createChatBotMessage(followUpMessage, {
          widget: "resourceLinks",
        })
      );
    }, 1000);
  }
}
