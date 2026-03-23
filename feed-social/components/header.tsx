import { View, Text } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme'
import { createHomeStyles } from '@/assets/styles/home.styles';
import { api } from '@/convex/_generated/api';
import { useQuery } from 'convex/react';
import { Ionicons } from '@expo/vector-icons';


const header = () => {
  return (
    <View style={homeStyles.header}>
      <View style={homeStyles.titleContainer}>
        {/* ICONE */}
        <View>
          <Ionicons name='calendar' size={30} color={"#fff"}/>
        </View>
      </View>

        {/* TEXTO */}
        <View style={homeStyles.titleTextContainer}>
          <Text style={homeStyles.title}> Tarefas de hoje </Text>
        </View>
    </View>

  )
}

export default header