import {memo} from 'react';

import {Box, Button} from '../../ui-kit';
import {BUFF_CONFIG} from '../../../engine/constants/buffs';
import {BUFF_ICONS} from '../../../constants/buff-icons';
import {
	StyledBuffsList,
	StyledBuffsNote,
	StyledBuffsScroll,
	StyledBuffDescription,
	StyledBuffIcon,
	StyledBuffName,
	StyledBuffRow,
	StyledBuffText
} from './styles';
import {BUFF_DESCRIPTIONS, BUFFS_NOTE, DEBUFF_LABEL_COLOR} from './constants';

import type {BuffsMenuProps} from './types';

/** Попап со списком баффов и дебафов: иконка — название — эффект */
export const BuffsMenu = memo(({onBack}: BuffsMenuProps) => (
	<>
		<StyledBuffsScroll>
			<StyledBuffsList>
				{BUFF_DESCRIPTIONS.map(({type, description}) => {
					const {label, color, isDebuff} = BUFF_CONFIG[type];

					return (
						<StyledBuffRow key={type}>
							<StyledBuffIcon src={BUFF_ICONS[type]} alt={label} />
							<StyledBuffText>
								<StyledBuffName $color={isDebuff ? DEBUFF_LABEL_COLOR : color}>
									{isDebuff ? `${label} (дебаф)` : label}
								</StyledBuffName>
								<StyledBuffDescription>{description}</StyledBuffDescription>
							</StyledBuffText>
						</StyledBuffRow>
					);
				})}
			</StyledBuffsList>
			<StyledBuffsNote>{BUFFS_NOTE}</StyledBuffsNote>
		</StyledBuffsScroll>
		<Box margin='10px 0 0'>
			<Button onClick={onBack}>В меню</Button>
		</Box>
	</>
));
