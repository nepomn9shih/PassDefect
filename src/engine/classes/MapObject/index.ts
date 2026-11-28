import {AtlasesKeys} from "../../enums";
import {MainScene} from "../../scenes";
import {Z_INDEXES} from "../../constants/zindexes";
import {MAP_OBJECTS_BLOCKERS, MAP_OBJECTS_PUDDLES} from "./constants";
import type {MapObjectProps} from "./types";
import {v4 as generateUUIDv4} from "uuid";

export class MapObject extends Phaser.Physics.Arcade.Sprite {
    scene: MainScene;
    isBlocker: boolean;
    id: string;

    constructor({scene, x, y, variation}: MapObjectProps) {
        super(scene, x, y, AtlasesKeys.MAP_OBJECTS, variation);
        this.scene = scene;
        this.id = `${variation}-${generateUUIDv4()}`;
        this.isBlocker = MAP_OBJECTS_BLOCKERS.includes(variation);

        // Добавление картинки объекта на сцену
        this.scene.add.existing(this);

        // Физическое тело нужно только блокерам: декорация в физике не участвует
        if (this.isBlocker) {
            // Статическое тело — блокеры неподвижны и дешевле в обработке
            this.scene.physics.add.existing(this, true);
            this.scene.blockers.add(this);
            this.setDepth(Z_INDEXES.blockers);
        }

        // Лужи регистрируются в сцене: по ним считается замедление юнитов
        if (MAP_OBJECTS_PUDDLES.includes(variation)) {
            this.scene.puddles.push(this);
        }
    }
}