import { default as React } from 'react';
interface TooltipProps {
    content: React.ReactNode;
    children: React.ReactNode;
    position?: "top" | "bottom" | "left" | "right";
    delay?: number;
    backgroundColor?: string;
    marginTop?: string;
    borderRadius?: string;
    /** 触发器占满父级宽度（用于内部 flex 左右分布等）；默认 inline-block 会随内容收缩 */
    fullWidthTrigger?: boolean;
}
export default function Tooltip({ content, children, position, marginTop, borderRadius, delay, backgroundColor, fullWidthTrigger, }: TooltipProps): React.JSX.Element;
export {};
