import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { globalStyles, COLORS } from '../styles/globalStyles';

const QRCodeScreen = ({ route }) => {
  const { student } = route.params;

  const qrCodeValue = JSON.stringify({
    id: student.id,
    name: student.name,
    class: student.class,
  });

  return (
    <View style={globalStyles.container}>
      <View style={styles.qrContainer}>
        <Text style={styles.title}>Apresente este QR Code</Text>
        <QRCode value={qrCodeValue} size={250} />
        <Text style={styles.studentName}>{student.name}</Text>
        <Text style={styles.studentDetails}>{student.class} - {student.subject}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  qrContainer: {
    ...globalStyles.card,
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 18,
    color: COLORS.gray,
    marginBottom: 20,
  },
  studentName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginTop: 20,
  },
  studentDetails: {
    fontSize: 16,
    color: COLORS.gray,
    marginTop: 5,
  },
});

export default QRCodeScreen;
