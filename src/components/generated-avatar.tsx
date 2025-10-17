"use client";

import { createAvatar } from '@dicebear/core';
import { personas } from '@dicebear/collection';
import { useMemo } from 'react';

interface GeneratedAvatarProps {
  seed: string;
  size?: number;
  className?: string;
}

export const GeneratedAvatar = ({ seed, size = 40, className = "" }: GeneratedAvatarProps) => {
  const avatar = useMemo(() => {
    try {
      return createAvatar(personas, {
        seed,
        size,
      });
    } catch (error) {
      console.error('Error creating avatar:', error);
      return null;
    }
  }, [seed, size]);

  if (!avatar) {
    // Fallback to a simple colored circle with initials
    const firstLetter = seed.charAt(0).toUpperCase();
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 
      'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500'
    ];
    const colorIndex = seed.charCodeAt(0) % colors.length;
    const bgColor = colors[colorIndex];

    return (
      <div
        className={`${bgColor} text-white rounded-full flex items-center justify-center font-semibold ${className}`}
        style={{ width: size, height: size }}
      >
        {firstLetter}
      </div>
    );
  }

  const dataUri = avatar.toDataUri();

  return (
    <img
      src={dataUri}
      alt={`Avatar for ${seed}`}
      width={size}
      height={size}
      className={`rounded-full ${className}`}
    />
  );
};