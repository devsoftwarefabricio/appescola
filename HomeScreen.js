import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Feather as Icon } from '@expo/vector-icons'; // <-- MUDANÇA IMPORTANTE AQUI
import { globalStyles, COLORS } from '../styles/globalStyles';

const logo = require('../assets/logo-placeholder.png');

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={logo} style={styles.logo} />
        <Text style={styles.headerTitle}>GabaritoApp</Text>
        <Text style={styles.headerSubtitle}>Correção Rápida e Eficiente</Text>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity
          style={globalStyles.primaryButton}
          onPress={() => navigation.navigate('Students')}>
          <Icon name="users" size={24} color={COLORS.white} />
          <Text style={globalStyles.primaryButtonText}>Alunos e Turmas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.primaryButton, { marginTop: 20, backgroundColor: COLORS.secondary }]}
          onPress={() => navigation.navigate('Scanner')}>
          <Icon name="camera" size={24} color={COLORS.white} />
          <Text style={globalStyles.primaryButtonText}>Escanear Gabarito</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.primaryButton, { marginTop: 20 }]}
          onPress={() => navigation.navigate('Reports')}>
          <Icon name="bar-chart-2" size={24} color={COLORS.white} />
          <Text style={globalStyles.primaryButtonText}>Relatórios</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.primaryButton, { marginTop: 20, backgroundColor: COLORS.gray }]}
        >
          <Icon name="upload" size={24} color={COLORS.white} />
          <Text style={globalStyles.primaryButtonText}>Importar Planilha</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 30,
    paddingTop: 50,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 15,
    backgroundColor: COLORS.white,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  headerSubtitle: {
    fontSize: 16,
    color: COLORS.white,
    opacity: 0.9,
  },
  menu: {
    padding: 30,
  },
});

export default HomeScreen;