import { Button } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { View } from "react-native";
import { useRouter } from "expo-router";

export function Back() {
    const color = useThemeColor({}, "foreground");
    const router = useRouter();

    return (
        <Button
            variant={"ghost"}
            onPress={router.back}
            className={
                " p-0 m-0 w-12 h-12 hover:bg-none active:bg-none pressed:bg-none"
            }
        >
            <IconSymbol name={"chevron.left"} color={color} size={24} />
        </Button>
    );
}
