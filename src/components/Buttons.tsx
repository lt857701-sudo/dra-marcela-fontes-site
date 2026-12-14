import type { ReactNode } from 'react';
import { FlowButton, type FlowButtonVariant } from './ui/flow-button';

export type ButtonVariant = FlowButtonVariant;

export interface ActionButtonProps {
  readonly variant?: ButtonVariant;
  readonly children: ReactNode;
  readonly showArrow?: boolean;
  readonly className?: string;
  readonly fullWidthMobile?: boolean;
  readonly to?: string;
  readonly href?: string;
  readonly external?: boolean;
  readonly onClick?: () => void;
}

export function ActionButton({
  variant = 'primary-light',
  children,
  showArrow,
  className = '',
  fullWidthMobile = false,
  to,
  href,
  external = false,
  onClick,
}: Readonly<ActionButtonProps>) {
  return (
    <FlowButton
      variant={variant}
      showArrow={showArrow}
      className={className}
      fullWidthMobile={fullWidthMobile}
      to={to}
      href={href}
      external={external}
      onClick={onClick}
    >
      {children}
    </FlowButton>
  );
}
