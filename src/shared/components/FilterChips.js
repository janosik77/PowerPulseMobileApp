import React from 'react';
import {
	ScrollView,
	TouchableOpacity,
	Text,
	StyleSheet,
	View,
} from 'react-native';
import theme from '../../theme';

/**
 * tabs: [{ key: string, label: string }]
 * activeTab: string
 * onTabChange: (key) => void
 * style: optional container style override
 */
export default function FilterChips({ tabs, activeTab, onTabChange, style }) {
	return (
		<View style={[styles.wrapper, style]}>
			<ScrollView
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.scroll}
			>
				{tabs.map((tab) => {
					const isActive = activeTab === tab.key;
					return (
						<TouchableOpacity
							key={tab.key}
							onPress={() => onTabChange(tab.key)}
							style={[styles.chip, isActive && styles.chipActive]}
							activeOpacity={0.7}
						>
							<Text style={[styles.label, isActive && styles.labelActive]}>
								{tab.label}
							</Text>
						</TouchableOpacity>
					);
				})}
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	wrapper: {
		marginBottom: theme.spacing.sm,
	},
	scroll: {
		alignItems: 'center',
		gap: theme.spacing.sm,
		paddingHorizontal: theme.spacing.md,
		paddingVertical: theme.spacing.xs,
	},
	chip: {
		paddingHorizontal: 14,
		paddingVertical: 6,
		borderRadius: theme.radius.full,
		backgroundColor: theme.colors.surface,
		borderWidth: 1,
		borderColor: theme.colors.border,
	},
	chipActive: {
		backgroundColor: theme.colors.accent + '22',
		borderColor: theme.colors.accent,
	},
	label: {
		fontSize: 12,
		color: theme.colors.muted,
	},
	labelActive: {
		color: theme.colors.accent,
		fontWeight: '600',
	},
});
