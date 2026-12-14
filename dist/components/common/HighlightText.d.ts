type HighlightTextProps = {
    text: string;
    text_color?: string;
    text_size?: string;
    text_highlight_color?: string;
    keywords: string[];
    onKeywordClick: (key: string) => void;
};
export default function HighlightText(props: HighlightTextProps): import("react").JSX.Element;
export {};
