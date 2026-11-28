import styled from 'styled-components';

import {LITTLE_DESKTOP_BREAKPOINT} from '../../../constants/breakpoints';

interface StyledBuffNameProps {
    $color: string;
}

export const StyledBuffsList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;

    @media (min-width: ${LITTLE_DESKTOP_BREAKPOINT}px) {
        gap: 10px;
    }
`;

export const StyledBuffRow = styled.div`
    display: flex;
    gap: 10px;
    align-items: center;
    width: 100%;

    @media (min-width: ${LITTLE_DESKTOP_BREAKPOINT}px) {
        gap: 12px;
    }
`;

export const StyledBuffIcon = styled.img`
    flex-shrink: 0;
    width: 26px;
    height: 26px;
    border-radius: 50%;
`;

export const StyledBuffText = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`;

export const StyledBuffName = styled.div<StyledBuffNameProps>`
    font-weight: bold;
    color: ${({$color}) => $color};
    text-align: left;
`;

export const StyledBuffDescription = styled.div`
    font-size: 12px;
    color: #ffffff;
    text-align: left;

    @media (min-width: ${LITTLE_DESKTOP_BREAKPOINT}px) {
        font-size: 14px;
    }
`;

export const StyledBuffsNote = styled.div`
    font-size: 13px;
    font-weight: bold;
    color: #2A1227;
    text-align: center;

    @media (min-width: ${LITTLE_DESKTOP_BREAKPOINT}px) {
        font-size: 15px;
    }
`;
