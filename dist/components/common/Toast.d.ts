import { ToastType } from '../../types';
type ToastProps = {
    toastData: ToastType;
    onClose: (id: number) => void;
};
export declare function Toast({ toastData, onClose }: ToastProps): import("react").JSX.Element;
export {};
