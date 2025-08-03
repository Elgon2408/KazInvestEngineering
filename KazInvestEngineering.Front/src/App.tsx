import { useChat } from './hooks/useChat';
import { ChatHeader } from './components/ChatHeader';
import { WelcomeContent } from './components/WelcomeContent';
import { ChatMessages } from './components/ChatMessages';
import { LoadingIndicator } from './components/LoadingIndicator';
import { ChatInput } from './components/ChatInput';
import { ErrorMessage } from './components/ErrorMessage';
import './App.css';

function App() {
  const {
    message,
    isLoading,
    error,
    displayedResponse,
    isTyping,
    hasInteracted,
    userMessages,
    sendMessage,
    updateMessage
  } = useChat();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <ChatHeader hasInteracted={hasInteracted} />
      <WelcomeContent hasInteracted={hasInteracted} />
      <ChatMessages 
        hasInteracted={hasInteracted}
        userMessages={userMessages}
        displayedResponse={displayedResponse}
        isTyping={isTyping}
      />
      <LoadingIndicator isLoading={isLoading} />
      <ChatInput
        message={message}
        isLoading={isLoading}
        hasInteracted={hasInteracted}
        onMessageChange={updateMessage}
        onSend={sendMessage}
        onKeyDown={handleKeyDown}
      />
      <ErrorMessage error={error} />
    </div>
  );
}

export default App;