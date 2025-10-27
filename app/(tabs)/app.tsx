import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Mi App Personal</Text>
        </View>

        {/* Avatar (foto real) */}
        <View style={styles.avatarContainer}>
          <Image source={require('../assets/img_p.jpeg')} style={styles.avatar} />
        </View>

        {/* Nombre */}
        <View style={styles.nameContainer}>
          <Text style={styles.name}>Paula Buitrago</Text>
          <Text style={styles.job}>Desarrollador Junior</Text>
        </View>

        {/* Info de contacto */}
        <View style={styles.contactCard}>
          <View style={styles.row}>
            <Text style={styles.icon}>📧</Text>
            <View style={styles.flex1}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>buitragopaula769@gmail.com</Text>
            </View>
          </View>

          <View style={[styles.row, styles.mb4]}>
            <Text style={styles.icon}>📍</Text>
            <View style={styles.flex1}>
              <Text style={styles.label}>Ubicación</Text>
              <Text style={styles.value}>Bogotá, Colombia</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.icon}>🔗</Text>
            <View style={styles.flex1}>
              <Text style={styles.label}>GitHub</Text>
              <Text style={styles.value}>Paulab0</Text>
            </View>
          </View>
        </View>

        {/* Sobre mí */}
        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>Sobre Mí</Text>
          <Text style={styles.aboutText}>
            Soy una desarrolladora junior apasionada por la tecnología, curiosa por naturaleza y con una mente enfocada en aprender, crear y mejorar cada día. Me gusta transformar ideas en código funcional, explorar nuevas herramientas y crecer en equipo mientras desarrollo soluciones útiles y creativas.
          </Text>
        </View>

        {/* Separador */}
        <View style={styles.separator} />

        {/* Mis Habilidades */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💻 Mis Habilidades</Text>
          <View style={styles.skillsContainer}>
            <View style={styles.skillCard}>
              <Text style={styles.skillEmoji}>⚛️</Text>
              <Text style={styles.skillText}>React + vite</Text>
            </View>
            <View style={styles.skillCard}>
              <Text style={styles.skillEmoji}>🌀</Text>
              <Text style={styles.skillText}>JavaScript</Text>
            </View>
            <View style={styles.skillCard}>
              <Text style={styles.skillEmoji}>🎨</Text>
              <Text style={styles.skillText}>TailwindCSS</Text>
            </View>
            <View style={styles.skillCard}>
              <Text style={styles.skillEmoji}>📱</Text>
              <Text style={styles.skillText}>Python</Text>
            </View>
          </View>
        </View>

        {/* Separador */}
        <View style={styles.separator} />

        {/* Mis Proyectos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚀 Mis Proyectos</Text>

          {/* Proyecto 1 */}
          <View style={styles.projectCard}>
            <Text style={styles.projectTitle}>🌸 Proyecto 1</Text>
            <Text style={styles.projectDescription}>
              MediNet: Plataforma web para médicos generales y especialistas en Bogotá que facilite la gestión de agendas, control de citas, recordatorios inteligentes y almacenamiento de historial médico.
            </Text>
            <Text style={styles.projectTags}>[]</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { paddingBottom: 20, backgroundColor: '#ffffff' },
  header: {
    backgroundColor: '#6b0426ff',
    height: 160,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 80,
  },
  headerTitle: { color: '#ffffff', fontSize: 20, fontWeight: '700' },
  avatarContainer: { alignItems: 'center', marginTop: -64 },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: '#ffffff',
  },
  nameContainer: { alignItems: 'center', marginTop: 16, paddingHorizontal: 20 },
  name: { fontSize: 28, fontWeight: '700', color: '#111827' },
  job: { fontSize: 16, color: '#4b5563', marginTop: 4 },
  contactCard: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
  },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 0 },
  mb4: { marginBottom: 16 },
  icon: { fontSize: 20, marginRight: 12 },
  flex1: { flex: 1 },
  label: { fontSize: 12, color: '#6b7280' },
  value: { fontSize: 16, color: '#111827', fontWeight: '500' },
  aboutCard: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  aboutTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 8 },
  aboutText: { fontSize: 14, color: '#4b5563', lineHeight: 22 },
  separator: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 24,
    marginHorizontal: 40,
  },
  section: { marginHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 12 },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  skillCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  skillEmoji: { fontSize: 22 },
  skillText: { marginTop: 4, fontSize: 14, fontWeight: '600', color: '#374151' },
  projectCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 16,
    marginBottom: 16,
  },
  projectTitle: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 4 },
  projectDescription: { fontSize: 14, color: '#4b5563', marginBottom: 8 },
  projectTags: { fontSize: 12, color: '#6b7280', fontStyle: 'italic' },
});
