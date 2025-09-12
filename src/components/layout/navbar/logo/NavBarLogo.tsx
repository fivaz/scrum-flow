import LogoType from '@/components/logo-mark/LogoType';
import LogoMark from '@/components/logo/LogoMark';

interface LogoProps {}

export default function NavBarLogo({}: LogoProps) {
  return (
    <div className="flex shrink-0 items-center">
      <LogoMark className="block lg:hidden h-8 w-auto" />
      <LogoType className="hidden lg:flex h-8 w-auto text-white" />
    </div>
  );
}
