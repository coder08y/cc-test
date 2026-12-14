import { DisplayMode } from '../../types';
export default function DisplayModeTab({ tabList, currentTab, onChange, }: {
    tabList: DisplayMode[];
    currentTab: DisplayMode;
    onChange: (value: DisplayMode) => void;
}): import("react").JSX.Element;
