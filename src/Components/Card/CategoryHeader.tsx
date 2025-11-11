import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

export const CategoryHeader: React.FC<{ title: string; backgroundColor: string; cartCount?: number; }> = ({
  title, backgroundColor, cartCount = 1,
}) => {
  const nav = useNavigation();
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <TouchableOpacity style={styles.icon} onPress={() => nav.goBack()}>
        <Icon name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.icon}><Icon name="search" size={24} color="#fff" /></TouchableOpacity>
        <TouchableOpacity style={styles.icon}>
          <View>
            <Icon name="shopping-cart" size={24} color="#fff" />
            <View style={styles.badge}><Text style={styles.badgeText}>{cartCount}</Text></View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.icon}><Icon name="more-vert" size={24} color="#fff" /></TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { height: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, padding:10 },
  icon: { padding: 8 },
  title: { flex: 1, color: '#fff', fontSize: 16, fontWeight: '800', textAlign: 'center' },
  actions: { flexDirection: 'row', alignItems: 'center' },
  badge: { position: 'absolute', top: -6, right: -6, backgroundColor: '#FF6B35', borderRadius: 10, minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
});
