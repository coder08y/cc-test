export default function TokenImage({ token, src, alt, className, style, showWarn, haveBorder, showWarnSize, ...props }: {
    src?: string;
    alt?: string;
    className?: string;
    showWarn?: boolean;
    haveBorder?: boolean;
    token?: any;
    showWarnSize?: string;
    style?: React.CSSProperties;
}): import("react").JSX.Element;
