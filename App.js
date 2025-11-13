import React, { useState } from 'react';
import { View, Text, Image, TextInput, Button, ScrollView, StyleSheet, Alert } from 'react-native';

export default function ProfilStatique() {
  const [nom, setNom] = useState("Samia Nady"); 
  const [message, setMessage] = useState("Bonjour 👋 Ravi de vous rencontrer !"); 

  const handlePress = () => {
    Alert.alert('Bonjour !', 'Vous avez appuyé sur le bouton 😄');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: 'https://i.pravatar.cc/150?img=10' }} 
        style={styles.avatar}
      />

      <Text style={styles.title}>Profil utilisateur</Text>

      <Text style={styles.label}>Nom :</Text>
      <TextInput
        style={styles.input}
        value={nom}
        onChangeText={setNom}
        editable={true} 
      />

      <Text style={styles.label}>Message :</Text>
     
      <TextInput
        style={styles.input}
        value={message}
        onChangeText={setMessage}
        editable={true} 
      />

     
      <Button
        title="Afficher une alerte"
        onPress={handlePress}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    flexGrow: 1,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#007bff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
});
