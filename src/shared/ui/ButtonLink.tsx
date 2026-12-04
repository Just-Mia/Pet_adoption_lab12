import { Link } from 'react-router';
import type { LinkProps } from 'react-router';
import './Button.scss';

interface ButtonLinkProps extends LinkProps {
  variant?: 'primary' | 'secondary';
}

function ButtonLink({ variant = 'primary', className, ...rest }: ButtonLinkProps) {
  const classes = ['button', `button--${variant}`, className].filter(Boolean).join(' ');

  return <Link className={classes} {...rest} />;
}

export default ButtonLink;
