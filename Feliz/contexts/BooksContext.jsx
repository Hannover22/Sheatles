import { createContext, useState } from "react";
import {useUser} from "../hooks/useUser"
import { ID, Permission, Query, Role } from "react-native-appwrite";
import { useEffect } from "react"
import { databases, client } from "../lib/appwrite";

export const BooksContext = createContext();

const DATABASE_ID = "69c870e6000cc18330a3"
const COLLECTION_IDE = "books"
export const BooksProvider = ({ children }) => {
    const [books, setBooks] = useState([])
    const {user} = useUser()

    async function fetchBooks(){
        try{
            const response = await databases.listDocuments(
                DATABASE_ID, 
                COLLECTION_IDE, 
                [Query.equal('userID', user.$id)]
            )
            setBooks(response.documents)
            console.log(response.documents)
        } catch(error){
            console.error(error.message)
        }
    }
    
    async function fetchBookById(id){
        try{
            const response = await databases.getDocument(DATABASE_ID, COLLECTION_IDE, id)
            return response
        } catch(error){
            console.error(error.message)
        }
    }

    async function createBook(bookData){
        try{
            const newBook = await databases.createDocument(DATABASE_ID, COLLECTION_IDE, ID.unique(), {
                ...bookData, userID: user.$id
            },
            [
                Permission.read(Role.user(user.$id)), 
                Permission.update(Role.user(user.$id)), 
                Permission.delete(Role.user(user.$id))
            ]
        )
        setBooks(prevBooks => [...prevBooks, newBook])
        } catch(error){
            console.error(error.message)
        }
    }

    async function deleteBook(id){
        try{
            await databases.deleteDocument(DATABASE_ID, COLLECTION_IDE, id)
        } catch(error){
            console.error(error.message)
        }
    }

    useEffect(() => {
        let unsubscribe
        const channel = 'databases.${DATABASE_ID}.collections.${COLLECTION_IDE}.documents'
        if(user){

            fetchBooks()
            unsubscribe = client.subscribe(channel, (response) => {
                const {payload, events} = response

                if(events[0].includes('create')){
                    setBooks((prevBooks) => [...prevBooks, payload])
                }

                if(events[0].includes('delete')){
                    setBooks((prevBooks) => prevBooks.filter((book) => book.$id !== payload.$id))
                }
            })
        } else{
            setBooks([])
        }

        return () => {
            if(unsubscribe){
                unsubscribe()
            }
        }
    }, [user])

    return(
        <BooksContext.Provider value={{books, fetchBooks, fetchBookById, createBook, deleteBook}}>
            {children}
        </BooksContext.Provider>
    )

}