import React from 'react';
import SectionTitle from './SectionTitle';
import Field from './Field';
import StyledInput from './StyledInput';
import SegmentPicker from './SegmentPicker';

export default function EmployeeEmploymentSection({
	values,
	setField,
	employeeStatusOptions,
}) {
	return (
		<>
			<SectionTitle title='Employment' />
			<Field label='Job Title' required>
				<StyledInput
					value={values.jobTitle}
					onChangeText={(v) => setField('jobTitle', v)}
					placeholder='Technician'
					autoCapitalize='words'
				/>
			</Field>
			<Field label='Department'>
				<StyledInput
					value={values.department}
					onChangeText={(v) => setField('department', v)}
					placeholder='Service'
					autoCapitalize='words'
				/>
			</Field>
			<Field label='Hire Date (YYYY-MM-DD)' required>
				<StyledInput
					value={values.hireDate}
					onChangeText={(v) => setField('hireDate', v)}
					placeholder='2024-01-01'
				/>
			</Field>
			<Field label='Termination Date (YYYY-MM-DD)'>
				<StyledInput
					value={values.terminatedAt}
					onChangeText={(v) => setField('terminatedAt', v)}
					placeholder='optional'
				/>
			</Field>
			<Field label='Employment Status'>
				<SegmentPicker
					options={employeeStatusOptions}
					value={values.empStatus}
					onChange={(v) => setField('empStatus', v)}
				/>
			</Field>
			<Field label='Hourly Rate'>
				<StyledInput
					value={values.hourlyWage}
					onChangeText={(v) => setField('hourlyWage', v)}
					placeholder='50.00'
					keyboardType='decimal-pad'
				/>
			</Field>
			<Field label='Vacation Days / Year'>
				<StyledInput
					value={values.vacationDaysPerYear}
					onChangeText={(v) => setField('vacationDaysPerYear', v)}
					placeholder='26'
					keyboardType='numeric'
				/>
			</Field>
			<Field label='Remaining Vacation Days'>
				<StyledInput
					value={values.remainingVacationDays}
					onChangeText={(v) => setField('remainingVacationDays', v)}
					placeholder='0'
					keyboardType='numeric'
				/>
			</Field>
			<Field label='Bank Account Number' required>
				<StyledInput
					value={values.accountNumber}
					onChangeText={(v) => setField('accountNumber', v)}
					placeholder='PL00 0000 0000 0000 0000 0000 0000'
				/>
			</Field>
		</>
	);
}
