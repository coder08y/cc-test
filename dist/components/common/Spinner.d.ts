import { default as React } from 'react';
interface SpinnerProps {
    wrapStyle?: React.CSSProperties;
    size?: string | number;
    variant?: "primary" | "ghost";
}
export default function Spinner({ size, variant, wrapStyle, }: SpinnerProps): React.JSX.Element;
export {};
