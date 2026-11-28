import type {PlayerContainerProps} from './types';
import {MainScene} from '../../scenes/MainScene';
import {ButtonVariations, GameEvents, PlayerAnimation, MoveDirections, PlayerSkinVariations, WeaponVariations} from '../../enums';
import {Player} from './Player';
import {PlayerModel} from './PlayerModel';
import {WeaponContainer} from '../Weapon/WeaponContainer';
import {Helmet} from '../Helmet/Helmet';
import {HELMETS_FOR_SKIN} from '../Helmet/constants';
import {getPlayerLevel} from '../../utils/getPlayerLevel';
import {getRandomBuffType} from '../../utils/getRandomBuffType';
import {getPuddleSpeed} from '../../utils/getPuddleSpeed';
import {rollSlotMachine} from '../../utils/rollSlotMachine';
import {PLAYER_LEVEL_PARAMS} from '../../constants/player';
import {SLOT_MACHINE_COST, SLOT_MONEY_PRIZE, SLOT_SCULLS_PRIZE} from '../../constants/slot-machine';
import {PLAYER_INVISIBILITY_ALPHA} from '../../constants/buffs';
import {SlotMachinePrize, BuffType} from '../../enums';
import {Z_INDEXES} from '../../constants/zindexes';

export class PlayerContainer extends Phaser.GameObjects.Container {
	scene: MainScene;
	x: number;
	y: number;
	skin: PlayerSkinVariations = PlayerSkinVariations.KNIGHT;
	sculls!: number;
	level!: number;
	velocity!: number;
	health!: number;
    maxHealth!: number;
	gold!: number;
    id: string;
	player: Player;
	currentDirection: MoveDirections;
	viewDirection: MoveDirections.LEFT | MoveDirections.RIGHT;
	playerAttacking: boolean;
	playerMoving: boolean = false;
	flipX: boolean;
	weapon: WeaponContainer;
	helmet: Helmet;
	weaponVariation: WeaponVariations;
	weaponHit: boolean = false;
	bolts!: number;
	maxBolts!: number;
	armor!: number;
	maxArmor!: number;
	// если true то игрока только что ударили и пока нельзя ударить снова
	damageCooldown: boolean;
	buttonPressed: Record<ButtonVariations, boolean>;

	constructor({
		scene,
		skin,
		frame = '01',
		playerObject
	}: PlayerContainerProps) {
		super(scene, playerObject.x, playerObject.y);
		this.scene = scene;
		this.x = playerObject.x;
		this.y = playerObject.y;

		this.id = playerObject.id;
		this.applyPlayerParams(playerObject);
		this.updateAllBars();

		this.currentDirection = MoveDirections.RIGHT;
		this.viewDirection = MoveDirections.RIGHT;
		this.weaponVariation = this.scene.state.weapon.active;
 		this.playerAttacking = false;
		this.damageCooldown = false;
		this.flipX = true;
		// Задаем размеры контейнера
		this.setSize(36, 46);
		// Подключаем игрока в физику
		this.scene.physics.world.enable(this);
		// Игрок не сможет зайти за карту
		// @ts-expect-error так как TS не понимает что это не StaticBody
		this.body?.setCollideWorldBounds(true);
		// Задаем слой для игрока
		this.setDepth(Z_INDEXES.player);
		// Добавляем игрока на сцену
		this.scene.add.existing(this);
		// Настраиваем что камера следует за игроком
		this.scene.cameras.main.startFollow(this);
		this.buttonPressed = {
			[ButtonVariations.LEFT]: false,
			[ButtonVariations.RIGHT]: false,
			[ButtonVariations.UP]: false,
			[ButtonVariations.DOWN]: false,
			[ButtonVariations.ATTACK]: false,
			// Пауза обрабатывается ControlsScene, игроку не передаётся
			[ButtonVariations.PAUSE]: false
		};

		// создаем спрайт игрока
		this.player = new Player({
			scene: this.scene,
			x: 0,
			y: 0,
			skin,
			frame
		});
		this.add(this.player);

		// создаем спрайт шлема игрока
		this.helmet = new Helmet({
			scene: this.scene,
			x: 0,
			y: 0,
			variation: HELMETS_FOR_SKIN[skin],
			frame: '1',
			owner: this
		});
		this.add(this.helmet);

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
	}

