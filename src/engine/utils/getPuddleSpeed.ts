import {PUDDLE_MIN_SPEED, PUDDLE_SLOWDOWN} from '../constants/puddles';

/** Площадь лужи, нужная для проверки нахождения на ней: достаточно полей спрайта */
export type PuddleArea = {
    x: number;
    y: number;
    displayWidth: number;
    displayHeight: number;
    active: boolean;
};

/** Находится ли точка на луже: прямоугольная проверка по размерам текстуры лужи */
const isOnPuddle = (x: number, y: number, puddles: PuddleArea[]): boolean => puddles.some((puddle) => {
    // Уничтоженная лужа (например, попавшая под постройку при генерации) не замедляет
    if (!puddle.active) {
        return false;
    }

    return (
        Math.abs(x - puddle.x) <= puddle.displayWidth / 2
        && Math.abs(y - puddle.y) <= puddle.displayHeight / 2
    );
});

/** Скорость юнита с учётом луж: на луже снижается на PUDDLE_SLOWDOWN, но не ниже ползка */
export const getPuddleSpeed = (x: number, y: number, speed: number, puddles: PuddleArea[]): number => {
    if (!isOnPuddle(x, y, puddles)) {
        return speed;
    }

    return Math.max(speed - PUDDLE_SLOWDOWN, PUDDLE_MIN_SPEED);
};
