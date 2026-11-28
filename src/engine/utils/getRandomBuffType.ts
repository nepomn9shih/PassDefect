import {BuffType} from '../enums';

/** Случайный тип баффа для приза игрового автомата */
export const getRandomBuffType = (): BuffType => {
    const buffTypes = Object.values(BuffType);

    return buffTypes[Math.floor(Math.random() * buffTypes.length)];
};
