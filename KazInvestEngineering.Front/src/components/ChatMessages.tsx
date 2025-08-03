interface ChatMessagesProps {
  hasInteracted: boolean;
  userMessages: string[];
  displayedResponse: string;
  isTyping: boolean;
}

export const ChatMessages = ({ 
  hasInteracted, 
  userMessages, 
  displayedResponse, 
  isTyping 
}: ChatMessagesProps) => {
  if (!hasInteracted) return null;

  return (
    <div className="messages-container">
      {userMessages.map((userMsg, index) => (
        <div key={index} className="message user-message">
          {userMsg}
        </div>
      ))}
      {displayedResponse && (
        <div className="message server-message">
          {displayedResponse}
          {isTyping && <span className="cursor">|</span>}
        </div>
      )}
    </div>
  );
}; 