import { StyleSheet, FlatList, Pressable } from 'react-native'
import { useBooks } from '../../hooks/useBooks'
import { Colors } from "../../constants/colors"

import Spacer from "../../components/Spacer"
import ThemedText from "../../components/ThemedText"
import ThemedView from "../../components/themedView"
import ThemedCard from "../../components/ThemedCard"  
import { useRouter } from 'expo-router'

const Books = () => {
  const { books } = useBooks()
  const router = useRouter()
  return (
    <ThemedView style={styles.container} safe={true}>

      <Spacer />
      <ThemedText title={true} style={styles.heading}>
        Your Reading List
      </ThemedText>

      <Spacer/>
      <FlatList 
        data={books}
        keyExtractor={(item) => item.$id}
        contentContainerStyle={styles.list}
        renderItem={({item}) => (
          <Pressable onPress={() => router.push(`/books/${item.$id}`)}>
            <ThemedCard style={styles.card}>
              <ThemedText style={styles.title}>{item.title}</ThemedText>
              <ThemedText>Written by: {item.author}</ThemedText>
            </ThemedCard>
          </Pressable>
        )}
      />

    </ThemedView>
  )
}

export default Books

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "stretch",
  },
  heading: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
  list: {
    marginTop: 20
  },
  card: {
    width: "100%",
    marginHorizontal: 0,
    marginVertical: 2 ,
    padding: 20,
    paddingLeft: 10,
    borderLeftColor: Colors.primary,
    borderLeftWidth: 10,
    borderRadius: 0
  }, 
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10
  }
})