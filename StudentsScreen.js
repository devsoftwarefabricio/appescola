import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather as Icon } from '@expo/vector-icons'; // <-- MUDANÇA IMPORTANTE AQUI
import { globalStyles, COLORS } from '../styles/globalStyles';
import { studentsData } from '../data/mockData';

const StudentsScreen = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <View style={globalStyles.card}>
      <View style={styles.studentInfo}>
        <View style={styles.avatar}>
          <Icon name="user" size={24} color={COLORS.primary} />
        </View>
        <View style={styles.infoText}>
          <Text style={styles.studentName}>{item.name}</Text>
          <Text style={styles.studentDetails}>{item.class} - {item.shift}</Text>
          <Text style={styles.studentDetails}>{item.school}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.qrButton}
        onPress={() => navigation.navigate('QRCode', { student: item })}>
        <Icon name="grid" size={22} color={COLORS.white} />
        <Text style={styles.qrButtonText}>Ver QR Code</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={studentsData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  studentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  infoText: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  studentDetails: {
    fontSize: 14,
    color: COLORS.gray,
  },
  qrButton: {
    backgroundColor: COLORS.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  qrButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default StudentsScreen;