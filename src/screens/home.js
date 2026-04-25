import { Image, View } from "react-native";

export default function Home() {
    return(
        <View style={styles.container}>
            <Image
            source={require("../assets/")}
            style={styles.image}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: "center", justifyContent:"center"},
    image: { width: 200, height: 200, borderRadius: 100},
    title: {fontSize: 24, fontWeight: "bold"}
});