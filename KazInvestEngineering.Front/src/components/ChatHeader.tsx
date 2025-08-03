import { FaComment } from 'react-icons/fa';

interface ChatHeaderProps {
  hasInteracted: boolean;
}

export const ChatHeader = ({ hasInteracted }: ChatHeaderProps) => {
  return (
    <div className="chat-header">
      {!hasInteracted && (
        <>
          <div className="chat-icon">
            <FaComment />
          </div>
          <div className="greeting">
            <h1>Hi there!</h1>
          </div>
        </>
      )}
    </div>
  );
}; 