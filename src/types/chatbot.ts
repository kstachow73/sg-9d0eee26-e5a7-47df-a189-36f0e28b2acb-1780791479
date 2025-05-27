
export interface ChatbotMessage {
  id: string;
  message: string;
  type: 'user' | 'bot';
  timestamp: number;
}

export interface ChatbotState {
  messages: ChatbotMessage[];
  currentTopic?: string;
  userInfo?: {
    name?: string;
    email?: string;
    phone?: string;
    concern?: string;
    insurance?: string;
  };
  isInCrisis?: boolean;
  needsScheduling?: boolean;
  needsInsuranceInfo?: boolean;
  lastInteraction: number;
}

export interface ChatbotConfig {
  initialMessages: string[];
  botName: string;
  userGreeting: string;
  botAvatar: string;
  userAvatar: string;
  placeholderText: string;
  headerText: string;
  customStyles: {
    botMessageColor: string;
    userMessageColor: string;
    fontFamily: string;
    fontSize: string;
    backgroundColor: string;
    headerColor: string;
  };
  widgetOptions: {
    showCloseButton: boolean;
    showHeader: boolean;
    showTypingIndicator: boolean;
    enableVoiceInput: boolean;
    enableAttachments: boolean;
    enableHistory: boolean;
  };
  privacyOptions: {
    showPrivacyNotice: boolean;
    privacyNoticeText: string;
    requirePrivacyAcknowledgment: boolean;
    dataRetentionPeriod: number;
  };
  accessibilityOptions: {
    highContrast: boolean;
    largeText: boolean;
    screenReaderSupport: boolean;
    keyboardNavigation: boolean;
  };
}

export interface ActionProviderInstance {
  createChatBotMessage: (message: string, options?: any) => any;
  createClientMessage: (message: string, options?: any) => any;
  setState: (setter: (prevState: any) => any) => void;
  addMessageToState: (message: any) => void;
  setChatbotMessage: (message: string) => void;
  addWidget: (widgetName: string, widgetData?: any) => void;
}

export interface MessageParserInstance {
  state: any;
  actionProvider: ActionProviderInstance;
}
