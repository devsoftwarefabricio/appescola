import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Feather as Icon } from '@expo/vector-icons'; // <-- MUDANÇA IMPORTANTE AQUI
import { globalStyles, COLORS } from '../styles/globalStyles';

const ReportsScreen = () => {
  const reportData = {
    className: 'Turma 8º A',
    subject: 'Matemática',
    highestGrade: 9.5,
    lowestGrade: 3.0,
    averageGrade: 7.2,
    approved: 25,
    reproved: 5,
    totalStudents: 30,
  };

  const approvedPercentage = (reportData.approved / reportData.totalStudents) * 100;
  const reprovedPercentage = (reportData.reproved / reportData.totalStudents) * 100;

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Desempenho da Turma</Text>

      <View style={globalStyles.card}>
        <Text style={styles.reportTitle}>{reportData.className} - {reportData.subject}</Text>
        
        <View style={styles.statRow}>
          <View style={styles.statBox}>
            <Icon name="trending-up" size={24} color={COLORS.success} />
            <Text style={styles.statValue}>{reportData.highestGrade}</Text>
            <Text style={styles.statLabel}>Maior Nota</Text>
          </View>
          <View style={styles.statBox}>
            <Icon name="trending-down" size={24} color={COLORS.danger} />
            <Text style={styles.statValue}>{reportData.lowestGrade}</Text>
            <Text style={styles.statLabel}>Menor Nota</Text>
          </View>
          <View style={styles.statBox}>
            <Icon name="bar-chart-2" size={24} color={COLORS.primary} />
            <Text style={styles.statValue}>{reportData.averageGrade}</Text>
            <Text style={styles.statLabel}>Média Geral</Text>
          </View>
        </View>
        
        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Aprovados vs. Reprovados</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFillSuccess, { width: `${approvedPercentage}%` }]} />
            <View style={[styles.progressFillDanger, { width: `${reprovedPercentage}%` }]} />
          </View>
          <View style={styles.legend}>
            <Text><View style={[styles.dot, {backgroundColor: COLORS.success}]} /> {reportData.approved} Aprovados</Text>
            <Text><View style={[styles.dot, {backgroundColor: COLORS.danger}]} /> {reportData.reproved} Reprovados</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={[globalStyles.primaryButton, { marginTop: 20 }]}>
        <Icon name="download" size={20} color={COLORS.white} />
        <Text style={globalStyles.primaryButtonText}>Exportar Relatório (PDF)</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[globalStyles.primaryButton, { marginTop: 15, backgroundColor: COLORS.gray }]}>
        <Icon name="file-text" size={20} color={COLORS.white} />
        <Text style={globalStyles.primaryButtonText}>Exportar Dados (XLSX)</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    textAlign: 'center',
    marginBottom: 20,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: 5,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.gray,
  },
  progressContainer: {
    marginTop: 10,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 10,
  },
  progressBar: {
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.lightGray,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  progressFillSuccess: {
    backgroundColor: COLORS.success,
    height: '100%',
  },
  progressFillDanger: {
    backgroundColor: COLORS.danger,
    height: '100%',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  }
});

export default ReportsScreen;
