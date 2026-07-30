import { useEffect, useState } from 'react';

export const WelcomeSection = () => {
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const savedName = localStorage.getItem('userName');
    if (savedName) setUserName(savedName);
  }, []);

  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Welcome to GiftingLab, {userName}!
      </h1>
      <p className="text-gray-500 text-lg">
        You're now in the GiftingLab Console. This is where you build and manage your gifting marketplace.
      </p>
    </div>
  );
};
