import type {BuffType} from '../../../engine/enums';

export type BuffState = {
    type: BuffType;
    /** Оставшаяся длительность в мс */
    remaining: number;
    /** Полная длительность в мс */
    duration: number;
};

export type BuffsState = {
    /** Активные баффы по типам */
    active: Partial<Record<BuffType, BuffState>>;
}