	buttonDown(buttonVariation: ButtonVariations) {
		this.buttonPressed[buttonVariation] = true;
	};

	buttonUp(buttonVariation: ButtonVariations) {
		this.buttonPressed[buttonVariation] = false;
	};

	updateLevelBar() {
        this.scene.stateManager.setLevel(this.level);
	};

	updateHealthBar() {
		this.scene.stateManager.setHealth(this.health);
	}

	updateGoldBar() {
		this.scene.stateManager.setGold(this.gold);
	}

	updateArmorBar() {
		this.scene.stateManager.setArmor(this.armor);
	}

	updateBoltsBar() {
		this.scene.stateManager.setBolts(this.bolts);
	}

	updateScullsBar() {
		this.scene.stateManager.setSculls(this.sculls);
	}

	/** Обновляем все меню */
	updateAllBars() {
		this.updateHealthBar();
		this.updateGoldBar();
		this.updateArmorBar();
		this.updateBoltsBar();
		this.updateScullsBar();
		this.updateLevelBar();
	}

	/** Проверяем нужно ли поднять уровень */
	checkLevelUp() {
		const currentLevel = this.level;
		const newLevel = getPlayerLevel(this.sculls);
		
		if (currentLevel === newLevel) {
			return;
		}

		this.level = newLevel;
		this.playSpawnAnimation();
		this.scene.events.emit(GameEvents.LEVEL_UP_PLAYER, newLevel);
		const {maxHealth, maxBolts, maxArmor, velocity} = PLAYER_LEVEL_PARAMS[newLevel];
		this.maxHealth = maxHealth;
		this.health = maxHealth;
		this.maxBolts = maxBolts;
		this.bolts = maxBolts;
		this.maxArmor = maxArmor;
		this.velocity = velocity;

		this.updateAllBars();
	}

	switchWeapon(weapon: WeaponVariations) {
		this.weaponVariation = weapon;
		this.weapon.changeWeapon(weapon);
	}

	turnWeapon() {
		this.weapon.turnWeapon();
	}

	playDeathAnimation(){
		this.player.playAnimation(PlayerAnimation.DEATH);
	}

	playGetHitAnimation(){
		this.player.playAnimation(PlayerAnimation.GET_HIT);
	}

	playSpawnAnimation(){
		this.player.playAnimation(PlayerAnimation.SPAWN);
	}

	/** Единая точка копирования параметров игрока из модели: используется и при создании, и при респавне */
	applyPlayerParams(playerObject: PlayerModel) {
		this.level = playerObject.level;
		this.health = playerObject.health;
		this.maxHealth = playerObject.maxHealth;
		this.gold = playerObject.gold;
		this.bolts = playerObject.bolts;
		this.maxBolts = playerObject.maxBolts;
		this.armor = playerObject.armor;
		this.maxArmor = playerObject.maxArmor;
		this.sculls = playerObject.sculls;
		// Скорость при движении игрока
		this.velocity = PLAYER_LEVEL_PARAMS[this.level].velocity;
	}

	healHealth(hearts: number) {
		const newHealth = this.health + hearts;

    	this.health = newHealth > this.maxHealth
			? this.maxHealth
			: newHealth;

        this.updateHealthBar();
	}

	loseBolts(count: number) {
		this.bolts -= count;
		this.updateBoltsBar();
	}

	loseGold(gold: number) {
		this.gold -= gold;
		this.updateGoldBar();
	}

