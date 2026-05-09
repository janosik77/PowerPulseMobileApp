import React from 'react';
import SectionTitle from './SectionTitle';
import Field from './Field';
import StyledInput from './StyledInput';
import SegmentPicker from './SegmentPicker';

export default function EmployeeAccountSection({
	values,
	setField,
	isEdit,
	roleOptions,
	accountStatusOptions,
}) {
	return (
		<>
			<SectionTitle title='User Account' />
			<Field label='Login' required>
				<StyledInput
					value={values.login}
					onChangeText={(v) => setField('login', v)}
					placeholder='jan.kowalski'
				/>
			</Field>
			{!isEdit ? (
				<Field label='Password' required>
					<StyledInput
						value={values.password}
						onChangeText={(v) => setField('password', v)}
						placeholder='Password'
						secureTextEntry
					/>
				</Field>
			) : (
				<Field label='New password (leave blank to keep unchanged)'>
					<StyledInput
						value={values.newPassword}
						onChangeText={(v) => setField('newPassword', v)}
						placeholder='New password'
						secureTextEntry
					/>
				</Field>
			)}
			<Field label='Role'>
				<SegmentPicker
					options={roleOptions}
					value={values.roleId}
					onChange={(v) => setField('roleId', v)}
				/>
			</Field>
			<Field label='Account Status'>
				<SegmentPicker
					options={accountStatusOptions}
					value={values.isActive}
					onChange={(v) => setField('isActive', v)}
				/>
			</Field>
		</>
	);
}
