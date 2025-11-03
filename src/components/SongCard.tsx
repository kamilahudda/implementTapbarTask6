// src/components/SongCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Song } from '../api/data';

type Props = {
  song: Song;
  onPress: () => void;
};

export default function SongCard({ song, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.title}>{song.title}</Text>
        <Text style={styles.meta}>{song.artist} • {song.album}</Text>
      </View>
      <Text style={styles.duration}>{song.duration}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#111827',
    borderRadius: 12,
    marginHorizontal: 12,
    marginVertical: 6,
  },
  info: { flex: 1, marginRight: 12 },
  title: { color: 'white', fontSize: 16, fontWeight: '600' },
  meta: { color: '#9CA3AF', marginTop: 4, fontSize: 13 },
  duration: { color: '#9CA3AF', fontSize: 14, fontWeight: '500' },
});