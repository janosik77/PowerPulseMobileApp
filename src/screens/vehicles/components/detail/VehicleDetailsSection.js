import React from 'react';
import SectionBlock from './SectionBlock';
import InfoRow from './InfoRow';

export default function VehicleDetailsSection({ vehicle }) {
	return (
		<SectionBlock title='Vehicle details'>
			<InfoRow
				icon='card-outline'
				label='License plate'
				value={vehicle?.plateNumber ?? vehicle?.licensePlate}
			/>
			<InfoRow icon='barcode-outline' label='VIN' value={vehicle?.vin} mono />
			<InfoRow
				icon='car-outline'
				label='Make / Model'
				value={
					[vehicle?.make, vehicle?.model].filter(Boolean).join(' ') || null
				}
			/>
			<InfoRow
				icon='calendar-outline'
				label='Year'
				value={vehicle?.year != null ? String(vehicle.year) : null}
			/>
		</SectionBlock>
	);
}
