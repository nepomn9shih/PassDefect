import styled from 'styled-components';

interface StyledBuffFillProps {
    $percent: number;
    $color: string;
}

export const StyledBuffsBar = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

export const StyledBuffItem = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 176px;
    padding: 4px 8px;
    box-sizing: border-box;
    border-radius: 10px;
    background-color: rgba(255, 255, 255, 0.8);
`;

/** Иконка баффа: слева от полоски длительности */
export const StyledBuffIcon = styled.img`
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
`;

export const StyledBuffInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex: 1;
    min-width: 0;
`;

export const StyledBuffHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`;

export const StyledBuffLabel = styled.span`
    color: #000;
    font-weight: bold;
    font-size: 12px;
`;

export const StyledBuffTime = styled.span`
    color: #000;
    font-size: 12px;
`;

export const StyledBuffTrack = styled.div`
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
    background-color: rgba(0, 0, 0, 0.2);
`;

export const StyledBuffFill = styled.div<StyledBuffFillProps>`
    height: 100%;
    width: ${({$percent}) => $percent}%;
    border-radius: 4px;
    background-color: ${({$color}) => $color};
    transition: width 0.1s linear;
`;
