import { default as React } from 'react';
interface NoDataProps {
    img?: string;
    text?: string | React.ReactNode;
    width?: string;
    height?: string;
    padding?: string;
    subItem?: React.ReactNode;
}
export default function NoData(props: NoDataProps): React.JSX.Element;
export {};
