import { SwapRouterData } from '../../types';
type SecondaryDialogProps = {
    data: SwapRouterData;
    toBack: () => void;
    onSubmitClick: (data: SwapRouterData) => void;
};
export default function SecondaryDialog({ toBack, onSubmitClick, data, }: SecondaryDialogProps): import("react").JSX.Element;
export {};
