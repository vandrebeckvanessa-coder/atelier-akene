import React from 'react';

export interface Step {
  number: number;
  title: string;
  description: string;
}

export interface OfferCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Target {
  category: string;
  items: string[];
}