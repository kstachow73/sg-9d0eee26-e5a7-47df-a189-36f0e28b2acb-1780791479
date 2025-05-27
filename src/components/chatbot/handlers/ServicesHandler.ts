
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class ServicesHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("service") ||
      lowerCaseMessage.includes("therapy") ||
      lowerCaseMessage.includes("counseling") ||
      lowerCaseMessage.includes("treatment") ||
      lowerCaseMessage.includes("session") ||
      lowerCaseMessage.includes("offer") ||
      lowerCaseMessage.includes("provide") ||
      lowerCaseMessage.includes("specialize") ||
      lowerCaseMessage.includes("specialty")
    ) {
      this.handleServicesQuestion();
    }
  }
  
  handleServicesQuestion() {
    const message = "I offer a range of therapy services including:";
    const servicesList = "• Individual therapy for adults\n• Depression and anxiety treatment\n• LGBTQ+ affirming care\n• Trauma-informed therapy\n• Stress management\n• Grief and loss counseling\n• Life transitions support";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message)
    );
    
    setTimeout(() => {
      this.actionProvider.addMessageToState(
        this.actionProvider.createChatBotMessage(servicesList)
      );
      
      setTimeout(() => {
        const followUpMessage = "Is there a specific service you'd like to learn more about?";
        
        this.actionProvider.addMessageToState(
          this.actionProvider.createChatBotMessage(followUpMessage, {
            widget: "servicesOptions"
          })
        );
      }, 1000);
    }, 1000);
  }
  
  handleSpecificService(service: string) {
    let response = "";
    
    switch (service.toLowerCase()) {
      case "depression":
        response = "I provide evidence-based therapy for depression, including cognitive-behavioral therapy (CBT) and mindfulness-based approaches. We'll work together to identify negative thought patterns, develop coping strategies, and build resilience to help you manage symptoms and improve your quality of life.";
        break;
      case "anxiety":
        response = "For anxiety treatment, I use a combination of cognitive-behavioral therapy (CBT), exposure therapy, and relaxation techniques. We'll identify triggers, challenge anxious thoughts, and develop practical skills to manage anxiety in your daily life.";
        break;
      case "lgbtq":
        response = "My LGBTQ+ affirming care provides a safe, supportive environment to explore gender and sexuality concerns. I have specialized training in LGBTQ+ issues and can help with identity exploration, coming out, transition support, relationship challenges, and addressing minority stress.";
        break;
      case "trauma":
        response = "I offer trauma-informed therapy using evidence-based approaches like EMDR (Eye Movement Desensitization and Reprocessing) and trauma-focused CBT. We'll work at your pace to process traumatic experiences, reduce symptoms, and develop healthy coping mechanisms.";
        break;
      case "grief":
        response = "Grief counseling provides support through the complex emotions of loss. I'll help you navigate the grieving process, honor your relationship with what was lost, and gradually find ways to move forward while maintaining meaningful connections to the past.";
        break;
      default:
        response = "I provide personalized therapy tailored to your unique needs and goals. Would you like to schedule an initial consultation to discuss how I can best support you?";
    }
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(response, {
        widget: "schedulingOptions"
      })
    );
  }
}
