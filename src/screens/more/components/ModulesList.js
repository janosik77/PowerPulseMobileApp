import React from 'react';
import { View, Text } from 'react-native';
import ModuleRow from './ModuleRow';
import styles from '../styles/moreScreenStyles';

export default function ModulesList({ modules, onOpenModule }) {
	return (
		<>
			<Text style={styles.sectionLabel}>MODULES</Text>
			<View style={styles.modulesList}>
				{modules.map((module) => (
					<ModuleRow key={module.key} module={module} onPress={onOpenModule} />
				))}
			</View>
		</>
	);
}
