import { InputAttributes, NumericFormatProps } from 'react-number-format';
interface NumericFormatInputParams extends Omit<NumericFormatProps<InputAttributes>, "onChange"> {
    value: string;
    decimals?: number;
    placeholder?: string;
    maxValue?: number;
    minValue?: number;
    inputAllowed?: boolean;
    prefix?: string;
    style?: Record<string, string | number>;
    className?: string;
    onChange: (value: string) => void;
}
export default function NumericFormatInput(props: NumericFormatInputParams): import("react").JSX.Element;
export {};
