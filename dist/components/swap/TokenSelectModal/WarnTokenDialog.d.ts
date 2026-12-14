import { Token } from '../../../types';
export default function WarnTokenDialog({ onClose, tokenList, onSureClick, }: {
    tokenList: Token[];
    onClose: () => void;
    onSureClick: () => void;
}): import("react").JSX.Element;
