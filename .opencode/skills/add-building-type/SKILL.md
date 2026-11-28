---
name: add-building-type
description: Инструкция по добавлению нового здания в игру PassDefect. Использовать когда пользователь просит добавить новое здание/постройку (таверна, кузница, портал и т.п.), вход по клавише E или тапу, подсветку/подсказку над зданием или скрытие объектов карты под постройкой.
---

# Добавление нового здания

Механизм построек универсален: `Building` (`src/engine/classes/Building/`) — базовый класс с конфигом, активным кадром, подсказкой и виртуальным `interact()`; `BuildingsManager` (`src/engine/managers/BuildingsManager/`) спавнит постройки подальше от краёв карты и спавнеров и определяет пересечения (подсветка, скрытие объектов под постройкой). Новое здание — это свои ассеты, класс с конфигом и одна строка спавна. Эталон — магазин `src/engine/classes/Shop/`.

## 1. Ассеты

- В `src/engine/assets/objects/` положи пару `<building>.png` + `<building>.json` (TexturePacker-атлас). Имя файла = ключ — атлас подхватит `index.ts` этой папки автоматически, править его не нужно.
- В атласе ровно ДВА кадра одинакового размера: `<building>` (обычный) и `<building>-active` (подсветка, когда игрок на территории), anchor `0.5/0.5`.
- КРИТИЧНО: рисунок здания в обоих кадрах должен стоять на одних и тех же строках (одинаковая вертикальная привязка контента внутри кадра). Origin `0.5` центрирует прямоугольник кадра, поэтому если контент смещён (например, активный вариант нарисован выше или кадр вырезан из атласа с другим `y`), картинка будет «прыгать» при переключении кадров. Свечение/обводка вокруг здания в active-кадре — нормально.
- Размеры кадра из атласа понадобятся для констант конфига (шаг 3).

## 2. Enums (`src/engine/enums/index.ts`)

- Добавь значение в `AtlasesKeys` (например, `TAVERN = 'tavern'`).
- Добавь отдельный enum вариаций кадров по образцу `ShopVariations`:
  ```ts
  export enum TavernVariations {
      NORMAL = 'tavern',
      ACTIVE = 'tavern-active'
  }
  ```

## 3. Класс (`src/engine/classes/Tavern/`)

- `constants.ts`:
  - `TAVERN_INITIAL_SCALE`, `TAVERN_FRAME_WIDTH` / `TAVERN_FRAME_HEIGHT` (размер кадра из атласа: влияет на расчёт позиции и отступа при спавне), `TAVERN_EDGE_MARGIN` (минимальный отступ от краёв карты).
  - `TAVERN_CONFIG` — `as const satisfies BuildingConfig`: `atlasKey`, `normalFrame`, `activeFrame`, `scale`, `depth: Z_INDEXES.buildings`, опционально `hintText` (паттерн магазина: `isTouchDevice() ? 'Войти' : 'Войти - E'`; без `hintText` подсказка не создаётся).
  - `TAVERN_SPAWN_OPTIONS` — `as const satisfies BuildingSpawnOptions`: `frameWidth`, `frameHeight`, `scale`, `edgeMargin`.
- `types.ts`: `export type TavernProps = {scene: MainScene; x: number; y: number};`
- `Tavern.ts`:
  ```ts
  export class Tavern extends Building {
      constructor({scene, x, y}: TavernProps) {
          super({scene, x, y, config: TAVERN_CONFIG});
      }

      /** Вызывается по клавише E и по тапу на подсказку */
      interact(): void {
          // поведение входа, например: this.scene.store.dispatch(openTavern());
      }
  }
  ```
- `index.ts`: `export {Tavern} from './Tavern'; export * from './constants';`

## 4. Загрузка атласа (`BootScene.loadAtlas`)

- Добавь в `src/engine/scenes/BootScene.ts` по образцу `AtlasesKeys.SHOP`:
  ```ts
  this.load.atlas(
      AtlasesKeys.TAVERN,
      OBJECTS_ATLASES[AtlasesKeys.TAVERN].imgUrl,
      OBJECTS_ATLASES[AtlasesKeys.TAVERN].jsonUrl
  );
  ```

## 5. Спавн (`GameManager.spawnBuildings`)

- Добавь вызов в `src/engine/managers/GameManager/index.ts`:
  ```ts
  this.buildingsManager.spawn(
      (x, y) => new Tavern({scene: this.scene, x, y}),
      {
          ...TAVERN_SPAWN_OPTIONS,
          // Постройка не должна перекрывать спавнеры игрока, сундуков и монстров
          avoidObjects: Object.values(this.spawnersImages)
      }
  );
  ```
- Если позиция пересекается со спавнерами, она перебрасывается (до `BUILDING_MAX_SPAWN_ATTEMPTS = 20` попыток, потом ставится на последнюю).
- Порядок в `setup()` менять не нужно: `parseMapData → spawnBuildings → drawMapObjects` — постройки создаются до декораций, поэтому объекты карты под ними не рисуются (удаляются при пересечении с footprint).

## 6. Поведение входа и попап (если зданию нужен UI)

- Новый флаг/экшены в redux-слайсе по образцу `isShopOpen` / `openShop` / `closeShop` (`src/reducers/slices/game/`): guard на `isGameOver`, сброс флага в `clearGameFlags`.
- `ControlsScene`: по `Esc` закрывать новый попап (по образцу `closeShop`).
- React-попап: `src/components/Interface/<Building>Overlay/{index.tsx, styles.ts}` по образцу `ShopOverlay`; крестик — переиспользуемый `CloseButton` из `src/components/ui-kit`.
- Скрыть `GameStateOverlay`, когда попап открыт (как при `isShopOpen`).

## 7. Что менять НЕ нужно

- `Building` — базовый класс уже умеет: масштаб, depth, переключение active-кадра, подсказку (создание, скрытие, тап), `getFootprint()` и очистку текста в `destroy()`.
- `BuildingsManager` — спавн с избеганием спавнеров, `getBuildingAt()` / `isUnderAnyBuilding()` (подсветка и скрытие объектов под постройкой).
- `MainScene.updateBuildingsInteraction()` — универсальна: активный кадр включается только у здания, с которым пересекается игрок; `E` вызывает `activeBuilding.interact()`.
- Слои `Z_INDEXES.buildings` (4) и `Z_INDEXES.buildingHint` (7) уже зарезервированы.
- Скрытие объектов карты под постройкой и подсветка работают автоматически после строки спавна.

## 8. Проверка

- `npm run lint`, `npm run build`, `npm test -- --runInBand`.
- Ручная проверка в `npm run dev`:
  - здание спавнится не у краёв карты и не поверх спавнеров; под ним нет объектов карты;
  - при входе игрока включается active-кадр БЕЗ прыжка картинки и появляется подсказка; при выходе всё гаснет;
  - `E` на десктопе и тап по подсказке на мобилке вызывают `interact()`; текст подсказки «Войти» на таче и «Войти - E» на десктопе;
  - если есть попап: пауза при открытии, закрытие крестиком и по `Esc`, корректное поведение при гейм-овере.