	/** Одно вращение игрового автомата: списывает монеты и выдаёт приз */
	spinSlotMachine() {
		if (this.gold < SLOT_MACHINE_COST) {
			return;
		}

		this.loseGold(SLOT_MACHINE_COST);
		const {symbols, prize} = rollSlotMachine();

		if (prize === SlotMachinePrize.MONEY) {
			this.getGold(SLOT_MONEY_PRIZE);
		}

		if (prize === SlotMachinePrize.SCULLS) {
			this.getSculls(SLOT_SCULLS_PRIZE);
		}

		// За бафф выпадает случайный бафф из конфигурации
		const buff = prize === SlotMachinePrize.BUFF
			? getRandomBuffType()
			: null;

		if (buff) {
			this.scene.buffManager.applyBuff(buff);
		}

		// Показываем результат в попапе магазина
		this.scene.stateManager.setSlotResult({symbols, prize, buff});
	}

	loseArmor() {
		this.playSpawnAnimation();
		this.armor -= 1;
		this.updateArmorBar();
		this.helmet.updateHelmet();
	}

	loseHealth(damage: number) {
		// Бафф бессмертия: урон не проходит
		if (this.scene.buffManager.isActive(BuffType.IMMORTALITY)) {
			return;
		}

		this.damageCooldown = true;
		this.scene.time.delayedCall(1000, () => {
			this.damageCooldown = false;
		}, [], this);

		if (!this.armor) {
			this.health = this.health - damage;
			this.playGetHitAnimation();

			if (this.health < 0) {
				this.health = 0
			}

			this.updateHealthBar();

			if (!this.health) {
				this.setActive(false);
				// Тело выключено: коллайдеры больше не толкают труп игрока
				if (this.body) {
					// @ts-expect-error так как TS не понимает что это не StaticBody
					this.body.enable = false;
				}
				this.playDeathAnimation();
				// Чтобы успела отыграть анимация смерти
				this.scene.time.delayedCall(1000, () => {
					this.scene.stateManager.setGameOver();
				}, [], this);  
			}
		} else {
			this.loseArmor();
		}
    }

	getGold(gold: number) {
        this.gold += gold;
		this.updateGoldBar();
    }

	getBolts(bolts: number) {
		const newBolts = this.bolts + bolts;

    	this.bolts = newBolts > this.maxBolts
			? this.maxBolts
			: newBolts;

        this.updateBoltsBar();
	}

	getArmor(armor: number) {
		const newArmor = this.armor + armor;

    	this.armor = newArmor > this.maxArmor
			? this.maxArmor
			: newArmor;

        this.updateArmorBar();
		this.helmet.updateHelmet();
	}

	getSculls(sculls: number) {
		const newSculls = this.sculls + sculls;
    	this.sculls = newSculls;

        this.updateScullsBar();
		this.checkLevelUp();
	}

