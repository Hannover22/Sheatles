import { StyleSheet, Text, TouchableWithoutFeedback, Keyboard } from 'react-native'

import { useBooks } from "../../hooks/useBooks"
import {useRouter} from "expo-router"
import {useState} from "react"

import Spacer from "../../components/Spacer"
import ThemedText from "../../components/ThemedText"
import ThemedView from "../../components/themedView"
import ThemedTextInput from '../../components/ThemedTextInput'
import ThemedButton from '../../components/ThemedButton'

const Create = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  const {createBook} = useBooks()
  const router = useRouter()

  const handleCreateBook = async () => {
    if (!title.trim() || !author.trim() || !description.trim()) return

    setLoading(true)

    await createBook({ title, author, description })
    setAuthor("")
    setTitle("")
    setDescription("")

    router.replace("/(dashboard)/books")

    setLoading(false)
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedText title={true} style={styles.heading}>
          Add a new book to your library
        </ThemedText>
        <Spacer/>

        <ThemedTextInput
          style={styles.input}
          placeholder="Book title"
          value={title}
          onChangeText={setTitle}
        />
        <Spacer/>

        <ThemedTextInput
          style={styles.input}
          placeholder="Author"
          value={author}
          onChangeText={setAuthor}
        />
        <Spacer/>

        <ThemedTextInput
          style={styles.input}
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          multiline={true}
        />
        <Spacer/>

        <ThemedButton onPress={handleCreateBook} disabled={loading}>
          <Text style={{color: "#f2f2f2"}}>
            {loading ? "Saving..." : "Create book"}
          </Text>
        </ThemedButton>
      </ThemedView>
    </TouchableWithoutFeedback>
  )
}

export default Create

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  heading: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center"
  },
  input: {
    padding: 20,
    borderRadius: 6,
    alignSelf: "stretch",
    marginHorizontal: 40
  },
  multiline: {
    padding: 20,
    borderRadius: 6,
    minHeight: 100,
    alignSelf: "stretch",
    marginHorizontal: 40
  }
})