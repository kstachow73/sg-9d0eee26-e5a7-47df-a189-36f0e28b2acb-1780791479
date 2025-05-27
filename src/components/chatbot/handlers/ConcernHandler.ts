
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class ConcernHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("depression") ||
      lowerCaseMessage.includes("anxiety") ||
      lowerCaseMessage.includes("stress") ||
      lowerCaseMessage.includes("trauma") ||
      lowerCaseMessage.includes("ptsd") ||
      lowerCaseMessage.includes("grief") ||
      lowerCaseMessage.includes("loss") ||
      lowerCaseMessage.includes("relationship") ||
      lowerCaseMessage.includes("lgbt") ||
      lowerCaseMessage.includes("transgender") ||
      lowerCaseMessage.includes("gender") ||
      lowerCaseMessage.includes("identity") ||
      lowerCaseMessage.includes("sexuality")
    ) {
      this.handleConcern(lowerCaseMessage);
    }
  }
  
  handleConcern(message: string) {
    let response = "";
    let widget = "";
    
    if (message.includes("depression")) {
      response = "Depression is one of my specialties. I provide evidence-based therapy approaches to help manage symptoms and develop coping strategies. Would you like to learn more about my approach to treating depression?";
      widget = "depressionResources";
    } else if (message.includes("anxiety")) {
      response = "I specialize in treating anxiety disorders using evidence-based approaches like CBT and mindfulness techniques. Would you like to learn more about how I help clients manage anxiety?";
      widget = "anxietyResources";
    } else if (message.includes("trauma") || message.includes("ptsd")) {
      response = "I provide trauma-informed care and have experience working with clients who have experienced various types of trauma. Would you like to learn more about my approach to trauma therapy?";
      widget = "traumaResources";
    } else if (message.includes("lgbt") || message.includes("transgender") || message.includes("gender") || message.includes("identity") || message.includes("sexuality")) {
      response = "I provide LGBTQ+ affirming care and create a safe, supportive environment for exploring gender and sexuality. Would you like to learn more about my approach to LGBTQ+ affirming therapy?";
      widget = "lgbtqResources";
    } else if (message.includes("grief") || message.includes("loss")) {
      response = "Grief and loss can be overwhelming experiences. I provide compassionate support to help you navigate these difficult emotions. Would you like to learn more about grief counseling?";
      widget = "griefResources";
    } else if (message.includes("relationship")) {
      response = "Relationship challenges can be difficult to navigate alone. I can help you develop communication skills and explore patterns that may be affecting your relationships. Would you like to learn more?";
    } else {
      response = "I provide therapy for a wide range of concerns including depression, anxiety, trauma, grief, relationship issues, and LGBTQ+ affirming care. Would you like to schedule a consultation to discuss your specific needs?";
      widget = "schedulingOptions";
    }
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(response, {
        widget: widget || undefined
      })
    );
  }
}
