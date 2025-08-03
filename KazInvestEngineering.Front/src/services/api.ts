import type { ChatResponse } from '../types/chat';

export const sendChatMessage = async (message: string): Promise<ChatResponse> => {
  const response = await fetch('https://localhost:7038/api/Chat/SendMessage', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error('Ошибка сервера');
  }

  return response.json();
}; 