import Link from 'next/link';
import classNames from 'classnames';
import type { ComponentProps } from 'react';

interface DisableableLinkProps extends ComponentProps<typeof Link> {
  disabled: boolean;
}
export default function DisableableLink({
  className,
  disabled,
  children,
  ...props
}: DisableableLinkProps) {
  return disabled ? (
    <div className={classNames(className, 'text-gray-500')}>{children}</div>
  ) : (
    <Link className={classNames(className)} {...props}>
      {children}
    </Link>
  );
}
