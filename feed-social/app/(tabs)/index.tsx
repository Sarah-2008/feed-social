import React from 'react'
import { View, Text, TextInput, Image, ScrollView } from "react-native";
import { styles } from "@/assets/styles/home.styles";

export default function Feed() {
  return (
    <ScrollView style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
            <Image source={{ uri: "https://i.pinimg.com/736x/0c/7e/3c/0c7e3c47cf896c3975be1fbe73455cf1.jpg" }} style={styles.imageUserIndex}></Image>
        </View>
        <Text style={styles.username}>User</Text>
         
      </View>

      {/* Input */}
      <TextInput
        placeholder="No que está pensando?"
        style={styles.input}
        placeholderTextColor="#999"
      />

      {/* Botões */}
      <View style={styles.actions}>
        <View style={styles.button} />
        <View style={styles.button} />
        <View style={styles.button} />
        <View style={styles.button} />
      </View>

      {/* Card do post */}
      <View style={styles.card}>
        <View style={styles.imagePlaceholder}>
          <Image source={{uri : "https://i.pinimg.com/1200x/0f/02/37/0f02375fc57793e81b60c136c907fd35.jpg"}} style={styles.imagePost1} resizeMode='cover'></Image>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.avatar} />

          <View style={styles.textContainer}>
            <View style={styles.textLine} />
            <View style={styles.smallLine} />
          </View>

          <View style={styles.likeButton} />
        </View>
      </View>

      {/* Outro card */}
      <View style={[styles.card, { height: 200 }]} />
      
    </ScrollView>
  );
}