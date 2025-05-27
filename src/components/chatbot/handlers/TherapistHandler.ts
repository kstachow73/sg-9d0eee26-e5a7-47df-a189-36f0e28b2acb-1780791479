
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class TherapistHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("therapist") ||
      lowerCaseMessage.includes("about you") ||
      lowerCaseMessage.includes("kevin") ||
      lowerCaseMessage.includes("stachowiak") ||
      lowerCaseMessage.includes("credentials") ||
      lowerCaseMessage.includes("license") ||
      lowerCaseMessage.includes("education") ||
      lowerCaseMessage.includes("experience") ||
      lowerCaseMessage.includes("background") ||
      lowerCaseMessage.includes("approach") ||
      lowerCaseMessage.includes("specialty")
    ) {
      this.handleTherapistQuestion();
    }
  }
  
  handleTherapistQuestion() {
    const message = "I'm Kevin B. Stachowiak, a Licensed Masters Social Worker (LMSW) with over 10 years of experience in mental health therapy. I specialize in depression, anxiety, trauma, and LGBTQ+ affirming care.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {})
    );
    
    setTimeout(() => {
      const education = "My educational background includes:";
      const educationDetails = "• Master of Social Work (MSW) from the University of Michigan\n• Bachelor of Science in Psychology from Michigan State University\n• Ongoing professional development in evidence-based therapy approaches";
      
      this.actionProvider.addMessageToState(
        this.actionProvider.createChatBotMessage(education)
      );
      
      setTimeout(() => {
        this.actionProvider.addMessageToState(
          this.actionProvider.createChatBotMessage(educationDetails)
        );
        
        setTimeout(() => {
          const approach = "My therapeutic approach is client-centered, compassionate, and evidence-based. I draw from cognitive-behavioral therapy, mindfulness practices, and strengths-based interventions to help clients develop effective coping strategies and achieve their goals.";
          
          this.actionProvider.addMessageToState(
            this.actionProvider.createChatBotMessage(approach)
          );
        }, 1000);
      }, 1000);
    }, 1000);
  }
}
