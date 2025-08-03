import { BiSolidMicrophone } from "react-icons/bi";
import { IoIosArrowForward } from "react-icons/io";
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';

interface ChatInputProps {
  message: string;
  isLoading: boolean;
  hasInteracted: boolean;
  onMessageChange: (message: string) => void;
  onSend: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

export const ChatInput = ({
  message,
  isLoading,
  hasInteracted,
  onMessageChange,
  onSend,
  onKeyDown
}: ChatInputProps) => {
  const { isListening, transcript, startListening, stopListening, resetTranscript, error } = useSpeechRecognition();

  const handleMicrophone = () => {
    if (isListening) {
      stopListening();
      if (transcript.trim()) {
        onMessageChange(transcript.trim());
      }
      resetTranscript();
    } else {
      startListening();
    }
  };

  return (
    <div className={`input-container ${hasInteracted ? 'centered' : ''}`}>
      <div className={`input-field ${isLoading ? 'loading' : ''}`}>
        <div
          className={`microphone-icon ${isListening ? 'listening' : ''}`}
          onClick={handleMicrophone}
          title={isListening ? 'Остановить запись' : 'Начать запись'}
        >
          <BiSolidMicrophone size={'1.5em'} />
        </div>
        <input
          type="text"
          placeholder={isListening ? "Говорите..." : "Ask whatever you want"}
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={isLoading}
          style={{ background: 'transparent', border: 'none', outline: 'none', color: 'white', flex: 1 }}
        />
        <button
          className="send-button"
          onClick={onSend}
          disabled={isLoading || !message.trim()}
        >
          <IoIosArrowForward />
        </button>
      </div>
      {error && (
        <div className="speech-error">
          {error}
        </div>
      )}
    </div>
  );
}; 