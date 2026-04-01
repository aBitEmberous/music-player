import {View} from "react-native";
import {Link} from "expo-router";
import {ThemedText} from "@/components/themed-text";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import {IconSymbol} from "@/components/ui/icon-symbol";
import {ThemedView} from "@/components/themed-view";
import {Fonts} from "@/constants/theme";
import {Image} from "expo-image";

export default function Feed() {

    return  <ParallaxScrollView
        headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
        headerImage={
            <Image
                source={require('@/assets/images/partial-react-logo.png')}
            />
        }>
        <ThemedView>
            <Link href={"/test"}>
                <Link.Trigger>
                    <ThemedText>Playlist</ThemedText>
                </Link.Trigger>
            </Link>
        </ThemedView>
    </ParallaxScrollView>
}