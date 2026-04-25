import { Image, StyleSheet, Text, View } from "react-native";

export default function ProjectCard({ title, desc, img, link }) {
    return (
        <View style={styles.card}>
            <Image source={img} style={styles.image} />
            <Text style={styles.title}>{title}</Text>
            <Text>{desc}</Text>
            <Text>{link}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: { margin: 10, padding: 10, backgroundColor: "#eee"},
    image: { width: "100%", height: 150 },
    title: { fontWeight: "bold", fontSize: 18}
});