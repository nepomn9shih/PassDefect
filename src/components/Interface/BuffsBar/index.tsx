import {memo} from 'react';

import {useActiveBuffs} from '../../../reducers/selectors';
import {BUFF_CONFIG} from '../../../engine/constants/buffs';
import {BUFF_ICONS} from '../../../constants/buff-icons';
import {
    StyledBuffsBar,
    StyledBuffFill,
    StyledBuffHeader,
    StyledBuffIcon,
    StyledBuffInfo,
    StyledBuffItem,
    StyledBuffLabel,
    StyledBuffTime,
    StyledBuffTrack
} from './styles';

/** Активные баффы: полоска прогресса с обратным таймером справа от верхнего левого меню */
export const BuffsBar = memo(() => {
    const activeBuffs = useActiveBuffs();
    const buffs = Object.values(activeBuffs);

    if (!buffs.length) {
        return null;
    }

    return (
        <StyledBuffsBar>
            {buffs.map(({type, remaining, duration}) => (
                <StyledBuffItem key={type}>
                    <StyledBuffIcon src={BUFF_ICONS[type]} alt={BUFF_CONFIG[type].label} />
                    <StyledBuffInfo>
                        <StyledBuffHeader>
                            <StyledBuffLabel>{BUFF_CONFIG[type].label}</StyledBuffLabel>
                            <StyledBuffTime>{(remaining / 1000).toFixed(1)} с</StyledBuffTime>
                        </StyledBuffHeader>
                        <StyledBuffTrack>
                            <StyledBuffFill
                                $percent={(remaining / duration) * 100}
                                $color={BUFF_CONFIG[type].color}
                            />
                        </StyledBuffTrack>
                    </StyledBuffInfo>
                </StyledBuffItem>
            ))}
        </StyledBuffsBar>
    );
});