	update(cursors: Phaser.Types.Input.Keyboard.CursorKeys) {
		if (!this.health) {
			return;
		}
		// @ts-expect-error так как TS не понимает что это не StaticBody
		this.body?.setVelocity(0);

		// Активный бафф скорости действует поверх базовой скорости уровня
		const speedBonus = this.scene.buffManager.getStatBonus(BuffType.SPEED);
		// Итоговая скорость с учётом замедления на лужах
		const moveSpeed = getPuddleSpeed(this.x, this.y, this.velocity + speedBonus, this.scene.puddles);

		// Бафф невидимости: контейнер полупрозрачный вместе с шлемом и оружием
		this.setAlpha(
			this.scene.buffManager.isActive(BuffType.INVISIBILITY) ? PLAYER_INVISIBILITY_ALPHA : 1
		);

		// Какие кнопки направления зажаты сейчас
		const pressingLeft = cursors.left.isDown || this.buttonPressed[ButtonVariations.LEFT];
		const pressingRight = cursors.right.isDown || this.buttonPressed[ButtonVariations.RIGHT];
		const pressingUp = cursors.up.isDown || this.buttonPressed[ButtonVariations.UP];
		const pressingDown = cursors.down.isDown || this.buttonPressed[ButtonVariations.DOWN];

		// Дебаф «Дизориентация»: влево/вправо и вверх/вниз меняются местами
		const isDisoriented = this.scene.buffManager.isActive(BuffType.DISORIENTATION);
		const goLeft = isDisoriented ? pressingRight : pressingLeft;
		const goRight = isDisoriented ? pressingLeft : pressingRight;
		const goUp = isDisoriented ? pressingDown : pressingUp;
		const goDown = isDisoriented ? pressingUp : pressingDown;

		if (
			cursors.left.isUp
			&& cursors.right.isUp
			&& cursors.up.isUp
			&& cursors.down.isUp
			// Управление на мобилке
			&& !this.buttonPressed[ButtonVariations.LEFT]
			&& !this.buttonPressed[ButtonVariations.RIGHT]
			&& !this.buttonPressed[ButtonVariations.UP]
			&& !this.buttonPressed[ButtonVariations.DOWN]
		) {
			if (this.playerMoving) {
				this.playerMoving = false;
				this.player.stop();
			}
		} else {
			if (!this.playerMoving) {
				this.playerMoving = true;
				this.player.playAnimation(PlayerAnimation.MOVE);
			}
		}

		if (goLeft) {
			// @ts-expect-error так как TS не понимает что это не StaticBody
			this.body?.setVelocityX(-moveSpeed);
			this.currentDirection = MoveDirections.LEFT;
			this.viewDirection = MoveDirections.LEFT;
			this.player.flipX = true;
			this.helmet.flipX = true;
		} else if (goRight) {
			// @ts-expect-error так как TS не понимает что это не StaticBody
			this.body.setVelocityX(moveSpeed);
			this.currentDirection = MoveDirections.RIGHT;
			this.viewDirection = MoveDirections.RIGHT;
			this.player.flipX = false;
			this.helmet.flipX = false;
		}
		if (goUp) {
			// @ts-expect-error так как TS не понимает что это не StaticBody
			this.body.setVelocityY(-moveSpeed);
			this.currentDirection = this.viewDirection === MoveDirections.RIGHT
				? MoveDirections.RIGHT_UP
				: MoveDirections.LEFT_UP;
		} else if (goDown) {
			// @ts-expect-error так как TS не понимает что это не StaticBody
			this.body.setVelocityY(moveSpeed);
			this.currentDirection = this.viewDirection === MoveDirections.RIGHT
				? MoveDirections.RIGHT_DOWN
				: MoveDirections.LEFT_DOWN;
		}

		this.turnWeapon();

		// Разрешает игроку атаковать
 		if (
			(
				// Кнопка пробел на клавиатуре
				Phaser.Input.Keyboard.JustDown(cursors.space)
				// Кнопка атаки на тачскрине мобилке
				|| this.buttonPressed[ButtonVariations.ATTACK]
			)
			&& !this.playerAttacking
		) {
			// Если недостаточно патронов для выстрела, то не атакуем
			if (this.bolts < this.weapon.shotCost) {
				return;
			}

			// Тратим нужное для выстрела количество патронов
			if (this.weapon.shotCost) {
				this.loseBolts(this.weapon.shotCost);
			}

			this.weapon.setAttackMode();
			this.playerAttacking = true;
			this.scene.time.delayedCall(this.weapon.attackTime, () => {
				this.weapon.setDefaultMode();
				this.playerAttacking = false;
				this.weaponHit = false;
			}, [], this);
		}

		// Смена оружия
		if (Phaser.Input.Keyboard.JustDown(cursors.shift)) {
			const nextWeapon = this.weaponVariation === WeaponVariations.SWORD
				? WeaponVariations.FLAME_GUN
				: WeaponVariations.SWORD;
			this.switchWeapon(nextWeapon);
			this.scene.stateManager.setActiveWeapon(nextWeapon);
		}
	}  
}
