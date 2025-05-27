
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class FollowupHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("follow up") ||
      lowerCaseMessage.includes("follow-up") ||
      lowerCaseMessage.includes("followup") ||
      lowerCaseMessage.includes("after session") ||
      lowerCaseMessage.includes("between sessions") ||
      lowerCaseMessage.includes("homework") ||
      lowerCaseMessage.includes("exercises") ||
      lowerCaseMessage.includes("practice")
    ) {
      this.handleFollowupQuestion();
    }
  }
  
  handleFollowupQuestion() {
    const message = "Follow-up and between-session work are important parts of the therapeutic process. Depending on your goals and treatment plan, I may provide resources, exercises, or reflective activities to support your progress between sessions.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {})
    );
    
    setTimeout(() => {
      const followUpMessage = "You can access these resources through the client portal, and we'll review your experiences and insights during our next session. This helps reinforce the skills and insights gained in therapy.";
      
      this.actionProvider.addMessageToState(
        this.actionProvider.createChatBotMessage(followUpMessage, {})
      );
      
      setTimeout(() => {
        const finalMessage = "Would you like to learn more about the therapy process or schedule a session?";
        
        this.actionProvider.addMessageToState(
          this.actionProvider.createChatBotMessage(finalMessage, {
            widget: "schedulingOptions"
          })
        );
      }, 1000);
    }, 1000);
  }
}
