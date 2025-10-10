import React from 'react';

const Switch = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ ...props }, ref) => {
    return <button ref={ref} {...props} />;
  }
);
Switch.displayName = 'Switch';

export { Switch };
