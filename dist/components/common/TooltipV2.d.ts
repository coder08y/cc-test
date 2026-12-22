import { default as React } from 'react';
interface TooltipProps {
    content: React.ReactNode;
    children: React.ReactNode;
    position?: "top" | "bottom" | "left" | "right";
    autoSwitchTooltip?: boolean;
    borderRadius?: string;
    /** 与 Tooltip 一致：触发器占满父级宽度 */
    fullWidthTrigger?: boolean;
}
export default function TooltipV2({ content, children, position, autoSwitchTooltip, borderRadius, fullWidthTrigger, }: TooltipProps): React.JSX.Element;
export {};
