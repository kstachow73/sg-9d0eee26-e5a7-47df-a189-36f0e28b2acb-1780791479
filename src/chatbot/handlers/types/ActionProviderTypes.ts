
export interface ActionProviderInstance {
  createChatBotMessage: (message: string, options?: ChatBotMessageOptions) => ChatBotMessage;
  createClientMessage: (message: string, options?: ChatBotMessageOptions) => ChatBotMessage;
  setState: (setter: (prevState: any) => any) => void;
  addMessageToState: (message: ChatBotMessage) => void;
  setChatbotMessage: (message: string) => void;
  addWidget: (widgetName: string, widgetData?: any) => void;
}

export interface ChatBotMessage {
  message: string;
  type: "bot" | "user";
  id: string;
  widget?: string;
  widgetData?: any;
}

export interface ChatBotMessageOptions {
  widget?: string;
  widgetData?: any;
  delay?: number;
  loading?: boolean;
  terminateLoading?: boolean;
  withAvatar?: boolean;
}

export interface ChatBotState {
  messages: ChatBotMessage[];
  lastInteraction: number;
  currentTopic?: string;
  userInfo?: {
    name?: string;
    email?: string;
    phone?: string;
    concern?: string;
  };
}
