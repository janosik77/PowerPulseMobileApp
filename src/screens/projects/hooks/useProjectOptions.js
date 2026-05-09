import { useEffect, useState } from 'react';
import { fetchCustomerSelectOptionsAPI } from '../../../services/projectService';
import { fetchEmployeeSelectOptionsAPI } from '../../../services/employeeService';

export function useProjectOptions() {
	const [customers, setCustomers] = useState([]);
	const [employees, setEmployees] = useState([]);
	const [loadingOptions, setLoadingOptions] = useState(true);

	useEffect(() => {
		Promise.all([
			fetchCustomerSelectOptionsAPI().catch(() => []),
			fetchEmployeeSelectOptionsAPI().catch(() => []),
		])
			.then(([c, e]) => {
				setCustomers(c);
				setEmployees(e);
			})
			.finally(() => setLoadingOptions(false));
	}, []);

	return {
		customers,
		employees,
		loadingOptions,
	};
}
