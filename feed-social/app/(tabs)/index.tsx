import React from 'react'
import { View, Text, TextInput, Image, ScrollView, TouchableOpacity } from "react-native";
import { styles } from "@/assets/styles/home.styles";
import { Ionicons } from '@expo/vector-icons';

export default function Feed() {
  return (
    <ScrollView style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
            <Image source={{ uri: "https://i.pinimg.com/736x/0c/7e/3c/0c7e3c47cf896c3975be1fbe73455cf1.jpg" }} style={styles.imageUserIndex}resizeMode="cover"></Image>
        </View>
        <Text style={styles.username}>User</Text>
         
      </View>

      {/* Input */}
      <TextInput
        placeholder="No que está pensando?"
        style={styles.input}
        placeholderTextColor="#000000"
      />

      {/* Card do post */}
      <View style={styles.card}>
        {/* foto do card */}
        <View style={styles.imagePlaceholder}>
          <Image source={{uri : "https://i.pinimg.com/1200x/0f/02/37/0f02375fc57793e81b60c136c907fd35.jpg"}} style={styles.imagePost1}></Image>
        </View>
        {/* parte do texto */}
        <View style={styles.cardFooter}>
          <View style={styles.avatar}>
            <Image source={{uri : "https://i.pinimg.com/1200x/ca/75/2e/ca752e7eec9e8143fbabe329f712ab58.jpg"}} style={styles.imageUserIndex}></Image>
          </View>

          <View style={styles.textContainer}>
            @dev_junior
            <View style={styles.textLine}>
              Hoje o dia está perfeito para tirar uma soneca e comer pudim! 🍮✨
            </View>
            <View style={styles.smallLine} />
          </View>

          <TouchableOpacity 
          style={styles.likeButton} 
          onPress={() => console.log("Curtiu!")}
          >
          <Text style={{ fontSize: 22, marginTop: -1 }}>❤️</Text>
            </TouchableOpacity>
          </View>
        </View>

      {/* Outro card */}
      <View style={styles.card}>
        {/* foto do card */}
        <View style={styles.imagePlaceholder}>
          <Image source={{uri : "https://i.pinimg.com/1200x/0f/02/37/0f02375fc57793e81b60c136c907fd35.jpg"}} style={styles.imagePost1}></Image>
        </View>
        {/* parte do texto */}
        <View style={styles.cardFooter}>
          <View style={styles.avatar}>
            <Image source={{uri : "https://i.pinimg.com/736x/0c/7e/3c/0c7e3c47cf896c3975be1fbe73455cf1.jpg"}} style={styles.imageUserIndex}></Image>
          </View>

          <View style={styles.textContainer}>
            @dev_junior
            <View style={styles.textLine}>
              Hoje o dia está perfeito para tirar uma soneca e comer pudim! 🍮✨
            </View>
            <View style={styles.smallLine} />
          </View>

          <TouchableOpacity 
          style={styles.likeButton} 
          onPress={() => console.log("Curtiu!")}
          >
          <Text style={{ fontSize: 22, marginTop: -1 }}>❤️</Text>
            </TouchableOpacity>
          </View>
        </View>
      
    </ScrollView>
  );
}