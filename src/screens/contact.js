import { useState } from "react";
import { Alert, Button, TextInput, View } from "react-native";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = () => {
        if (!form.name || !form.email || !form.message) {
            Alert.alert("Error", "All fields required");
            return;
        }
        Alert.alert("Success", "Message sent!");
    };
    return(
        <View>
            <TextInput
            placeholder="Name"
            onChangeText={(text) => setForm({...form, name: text})}
            />
            <TextInput
        placeholder="Email"
        onChangeText={(text) => setForm({ ...form, email: text })}
      />
      <TextInput
        placeholder="Message"
        multiline
        onChangeText={(text) => setForm({ ...form, message: text })}
      />
      <Button title="Send" onPress={handleSubmit} />
        </View>
    );
}