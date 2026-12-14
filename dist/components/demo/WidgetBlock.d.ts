import { WidgetBtnSize, WidgetDirection } from '../../types';
export default function WidgetBlock({ currentDirection, changeDirection, changeBtnSize, currentBtnSize, }: {
    currentDirection: WidgetDirection;
    changeDirection: (value: WidgetDirection) => void;
    currentBtnSize: WidgetBtnSize;
    changeBtnSize: (value: WidgetBtnSize) => void;
}): import("react").JSX.Element;
