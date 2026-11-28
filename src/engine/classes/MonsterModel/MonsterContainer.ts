import {getRandomNumber} from './../../utils/getRandomNumber';
import {getPuddleSpeed} from './../../utils/getPuddleSpeed';
import {GameEvents, MonsterAnimation, MonstersVariations, MoveDirections, WeaponVariations} from '../../enums';
import {HEALTH_BAR_CONFIG, MAX_VERTICAL_DISTANCE_TO_CHANGE_DIRECTION, MONSTER_INITIAL_SCALE, MONSTER_MOVE_INTERVAL, MONSTER_OFFSCREEN_MARGIN, MONSTERS_PARAMS} from './constants';
import type {MonsterContainerProps} from './types';
import type {MonsterModel} from './index';
import {Monster} from './Monster';
import {MainScene} from '../../scenes';
import {Z_INDEXES} from '../../constants/zindexes';
import {WeaponContainer} from '../Weapon/WeaponContainer';

export class MonsterContainer extends Phaser.GameObjects.Container {
    scene: MainScene;
    id!: string;
    health!: number;
    maxHealth!: number;
    sculls!: number;
    gold!: number;
    healthBar: Phaser.GameObjects.Graphics;
    variation: MonstersVariations;
    monster: Monster;
    currentDirection: MoveDirections;
    weapon: WeaponContainer;
    weaponVariation: WeaponVariations;
    velocity: number;
    monsterAttacking: boolean;
    player?: false;
    moveTimer: Phaser.Time.TimerEvent;

    constructor({
        scene,
        monsterObject
    }: MonsterContainerProps) {
        super(scene, monsterObject.x, monsterObject.y);
        this.scene = scene;
        // Чтобы понимать что это не игрок при создании оружия
        this.player = false;
         // Задаем размеры контейнера
 		this.setSize(36, 46);
        this.variation = monsterObject.variation;
        this.applyMonsterParams(monsterObject);
        this.healthBar = this.scene.add.graphics();
        // healthBar — ребёнок контейнера: следует за монстром без перерисовки каждый кадр
        this.add(this.healthBar);
        this.velocity = 10;
        this.monsterAttacking = false;
        this.weaponVariation = MONSTERS_PARAMS[this.variation].weaponVariation;
        this.currentDirection = MoveDirections.RIGHT;

        this.scene.physics.world.enable(this);
        this.scene.add.existing(this);
        this.setDepth(Z_INDEXES.monsters);
        this.createHealthBar();
        // создаем спрайт монстра
        this.monster = new Monster({
            scene: this.scene,
            x: 0,
            y: 0,
            variation: this.variation,
            frame: '01'
        });
        this.add(this.monster);

        // Создаем оружие
		this.weapon = new WeaponContainer({
			scene: this.scene,
			x: 0,
			y: 0,
			weaponVariation: this.weaponVariation,
			owner: this
		});
		this.scene.add.existing(this.weapon);
		this.add(this.weapon);

        this.playSpawnAnimation();

        // Таймер движения монстра: создаётся один раз и ставится на паузу, пока монстр неактивен
        this.moveTimer = this.scene.time.addEvent({
            delay: MONSTER_MOVE_INTERVAL,
            loop: true,
            callback: () => {
                if (this.health > 0 && !this.isOffscreen()) {
                    this.updateMovement();
                }
            }
        });
        this.moveTimer.paused = true;

        this.scene.time.delayedCall(1000, () => {
            if (this.health > 0) {
                this.moveTimer.paused = false;
            }
        }, [], this);
    }

    playMoveAnimation(){
        this.monster.playAnimation(MonsterAnimation.MOVE);
    }

    playDeathAnimation(){
        this.monster.playAnimation(MonsterAnimation.DEATH);
    }
    
    playGetHitAnimation(){
        this.monster.playAnimation(MonsterAnimation.GET_HIT);
    }
    
    playSpawnAnimation(){
        this.monster.playAnimation(MonsterAnimation.SPAWN);
        this.scene.time.delayedCall(1000, () => {
            this.playMoveAnimation();
        }, [], this);
    }

