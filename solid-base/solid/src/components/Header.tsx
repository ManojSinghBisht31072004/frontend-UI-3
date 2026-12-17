import React from 'react';
import { TopBar } from './TopBar';
import { Navigation } from './Navigation';

export const Header: React.FC = () => {
  return (
    <>
      <TopBar />
      <Navigation />
    </>
  );
};
