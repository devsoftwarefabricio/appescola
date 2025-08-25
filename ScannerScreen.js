import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Feather as Icon } from '@expo/vector-icons'; // <-- MUDANÇA IMPORTANTE AQUI
import { globalStyles, COLORS } from '../styles/globalStyles';
import { studentsData, officialAnswers } from '../data/mockData';

const MOCKED_STUDENT_ANSWERS = ['A', 'D', 'B', 'D', 'C', 'B', 'C', 'A', 'A', 'B'];

const ScannerScreen = ({ navigation }) => {
  const [step, setStep] = useState('scan_qr');
  const [student, setStudent] = useState(null);
  const [result, setResult] = useState(null);

  const handleScanQR = () => {
    setStudent(studentsData[0]);
    setStep('confirm_student');
  };

  const handleCorrection = () => {
    const official = officialAnswers[student.subject];
    let correctCount = 0;
    const correctionDetails = official.map((correctAnswer, index) => {
      const studentAnswer = MOCKED_STUDENT_ANSWERS[index];
      const isCorrect = correctAnswer === studentAnswer;
      if (isCorrect) correctCount++;
      return {
        question: index + 1,
        studentAnswer,
        correctAnswer,
        isCorrect,
      };
    });

    const grade = (correctCount / official.length) * 10;
    const passed = grade >= 6;

    setResult({
      grade: grade.toFixed(1),
      passed,
      details: correctionDetails,
    });
    setStep('show_results');
  };

  const resetScanner = () => {
    setStep('scan_qr');
    setStudent(null);
    setResult(null);
  };

  const renderStep = () => {
    switch (step) {
      case 'scan_qr':
        return (
          <View style={styles.stepContainer}>
            <Icon name="grid" size={80} color={COLORS.primary} />
            <Text style={styles.stepTitle}>Passo 1: Escanear QR Code</Text>
            <Text style={styles.stepDescription}>
              Aponte a câmera para o QR Code na prova do aluno para identificá-lo.
            </Text>
            <TouchableOpacity style={globalStyles.primaryButton} onPress={handleScanQR}>
              <Icon name="camera" size={24} color={COLORS.white} />
              <Text style={globalStyles.primaryButtonText}>Iniciar Câmera</Text>
            </TouchableOpacity>
          </View>
        );

      case 'confirm_student':
        return (
          <View style={styles.stepContainer}>
            <Icon name="user-check" size={80} color={COLORS.secondary} />
            <Text style={styles.stepTitle}>Aluno Identificado</Text>
            <View style={globalStyles.card}>
              <Text style={styles.studentName}>{student.name}</Text>
              <Text style={styles.studentDetails}>{student.class} - {student.subject}</Text>
            </View>
            <TouchableOpacity
              style={[globalStyles.primaryButton, { backgroundColor: COLORS.secondary }]}
              onPress={handleCorrection}>
              <Icon name="check-square" size={24} color={COLORS.white} />
              <Text style={globalStyles.primaryButtonText}>Escanear e Corrigir Gabarito</Text>
            </TouchableOpacity>
          </View>
        );

      case 'show_results':
        return (
          <ScrollView style={{flex: 1}}>
            <View style={styles.stepContainer}>
              <Icon name={result.passed ? "award" : "alert-triangle"} size={80} color={result.passed ? COLORS.success : COLORS.danger} />
              <Text style={styles.stepTitle}>Resultado da Correção</Text>
              <View style={[globalStyles.card, styles.resultCard]}>
                <Text style={styles.studentName}>{student.name}</Text>
                <Text style={[styles.gradeText, { color: result.passed ? COLORS.success : COLORS.danger }]}>
                  Nota: {result.grade}
                </Text>
                <Text style={[styles.statusText, { backgroundColor: result.passed ? COLORS.success : COLORS.danger }]}>
                  {result.passed ? 'APROVADO' : 'REPROVADO'}
                </Text>
              </View>

              {result.details.map(item => (
                <View key={item.question} style={[styles.answerRow, !item.isCorrect && styles.wrongAnswer]}>
                    <Text style={styles.questionText}>Questão {item.question}</Text>
                    <Text>Sua Resposta: {item.studentAnswer}</Text>
                    {!item.isCorrect && <Text>Gabarito: {item.correctAnswer}</Text>}
                    <Icon name={item.isCorrect ? "check" : "x"} size={20} color={item.isCorrect ? COLORS.success : COLORS.danger} />
                </View>
              ))}

              <TouchableOpacity style={[globalStyles.primaryButton, {marginTop: 20}]} onPress={resetScanner}>
                <Icon name="refresh-cw" size={24} color={COLORS.white} />
                <Text style={globalStyles.primaryButtonText}>Escanear Outro</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        );
    }
  };

  return <View style={globalStyles.container}>{renderStep()}</View>;
};

const styles = StyleSheet.create({
    stepContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    stepTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.primaryDark,
        marginVertical: 15,
        textAlign: 'center',
    },
    stepDescription: {
        fontSize: 16,
        color: COLORS.gray,
        textAlign: 'center',
        marginBottom: 30,
        paddingHorizontal: 20,
    },
    studentName: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    studentDetails: {
        fontSize: 16,
        color: COLORS.gray,
        textAlign: 'center',
    },
    resultCard: {
        alignItems: 'center',
        width: '100%',
        marginBottom: 20,
    },
    gradeText: {
        fontSize: 32,
        fontWeight: 'bold',
        marginVertical: 10,
    },
    statusText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.white,
        paddingVertical: 5,
        paddingHorizontal: 20,
        borderRadius: 20,
        overflow: 'hidden',
    },
    answerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: COLORS.white,
        borderRadius: 8,
        width: '100%',
        marginBottom: 8,
        borderLeftWidth: 5,
        borderLeftColor: COLORS.success,
    },
    wrongAnswer: {
        borderLeftColor: COLORS.danger,
    },
    questionText: {
        fontWeight: 'bold',
    }
});

export default ScannerScreen;
