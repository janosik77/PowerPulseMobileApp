import React from 'react';
import SectionBlock from './SectionBlock';
import InfoRow from './InfoRow';
import { formatDate, formatMileage } from '../../utils/vehicleDetailsHelpers';

export default function VehicleMileageSection({ vehicle }) {
	return (
		<SectionBlock title='Mileage & service'>
			<InfoRow
				icon='speedometer-outline'
				label='Current mileage'
				value={formatMileage(vehicle?.currentMileage)}
			/>
			<InfoRow
				icon='construct-outline'
				label='Last service'
				value={formatDate(vehicle?.lastServiceAt)}
			/>
			<InfoRow
				icon='speedometer-outline'
				label='Mileage at service'
				value={formatMileage(vehicle?.lastServiceMileage)}
			/>
		</SectionBlock>
	);
}
