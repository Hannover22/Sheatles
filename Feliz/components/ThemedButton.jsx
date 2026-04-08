import { StyleSheet, Pressable } from "react-native";
import { Colors } from "../constants/colors";

function ThemedButton ({style, ...props}) {
    return (
        <Pressable 
            style = {({pressed}) => [styles.btn, pressed & styles.pressed, styles]}
            {...props}
        />
    )
}
const styles = StyleSheet.create({
    btn: {
        backgroundColor: Colors.primary,
        padding: 18,
        borderRadius: 6,
        marginVertical: 10
    },
    pressed: {
        opacity: 0.8
    }
})

export default ThemedButton