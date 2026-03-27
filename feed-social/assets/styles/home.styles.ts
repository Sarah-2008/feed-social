import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eee",
    padding: 10,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  imagePost1: {
    width: '100%',
    height: '100%',
  },

  cardFooter: {
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  imageUserIndex:{
    width: 45,
    height: 45,
    borderRadius: 25
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ccc",
    marginRight: 10,
  },

  username: {
    fontSize: 16,
    fontWeight: "bold",
  },

  input: {
    backgroundColor: "#ccc",
    padding: 12,
    borderRadius: 5,
    marginBottom: 10,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  button: {
    width: 70,
    height: 30,
    backgroundColor: "#bbb",
    borderRadius: 8,
  },

  card: {
    margin: 20,
    backgroundColor: "#fff", 
    borderRadius: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  imagePlaceholder: {
    height: 200,
    backgroundColor: "#bbb",
    borderRadius: 15,
    marginBottom: 10,
  },
  cardFooter: {
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  textContainer: {
    flex: 1,
    marginLeft: 10,
  },

  textLine: {
    height: 10,
    backgroundColor: "#999",
    width: "80%",
    marginBottom: 5,
  },

  smallLine: {
    height: 10,
    backgroundColor: "#eee",
    borderRadius: 5,
    width: '40%',
  },

  likeButton: {
    width: 60,
    height: 25,
    backgroundColor: "#aaa",
    borderRadius: 20,
  },
});