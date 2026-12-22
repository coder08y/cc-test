interface ButtonProps {
    text: string;
    className?: string;
    btnIsDisabled?: boolean;
    onClick?: () => void;
}
export default function ButtonCom(props: ButtonProps): import("react").JSX.Element;
export {};
