import {MapObjectVariations} from "../../enums";

export const MAP_OBJECTS_BLOCKERS: MapObjectVariations[] = [
    MapObjectVariations.ROCK_AND_BUSH,
    MapObjectVariations.ROCK_BIG,
    MapObjectVariations.ROCK_MEDIUM,
    MapObjectVariations.TREE_BIG,
    MapObjectVariations.TREE_BUSHES,
    MapObjectVariations.TREE_LITTLE,
    MapObjectVariations.WALL_LEFT_RIGHT,
    MapObjectVariations.WALL_RIGHT_LEFT
];

/** Вариации луж: юниты на них замедляются */
export const MAP_OBJECTS_PUDDLES: MapObjectVariations[] = [
    MapObjectVariations.PUDDLE_1,
    MapObjectVariations.PUDDLE_2,
    MapObjectVariations.PUDDLE_3
];