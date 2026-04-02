import { ReactNode } from "react";
import { View } from "react-native";
import { Back } from "@/components/back";

interface HeaderProps {
    children?: ReactNode;
    showBack?: boolean;
    absolute?: boolean;
}

export function Header({
    children,
    showBack = true,
    absolute = false,
}: HeaderProps) {
    return (
        <View
            className={`pr-4 flex flex-row items-center  
            ${!showBack ? "pl-4 pt-2" : ""} ${absolute ? " absolute top-0 left-0 right-0 z-50" : " mb-4"}`}
            style={{ overflow: "hidden" }}
        >
            {showBack && <Back />}
            <View className={"flex-1"}>{children}</View>
        </View>
    );
}
