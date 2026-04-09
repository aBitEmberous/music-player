import { Button } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useRef, useState } from "react";

import BottomSheet, {
    BottomSheetScrollView,
    BottomSheetModal,
} from "@gorhom/bottom-sheet";
import { ThemedText } from "@/components/themed-text";

export function Queue() {
    const themeColor = useThemeColor({}, "foreground");
    const [showQueue, setShowQueue] = useState(false);
    const ref = useRef<BottomSheetModal>(null);

    return (
        <>
            <Button
                className={"grow h-auto"}
                variant={"secondary"}
                onPress={() => ref.current?.present()}
            >
                <IconSymbol size={24} color={themeColor} name={"list.dash"} />
            </Button>
        </>
    );
}
