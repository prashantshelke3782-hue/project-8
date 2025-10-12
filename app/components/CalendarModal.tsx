import React, { useMemo, useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface CalendarModalProps {
  visible: boolean;
  initialDate?: string; // YYYY-MM-DD
  onClose: () => void;
  onSelect: (date: string) => void;
}

// Lightweight calendar without external deps. Month navigation + day grid.
export default function CalendarModal({ visible, initialDate, onClose, onSelect }: CalendarModalProps) {
  const start = initialDate ? new Date(initialDate) : new Date();
  const [cursor, setCursor] = useState(new Date(start.getFullYear(), start.getMonth(), 1));

  const monthMatrix = useMemo(() => {
    const firstDay = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const startWeekday = firstDay.getDay(); // 0-6
    const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
    const cells: Array<{ label: string; value?: string; isCurrentMonth: boolean }[]> = [];
    const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;
    let dayCounter = 1 - startWeekday;
    for (let i = 0; i < totalCells; i += 7) {
      const row: { label: string; value?: string; isCurrentMonth: boolean }[] = [];
      for (let j = 0; j < 7; j++) {
        const d = new Date(cursor.getFullYear(), cursor.getMonth(), dayCounter);
        const isCurrentMonth = d.getMonth() === cursor.getMonth();
        const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        row.push({ label: String(d.getDate()), value: isCurrentMonth ? value : undefined, isCurrentMonth });
        dayCounter++;
      }
      cells.push(row);
    }
    return cells;
  }, [cursor]);

  const monthLabel = cursor.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}>
              <Text style={styles.nav}>{'<'}</Text>
            </TouchableOpacity>
            <Text style={styles.month}>{monthLabel}</Text>
            <TouchableOpacity onPress={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}>
              <Text style={styles.nav}>{'>'}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.weekdays}>
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
              <Text key={d} style={styles.weekday}>{d}</Text>
            ))}
          </View>
          <View style={styles.gridContainer}>
            {monthMatrix.map((row, idx) => (
              <View key={idx} style={styles.row}>
                {row.map((cell, j) => (
                  <TouchableOpacity
                    key={j}
                    style={[styles.cell, !cell.isCurrentMonth && styles.cellMuted]}
                    disabled={!cell.value}
                    onPress={() => cell.value && onSelect(cell.value)}
                  >
                    <Text style={[styles.cellText, !cell.isCurrentMonth && styles.cellTextMuted]}>{cell.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.close} onPress={onClose}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16 },
  card: { width: '100%', maxWidth: 420, backgroundColor: 'white', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  nav: { fontSize: 18, fontFamily: 'Roboto-Regular', color: '#111827', paddingHorizontal: 8 },
  month: { fontSize: 16, fontFamily: 'Roboto-Bold', color: '#111827' },
  weekdays: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4, paddingHorizontal: 6 },
  weekday: { width: 44, textAlign: 'center', color: '#6b7280', fontSize: 12, fontFamily: 'Roboto-Regular' },
  gridContainer: { maxHeight: 360 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 6 },
  cell: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center', marginVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#f9fafb' },
  cellMuted: { backgroundColor: '#fafafa' },
  cellText: { color: '#111827', fontFamily: 'Roboto-Medium' },
  cellTextMuted: { color: '#9ca3af', fontFamily: 'Roboto-Regular' },
  close: { marginTop: 8, alignSelf: 'flex-end' },
  closeText: { color: '#2563eb', fontFamily: 'Roboto-Bold' },
});


