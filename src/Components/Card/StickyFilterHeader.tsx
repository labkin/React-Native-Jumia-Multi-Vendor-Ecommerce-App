// File: src/Components/ProductList/StickyFilterHeader.tsx

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';

// ============= TYPES =============
type FilterHeaderStyles = {
  stickyHeader: ViewStyle;
  headerContainer: ViewStyle;
  filterChip: ViewStyle;
  filterChipActive: ViewStyle;
  filterText: TextStyle;
  filterTextActive: TextStyle;
  filterIcon: TextStyle;
};

export type FilterOption = {
  id: string;
  label: string;
  icon?: string;
};

export type StickyFilterHeaderProps = {
  filters: FilterOption[];
  activeFilter: string;
  onFilterPress: (filterId: string) => void;
};

// ============= COMPONENT =============
export const StickyFilterHeader: React.FC<StickyFilterHeaderProps> = ({
  filters,
  activeFilter,
  onFilterPress,
}) => {
  return (
    <View style={styles.stickyHeader}>
      <View style={styles.headerContainer}>
        {filters.map((filter: FilterOption) => (
          <TouchableOpacity
            key={filter.id}
            style={[
              styles.filterChip,
              activeFilter === filter.id && styles.filterChipActive,
            ]}
            onPress={() => onFilterPress(filter.id)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === filter.id && styles.filterTextActive,
              ]}
            >
              {filter.label}
            </Text>
            {filter.icon && (
              <Text style={styles.filterIcon}>{filter.icon}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// ============= STYLES =============
const styles = StyleSheet.create<FilterHeaderStyles>({
  stickyHeader: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    gap: 8,
    flexWrap: 'wrap',
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  filterChipActive: {
    backgroundColor: '#FF6B00',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666666',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  filterIcon: {
    fontSize: 10,
    color: '#666666',
  },
});