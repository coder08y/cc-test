import { ToastType } from '../../types';
type TsStatusDialogProps = {
    transactionData: ToastType;
    onClose: () => void;
};
export default function TsStatusDialog({ onClose, transactionData, }: TsStatusDialogProps): import("react").JSX.Element;
export {};
