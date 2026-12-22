export default function PlatformTabs({ tabList, currentTab, changeTab, }: {
    tabList: string[];
    currentTab: string;
    changeTab: (value: string) => void;
}): import("react").JSX.Element;
