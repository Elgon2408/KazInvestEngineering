import { useState, useEffect } from 'react';
import { sendChatMessage } from '../services/api';
import type { ChatState } from '../types/chat';

export const useChat = () => {
  const [state, setState] = useState<ChatState>({
    message: '',
    isLoading: false,
    error: '',
    serverResponse: '',
    displayedResponse: '',
    isTyping: false,
    hasInteracted: false,
    userMessages: []
  });

  useEffect(() => {
    if (state.serverResponse && !state.isTyping) {
      setState(prev => ({ ...prev, isTyping: true, displayedResponse: '' }));
      let index = 0;
      
      const typeInterval = setInterval(() => {
        if (index < state.serverResponse.length) {
          setState(prev => ({ 
            ...prev, 
            displayedResponse: prev.displayedResponse + state.serverResponse[index] 
          }));
          index++;
        } else {
          setState(prev => ({ ...prev, isTyping: false }));
          clearInterval(typeInterval);
        }
      }, 30);

      return () => clearInterval(typeInterval);
    }
  }, [state.serverResponse]);

  const sendMessage = async () => {
    if (!state.message.trim()) {
      setState(prev => ({ ...prev, error: 'Пожалуйста, введите сообщение' }));
      return;
    }

    setState(prev => ({
      ...prev,
      hasInteracted: true,
      userMessages: [...prev.userMessages, state.message.trim()],
      isLoading: true,
      error: '',
      serverResponse: '',
      displayedResponse: ''
    }));

    try {
      const data = await sendChatMessage(state.message.trim());
      
      if (data.success) {
        setState(prev => ({
          ...prev,
          serverResponse: data.responseMessage,
          message: ''
        }));
      } else {
        setState(prev => ({
          ...prev,
          error: data.error || 'Произошла ошибка'
        }));
      }
    } catch (err) {
      setState(prev => ({
        ...prev,
        error: 'Ошибка соединения с сервером'
      }));
      console.error('Ошибка:', err);
    } finally {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const updateMessage = (message: string) => {
    setState(prev => ({ ...prev, message }));
  };

  const clearError = () => {
    setState(prev => ({ ...prev, error: '' }));
  };

  return {
    ...state,
    sendMessage,
    updateMessage,
    clearError
  };
}; 