// UserApp/App.js

import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Alert } from 'react-native';
import axios from 'axios';

// ** IMPORTANT: Use your computer's IP address instead of 'localhost' or '127.0.0.1' **
// When running React Native on an actual device or emulator, localhost refers to the device itself.
// Find your machine's local IP address (e.g., 192.168.1.5)
const API_BASE_URL = 'http://192.168.1.5:8000/api/users/';

const UserListPage = () => {
  const [users, setUsers] = useState([]);

  // --- Submission Requirement: Userlistpage showing all the records. ---
  const fetchUsers = async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
      Alert.alert("Error", "Could not fetch users from the server.");
    }
  };

  // --- Submission Requirement: Userlistpage Form (showing the Edit and Delete Button) ---
  // --- Submission Requirement: Userlistpage showing the records after deleting records ---
  const handleDelete = (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this user?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          onPress: async () => {
            try {
              await axios.delete(`${API_BASE_URL}${id}/`);
              Alert.alert("Success", "User deleted successfully!");
              // Refresh the list to show records after deleting
              fetchUsers();
            } catch (error) {
              console.error("Error deleting user:", error);
              Alert.alert("Error", "Could not delete user.");
            }
          },
        },
      ]
    );
  };

  // Run once when the component mounts
  useEffect(() => {
    fetchUsers();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.userCard}>
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
      </View>
      <View style={styles.buttonContainer}>
        {/* The 'Edit' functionality would navigate to a separate screen */}
        <TouchableOpacity style={[styles.button, styles.editButton]} onPress={() => Alert.alert("Edit", `Maps to Edit Screen for ${item.name}`)}>
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={() => handleDelete(item.id)}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>User List Page</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>No users found. Add some data via the Django admin!</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f0f0f0',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  userCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF', // iOS Blue
  },
  email: {
    fontSize: 14,
    color: '#666',
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  button: {
    padding: 8,
    borderRadius: 5,
    marginLeft: 10,
  },
  editButton: {
    backgroundColor: '#FFA500', // Orange
  },
  deleteButton: {
    backgroundColor: '#FF3B30', // iOS Red
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
  }
});

export default UserListPage;