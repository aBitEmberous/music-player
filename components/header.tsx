import { ReactNode } from "react";
import { View } from "react-native";
import { Back } from "@/components/back";

export function Header(props: { children?: ReactNode }) {
    return (
        <View className={"flex flex-row items-center mb-4 "}>
            <Back />
            {props.children}
        </View>
    );
}
