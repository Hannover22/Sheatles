import {Client, Account, Avatars, Databases} from "react-native-appwrite";

export const client = new Client()
    .setEndpoint("https://cloud.appwrite.io/v1")
    .setProject("69c1f474000da9838fda")
    .setPlatform("dev.gabriel.shelfie")

export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases = new Databases(client)
