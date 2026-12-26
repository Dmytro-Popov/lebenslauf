import {
  ArrowUpRight,
  Atom,
  Briefcase,
  CaretDown,
  Check,
  Code,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  Moon,
  Printer,
  Stack,
  Sun,
  User,
  X,
  type IconWeight,
} from "@phosphor-icons/react";

interface IconProps {
  className?: string;
  weight?: IconWeight;
}

export function ExternalArrowIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <ArrowUpRight aria-hidden="true" weight={weight} className={className} />;
}

export function MailIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <EnvelopeSimple aria-hidden="true" weight={weight} className={className} />;
}

export function CopyIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <Copy aria-hidden="true" weight={weight} className={className} />;
}

export function CheckIcon({ className = "h-4 w-4", weight = "bold" }: IconProps) {
  return <Check aria-hidden="true" weight={weight} className={className} />;
}

export function PrinterIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <Printer aria-hidden="true" weight={weight} className={className} />;
}

export function CodeIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <Code aria-hidden="true" weight={weight} className={className} />;
}

export function ChevronDownIcon({ className = "h-4 w-4", weight = "bold" }: IconProps) {
  return <CaretDown aria-hidden="true" weight={weight} className={className} />;
}

export function GithubIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <GithubLogo aria-hidden="true" weight={weight} className={className} />;
}

export function BriefcaseIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <Briefcase aria-hidden="true" weight={weight} className={className} />;
}

export function OrbitIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <Atom aria-hidden="true" weight={weight} className={className} />;
}

export function UserIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <User aria-hidden="true" weight={weight} className={className} />;
}

export function ProjectsIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <Stack aria-hidden="true" weight={weight} className={className} />;
}

export function SunIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <Sun aria-hidden="true" weight={weight} className={className} />;
}

export function MoonIcon({ className = "h-4 w-4", weight = "regular" }: IconProps) {
  return <Moon aria-hidden="true" weight={weight} className={className} />;
}

export function CloseIcon({ className = "h-4 w-4", weight = "bold" }: IconProps) {
  return <X aria-hidden="true" weight={weight} className={className} />;
}
