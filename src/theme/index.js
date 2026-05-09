const theme = {
	colors: {
		// Primary brand palette
		accent: '#FF6500',
		accentLight: '#FF8A33',
		accentDark: '#CC5200',
		brand: '#1E3E62',
		brandLight: '#2A5080',

		// Dark app shell
		background: '#0B192C',
		surface: '#0F2433',
		surfaceElevated: '#162D47',
		border: '#213547',
		black: '#000000',

		// Text
		text: '#FFFFFF',
		textSecondary: '#B9C8D9',
		muted: '#7A8793',

		// Status colors
		success: '#22C55E',
		successBg: '#14331F',
		warning: '#F59E0B',
		warningBg: '#332209',
		danger: '#EF4444',
		dangerBg: '#3B1010',
		info: '#3B82F6',
		infoBg: '#0F1F3B',

		// Status semantics
		statusActive: '#22C55E',
		statusInactive: '#7A8793',
		statusAtRisk: '#F59E0B',
		statusCompleted: '#3B82F6',
		statusRunning: '#22C55E',

		// Priority semantics
		priorityLow: '#3B82F6',
		priorityMedium: '#F59E0B',
		priorityHigh: '#EF4444',
	},

	spacing: {
		xs: 4,
		sm: 8,
		md: 16,
		lg: 24,
		xl: 32,
		xxl: 48,
	},

	radius: {
		sm: 6,
		md: 10,
		lg: 16,
		xl: 24,
		full: 999,
	},

	typography: {
		h1: { fontSize: 28, fontWeight: '700', lineHeight: 34 },
		h2: { fontSize: 22, fontWeight: '700', lineHeight: 28 },
		h3: { fontSize: 18, fontWeight: '600', lineHeight: 24 },
		h4: { fontSize: 16, fontWeight: '600', lineHeight: 22 },
		body: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
		bodySmall: { fontSize: 12, fontWeight: '400', lineHeight: 17 },
		caption: { fontSize: 11, fontWeight: '400', lineHeight: 15 },
		label: { fontSize: 13, fontWeight: '500', lineHeight: 18 },
		button: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
	},

	shadow: {
		card: {
			shadowColor: '#000',
			shadowOffset: { width: 0, height: 2 },
			shadowOpacity: 0.25,
			shadowRadius: 4,
			elevation: 4,
		},
	},
};

export default theme;
