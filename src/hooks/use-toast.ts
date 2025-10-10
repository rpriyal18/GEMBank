import React from 'react';

export function useToast() {
  return { toast: (options: any) => console.log(options) };
}
