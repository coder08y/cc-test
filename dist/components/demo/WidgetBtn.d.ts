import { WidgetBtnSize, WidgetDirection } from '../../types';
export default function WidgetBtn({ size, direction, isOpen, onToggle, }: {
    size: WidgetBtnSize;
    direction: WidgetDirection;
    isOpen: boolean;
    onToggle: () => void;
}): import("react").JSX.Element;
