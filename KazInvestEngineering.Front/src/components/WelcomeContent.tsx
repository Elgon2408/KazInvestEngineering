interface WelcomeContentProps {
  hasInteracted: boolean;
}

export const WelcomeContent = ({ hasInteracted }: WelcomeContentProps) => {
  if (hasInteracted) return null;

  return (
    <div className="main-content">
      <h1 className="main-title">What would you like to know?</h1>
      <p className="subtitle">
        Use one of the most common prompts below or ask your own question
      </p>
    </div>
  );
}; 