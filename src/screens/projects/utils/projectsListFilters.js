import { PROJECT_STATUS } from '../../../shared/utils/enums';

export function filterProjects(projects, search, activeFilter) {
	const list = Array.isArray(projects) ? projects : [];
	const normalizedSearch = (search ?? '').trim().toLowerCase();

	return list.filter((p) => {
		const matchSearch =
			!normalizedSearch ||
			p.name?.toLowerCase().includes(normalizedSearch) ||
			p.code?.toLowerCase().includes(normalizedSearch);

		const statusKey = PROJECT_STATUS[p.status];
		const matchFilter =
			activeFilter === 'all' ||
			(activeFilter === 'active' && statusKey === 'ACTIVE') ||
			(activeFilter === 'completed' && statusKey === 'COMPLETED') ||
			(activeFilter === 'on_hold' && statusKey === 'ON_HOLD') ||
			(activeFilter === 'draft' && statusKey === 'DRAFT');

		return matchSearch && matchFilter;
	});
}
