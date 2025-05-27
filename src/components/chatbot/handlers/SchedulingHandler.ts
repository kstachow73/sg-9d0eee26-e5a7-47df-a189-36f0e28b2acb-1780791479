
import { ActionProviderInstance } from "../types/ActionProviderTypes";

export default class SchedulingHandler {
  private actionProvider: ActionProviderInstance;
  
  constructor(actionProvider: ActionProviderInstance) {
    this.actionProvider = actionProvider;
  }
  
  handle(message: string) {
    const lowerCaseMessage = message.toLowerCase();
    
    if (
      lowerCaseMessage.includes("schedule") ||
      lowerCaseMessage.includes("appointment") ||
      lowerCaseMessage.includes("book") ||
      lowerCaseMessage.includes("session") ||
      lowerCaseMessage.includes("availability") ||
      lowerCaseMessage.includes("available") ||
      lowerCaseMessage.includes("when can i") ||
      lowerCaseMessage.includes("meet")
    ) {
      if (lowerCaseMessage.includes("cancel")) {
        this.handleCancelAppointment();
      } else if (lowerCaseMessage.includes("reschedule") || lowerCaseMessage.includes("change")) {
        this.handleRescheduleAppointment();
      } else {
        this.handleScheduleAppointment();
      }
    }
  }
  
  handleScheduleAppointment() {
    const message = "I'd be happy to help you schedule an appointment! You can book directly through our online scheduling system, which shows all available times.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {
        delay: 1000,
        widget: "schedulingOptions"
      })
    );
  }
  
  handleCancelAppointment() {
    const message = "If you need to cancel an appointment, you can do so through the client portal or by calling our office at (866) 227-2708. Please note that we require 24 hours notice for cancellations to avoid a cancellation fee.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {
        delay: 1000
      })
    );
  }
  
  handleRescheduleAppointment() {
    const message = "To reschedule your appointment, please log in to the client portal or call our office at (866) 227-2708. You can see all available times and select a new appointment time that works for you.";
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(message, {
        delay: 1000,
        widget: "schedulingOptions"
      })
    );
  }
  
  handleSchedulingQuestion(question: string) {
    let response = "";
    
    if (question.includes("how long")) {
      response = "Initial consultations are 45 minutes, and regular therapy sessions are typically 50-55 minutes.";
    } else if (question.includes("cost") || question.includes("fee") || question.includes("price")) {
      response = "Session fees vary based on the type of service and your insurance coverage. We accept most major insurance plans and also offer self-pay options. Would you like more information about our fees or insurance?";
    } else if (question.includes("weekend") || question.includes("evening")) {
      response = "I do offer some evening appointments during the week. Weekend appointments are limited but may be available. The online scheduling system shows all current availability.";
    } else {
      response = "For specific scheduling questions, I recommend checking our online booking system or calling our office at (866) 227-2708.";
    }
    
    this.actionProvider.addMessageToState(
      this.actionProvider.createChatBotMessage(response, {
        delay: 1000
      })
    );
  }
}
