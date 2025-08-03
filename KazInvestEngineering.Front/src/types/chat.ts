export interface ChatState {
  message: string;
  isLoading: boolean;
  error: string;
  serverResponse: string;
  displayedResponse: string;
  isTyping: boolean;
  hasInteracted: boolean;
  userMessages: string[];
}

export interface ChatResponse {
  responseMessage: string;
  success: boolean;
  error: string | null;
} 