    createHealthBar() {
        const {height, width} = HEALTH_BAR_CONFIG;
        // Координаты относительные: healthBar рисуется внутри контейнера
        this.healthBar.fillStyle(0xe3e4ab, 1);
        // Подложка шкалы здоровья
        this.healthBar.fillRect(
            -width / 2,
            -this.height * MONSTER_INITIAL_SCALE - 2 * height,
            width,
            height
        );
        // Шкала здоровья
        this.healthBar.fillStyle(0x5f010a, 1);
        this.healthBar.fillRect(
            -width / 2,
            -this.height * MONSTER_INITIAL_SCALE - 2 * height,
            width * (this.health / this.maxHealth), 
            height
        );
    }
    
    updateHealthBar() {
        this.healthBar.clear();
        // При нулевом здоровье шкалу не показываем
        if (this.health) {
            this.createHealthBar();
        }
    }

    loseHealth(damage: number) {
        this.health = this.health - damage;
        this.playGetHitAnimation();

        if (this.health < 0) {
            this.health = 0
        }

        this.updateHealthBar();

        if (!this.health) {
            //@ts-expect-error ts не определяет нужный body
            this.body?.setVelocity(0);
            this.playDeathAnimation();
			// Чтобы успела отыграть анимация смерти
			this.scene.time.delayedCall(1000, () => {
                this.monster.stop();
                this.makeInactive();
				this.scene.events.emit(GameEvents.DESTROY_MONSTER, this.id);
			}, [], this);
        }
    }

    turnWeapon() {
		this.weapon.turnWeapon();
	}

    makeAttack() {
        this.monsterAttacking = true;
        this.weapon.setAttackMode();
		this.scene.time.delayedCall(this.weapon.attackTime, () => {
			this.weapon.setDefaultMode();
            this.monsterAttacking = false;
		}, [], this);
    }

    /** Проверяем, что игрок в зоне досягаемости оружия и атакуем */
    checkToMakeAttack() {
        if (
            this.health > 0
                // По мёртвому игроку не атакуем
                && this.scene.player.health > 0
                && !this.monsterAttacking
                && !this.scene.player.damageCooldown
        ) {
            const distance = Phaser.Math.Distance.Between(
                this.x, this.y,
                this.scene.player.x, this.scene.player.y
            );

            if (distance < this.weapon.distance) {
                this.makeAttack();
            }
        }
    }

    makeActive() {
        this.setActive(true);
        this.setVisible(true);
        this.updateHealthBar();
        this.moveTimer.paused = false;

        if(this.body) {
            //@ts-expect-error ts не определяет нужный body
            this.body.enable = true;
        }
    }

    makeInactive() {
        this.setActive(false);
        this.setVisible(false);
        this.moveTimer.paused = true;

        if(this.body) {
            //@ts-expect-error ts не определяет нужный body
            this.body.enable = false;
        }
    }

    goRight() {
        //@ts-expect-error ts не определяет нужный body
        this.body?.setVelocityX(this.velocity);
        this.monster.flipX = false;
    }

    goLeft() {
        //@ts-expect-error ts не определяет нужный body
        this.body?.setVelocityX(-this.velocity);
        this.monster.flipX = true;
    }

    goDown() {
       //@ts-expect-error ts не определяет нужный body
        this.body?.setVelocityY(this.velocity);
    }

    goTop() {
        //@ts-expect-error ts не определяет нужный body
        this.body?.setVelocityY(-this.velocity);
    }

