import { StyleSheet, TouchableWithoutFeedback, Text, Keyboard} from "react-native";
import { Link } from "expo-router";
import { Colors } from "../../constants/colors";
import { useState } from "react";
import { useUser } from "../../hooks/useUser";

import ThemedView from "../../components/themedView"
import ThemedText from "../../components/ThemedText"
import ThemedButton from "../../components/ThemedButton";
import Spacer from "../../components/Spacer"
import ThemedTextInput from "../../components/ThemedTextInput"

const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(null)

    const { user, login } = useUser()

    const handleSubmit = async () => {
        setError(null)
        try{
            await login(email, password)
            console.log("current user is: ", user)
        } catch (error) { 
            setError(error.message)
        }       
    }
    return(
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ThemedView style={styles.container}>
                <ThemedText title={true} style={[{textAlign: 'center'}, styles.title]}> 
                    Login to your account 
                </ThemedText>

                <ThemedTextInput 
                    style = {{width: '80%', marginBottom: 20}} 
                    placeholder="Email"
                    keyboardType="email-address"
                    onChangeText = {setEmail}
                    value={email}
                />
                <ThemedTextInput style = {{width: '80%', marginBottom: 20}} 
                    placeholder="Password" 
                    onChangeText = {setPassword}
                    value={password}
                    secureTextEntry
                />

                <ThemedButton onPress={handleSubmit}>
                    <Text style={{color: "#f2f2f2"}}>Login</Text>
                </ThemedButton>

                {error && <Text style={styles.error}>{error}</Text>}
                
                <Spacer height={100}/>
                <Link href="/register" replace>
                    <ThemedText style={{textAlign: 'center' }}>Register instead</ThemedText>
                </Link>
            </ThemedView>
        </TouchableWithoutFeedback>
    )
}

export default Login

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        textAlign: 'center',
        fontSize: 18,
        marginBottom: 30
    },
    btn: {
        backgroundColor: Colors.primary,
        padding: 15,
        borderRadius: 5 
    },
    pressed: {
        opacity: 0.8
    },
    link: {
        marginVertical: 10,
        borderBottomWidth: 1
    },
    error: {
        color: Colors.warning,
        padding: 10,
        borderWidth: 1,
        backgroundColor: "#f5c1c8",
        borderColor: Colors.warning,
        borderRadius: 6,
        marginHorizontal: 10
    }
})