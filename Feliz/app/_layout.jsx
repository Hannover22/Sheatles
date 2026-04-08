import { Stack } from 'expo-router'
import { StyleSheet, useColorScheme, StatusBar } from 'react-native'
import { Colors } from '../constants/colors'
import {UserProvider } from '../contexts/UserContext'
import {BooksProvider} from "../contexts/BooksContext"

const RootLayout = () =>{
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light

    return (
        <UserProvider>
            <BooksProvider>
                <StatusBar value="auto"/>
                <Stack screenOptions={{
                    headerStyle: {backgroundColor: theme.navBackground},
                    headerTintColor:  theme.title
                }}>
                    <Stack.Screen name="index" options={{ title: 'Home'}}/>
                    <Stack.Screen name="(auth)" options={{headerShown: false}}/>
                    <Stack.Screen name="(dashboard)" options={{headerShown: false}}/>
                    <Stack.Screen name="profile" options={{title: 'Profile'}}/>
                </Stack>
            </BooksProvider>
        </UserProvider>
    )
}

export default RootLayout

const styles = StyleSheet.create({})