    randomlyMove() {
        const randomPosition = getRandomNumber(1, 8);

        switch (randomPosition) {
            case 1: {
                this.goRight();
                this.currentDirection = MoveDirections.RIGHT;
                break;
            }
            case 2: {
                this.goLeft();
                this.currentDirection = MoveDirections.LEFT;
                break;
            }
            case 3: {
                this.goDown();
                this.currentDirection = this.monster.flipX
                    ? MoveDirections.LEFT_DOWN
                    : MoveDirections.RIGHT_DOWN;
                break;
            }
            case 4: {
                this.goTop();
                this.currentDirection = this.monster.flipX
                    ? MoveDirections.LEFT_UP
                    : MoveDirections.RIGHT_UP;
                break;
            }
            case 5: {
                this.goRight();
                this.goDown();
                this.currentDirection = MoveDirections.RIGHT_DOWN;
                break;
            }
            case 6: {
                this.goRight();
                this.goTop();
                this.currentDirection = MoveDirections.RIGHT_UP;
                break;
            }
            case 7: {
                this.goLeft();
                this.goDown();
                this.currentDirection = MoveDirections.LEFT_DOWN;
                break;
            }
            case 8: {
                this.goLeft();
                this.goTop();
                this.currentDirection = MoveDirections.LEFT_UP;
                break;
            }
            default:
                break;
        };
    };
    
    /** Единая точка копирования параметров монстра из модели: используется и при создании, и при реюзе из пула */
    applyMonsterParams(monsterObject: MonsterModel) {
        this.id = monsterObject.id;
        this.health = monsterObject.health;
        this.maxHealth = monsterObject.maxHealth;
        this.sculls = monsterObject.sculls;
        this.gold = monsterObject.gold;
    }

    /** Обновляем вариацию монстра при переиспользовании из пула */
    resetVariation(variation: MonstersVariations) {
        this.variation = variation;
        this.monster.variation = variation;
        this.monster.setTexture(variation);

        const weaponVariation = MONSTERS_PARAMS[variation].weaponVariation;
        this.weaponVariation = weaponVariation;
        this.weapon.changeWeapon(weaponVariation);
    }

    updateMovement() {
        // Мёртвый игрок не является целью: монстры возвращаются к блужданию
        if (!this.scene.player.health) {
            this.randomlyMove();

            return;
        }

        const distance = Phaser.Math.Distance.Between(
            this.x, this.y,
            this.scene.player.x, this.scene.player.y
        );

        // Бафф «Невидимость» сокращает зону видимости монстра
        const sight = this.scene.buffManager.getMonsterSight(MONSTERS_PARAMS[this.variation].sight);

        if (distance > sight) {
            // если игрок не в поле зрения монстра, то монстр рандомно бродит
            this.randomlyMove();
        } else {
            // если игрок в поле зрения монстра, то монстр преследует игрока
            // На луже скорость погони снижается до ползка, иначе монстр не сможет её покинуть
            const chaseSpeed = getPuddleSpeed(
                this.x,
                this.y,
                MONSTERS_PARAMS[this.variation].speed,
                this.scene.puddles
            );
            this.scene.physics.moveToObject(this, this.scene.player, chaseSpeed);
            this.monster.flipX = this.scene.player.x < this.x;
            const dx = this.scene.player.x - this.x;
            const dy = this.scene.player.y - this.y;
            const absDy = Math.abs(dy);
            if (dx > 0) {
                if (absDy < MAX_VERTICAL_DISTANCE_TO_CHANGE_DIRECTION) {
                    this.currentDirection = MoveDirections.RIGHT
                } else {
                    this.currentDirection = dy > 0
                        ? MoveDirections.RIGHT_DOWN
                        : MoveDirections.RIGHT_UP;
                }
            }
            if (dx < 0) {
                if (absDy < MAX_VERTICAL_DISTANCE_TO_CHANGE_DIRECTION) {
                    this.currentDirection = MoveDirections.LEFT
                } else {
                    this.currentDirection = dy > 0
                        ? MoveDirections.LEFT_DOWN
                        : MoveDirections.LEFT_UP;
                }
            }
        }
    }

    /** Монстр за пределами зоны видимости камеры: пропускаем AI и атаки */
    isOffscreen() {
        const view = this.scene.cameras.main.worldView;

        return (
            this.x < view.x - MONSTER_OFFSCREEN_MARGIN
            || this.x > view.right + MONSTER_OFFSCREEN_MARGIN
            || this.y < view.y - MONSTER_OFFSCREEN_MARGIN
            || this.y > view.bottom + MONSTER_OFFSCREEN_MARGIN
        );
    }

    update() {
        if (this.isOffscreen()) {
            return;
        }

        this.turnWeapon();
        this.checkToMakeAttack();
    }
}
