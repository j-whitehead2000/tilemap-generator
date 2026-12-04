namespace SpriteKind {
    export const Tester = SpriteKind.create()
    export const textSpriteKind = SpriteKind.create()
    export const Hint = SpriteKind.create()
    export const uiKind = SpriteKind.create()
}
function hintTextSprite() {
    sprites.destroyAllSpritesOfKind(SpriteKind.uiKind)
    hintCounterTextsprite = textsprite.create(" x " + convertToText(hintsLeft), 1, 3)
    hintCounterTextsprite.setKind(SpriteKind.uiKind)
    hintCounterTextsprite.setIcon(img`
. . . . . . . . . . . . . . . .
. . . . . f f f f f f . . . . .
. . . . f 5 5 5 5 5 5 f . . . .
. . . f 5 5 5 5 5 5 5 5 f . . .
. . f 5 5 5 5 5 5 5 5 5 5 f . .
. . f 5 5 5 5 5 5 5 5 5 5 f . .
. . f 5 5 5 5 5 5 5 5 5 5 f . .
. . f 5 5 5 4 4 4 4 5 5 5 f . .
. . f 5 5 4 5 5 5 5 4 5 5 f . .
. . . f 5 4 5 5 5 5 4 5 f . . .
. . . . f 5 4 5 5 4 5 f . . . .
. . . . f 5 4 5 5 4 5 f . . . .
. . . . . f f f f f f . . . . .
. . . . . f b b b b f . . . . .
. . . . . f f f f f f . . . . .
. . . . . . f f f f . . . . . .
`)
    hintCounterTextsprite.setBorder(1, 3)
    hintCounterTextsprite.setPosition(80, 9)
    hintCounterTextsprite.setFlag(SpriteFlag.Ghost, true)
    hintTextSpriteMoveWithPlayer()
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    touchedSomethingInvalid = true
})
function totallyCheating() {
    if (actuallyPlaying) {
        cheatPath = scene.aStar(Rico.tilemapLocation(), Sphere.tilemapLocation())
        scene.followPath(Rico, cheatPath, 99999999999)
    }
}
sprites.onOverlap(SpriteKind.Hint, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(sprite)
})
sprites.onOverlap(SpriteKind.uiKind, SpriteKind.Food, function (sprite, otherSprite) {
    hintTextSprite()
})
sprites.onOverlap(SpriteKind.uiKind, SpriteKind.Enemy, function (sprite, otherSprite) {
    hintTextSprite()
})
sprites.onOverlap(SpriteKind.Tester, SpriteKind.Food, function (sprite, otherSprite) {
    if (!(searchingForRico)) {
        sprites.destroy(sprite)
        for (let value of sprites.allOfKind(SpriteKind.Enemy)) {
            testerSprite = sprites.create(img`
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . d . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
`, SpriteKind.Tester)
            tiles.placeOnTile(testerSprite, value.tilemapLocation())
            scene.followPath(testerSprite, scene.aStar(value.tilemapLocation(),
                Rico.tilemapLocation()), 99999999999)
        }
        searchingForRico = true
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Hint)
    if (actuallyPlaying) {
        if (hintsLeft > 0) {
            hintsLeft += -1
            hintTextSprite()
            Arrow = sprites.create(img`
. . . . . . . . . . . . . . . .
. . . . . f f f f f f . . . . .
. . . . f 5 5 5 5 5 5 f . . . .
. . . f 5 5 5 5 5 5 5 5 f . . .
. . f 5 5 5 5 5 5 5 5 5 5 f . .
. . f 5 5 5 5 5 5 5 5 5 5 f . .
. . f 5 5 5 5 5 5 5 5 5 5 f . .
. . f 5 5 5 4 4 4 4 5 5 5 f . .
. . f 5 5 4 5 5 5 5 4 5 5 f . .
. . . f 5 4 5 5 5 5 4 5 f . . .
. . . . f 5 4 5 5 4 5 f . . . .
. . . . f 5 4 5 5 4 5 f . . . .
. . . . . f f f f f f . . . . .
. . . . . f b b b b f . . . . .
. . . . . f f f f f f . . . . .
. . . . . . f f f f . . . . . .
`, SpriteKind.Hint)
            tiles.placeOnTile(Arrow, Rico.tilemapLocation())
            Arrow.follow(Sphere, 500)
            Arrow.setFlag(SpriteFlag.GhostThroughWalls, true)
        }
    }
})
sprites.onOverlap(SpriteKind.Tester, SpriteKind.Player, function (sprite, otherSprite) {
    if (searchingForRico) {
        tilemapValid = true
        tilemapValid2 = true
        sprites.destroyAllSpritesOfKind(SpriteKind.Tester)
        searchingForRico = false
    }
})
controller.combos.attachCombo("UUDDLLRRAABB", function () {
    totallyCheating()
})
function generateTilemap() {
    actuallyPlaying = false
    animation.stopAnimation(animation.AnimationTypes.All, Rico)
    animation.runImageAnimation(
        Rico,
        [img`
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. . f e 2 f f f f f f 2 e f . .
. . f f f f e e e e f f f f . .
. f f e f b f 4 4 f b f e f f .
. f e e 4 1 f d d f 1 4 e e f .
. . f e e d d d d d d e e f . .
. . . f e e 4 4 4 4 e e f . . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . . . . f f f f f f . . . . .
. . . . . f f . . f f . . . . .
`, img`
. . . . . . . . . . . . . . . .
. . . . . . . f f . . . . . . .
. . 4 4 e . f e f f f f f . . .
. . 4 d 4 f e e e f e f f f . .
. . f f f e e 4 f f 2 e f f f .
f f 4 2 2 e d 1 b f f 2 e f f .
f f 4 2 2 4 d f f e f 2 e 2 f f
. f 5 2 2 4 d d 4 e f 2 e 2 2 f
. f 5 2 2 4 d d 4 e f 2 e 2 2 f
f f 4 2 2 4 d f f e f 2 e 2 f f
f f 4 2 2 e d 1 b f f 2 e f f .
. . f f f e e 4 f f 2 e f f f .
. . 4 d 4 f e e e f e e f f . .
. . 4 4 e . f e f f f f f . . .
. . . . . . . f f . . . . . . .
. . . . . . . . . . . . . . . .
`, img`
. . . . . f f . . f f . . . . .
. . . . . f f f f f f . . . . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . . f e e 4 4 4 4 e e f . . .
. . f e e d d d d d d e e f . .
. f e e 4 1 f d d f 1 4 e e f .
. f f e f b f 4 4 f b f e f f .
. . f f f f e e e e f f f f . .
. . f e 2 f f f f f f 2 e f . .
. . f e e 2 2 2 2 2 2 e f f . .
. . f f f e e e e e e f f f . .
. . . f f f 2 2 2 2 f f f . . .
. . . . f f f 2 2 f f f . . . .
. . . . . . f f f f . . . . . .
`, img`
. . . . . . . . . . . . . . . .
. . . . . . . f f . . . . . . .
. . . f f f f f e f . e 4 4 . .
. . f f e e f e e e f 4 d 4 . .
. f f f e 2 f f 4 e e f f f . .
. f f e 2 f f b 1 d e 2 2 4 f f
f f 2 e 2 f e f f d 4 2 2 4 f f
f 2 2 e 2 f e 4 d d 4 2 2 5 f .
f 2 2 e 2 f e 4 d d 4 2 2 5 f .
f f 2 e 2 f e f f d 4 2 2 4 f f
. f f e 2 f f b 1 d e 2 2 4 f f
. f f f e 2 f f 4 e e f f f . .
. . f f f e f e e e f 4 d 4 . .
. . . f f f f f e f . e 4 4 . .
. . . . . . . f f . . . . . . .
. . . . . . . . . . . . . . . .
`],
        100,
        true
    )
    if (info.life() == 3) {
        Lives = 3
    } else if (info.life() == 2) {
        Lives = 2
    } else if (info.life() == 1) {
        Lives = 1
    }
    info.setLife(0)
    info.showScore(false)
    sprites.destroyAllSpritesOfKind(SpriteKind.uiKind)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Tester)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    textSprite = textsprite.create("Generating Level...")
    textSprite.setPosition(80, 5)
    textSprite.setOutline(1, 15)
    textSprite.setKind(SpriteKind.textSpriteKind)
    if (tilesPerTilemap == 10) {
        tiles.setCurrentTilemap(tilemap`level1`)
    } else if (tilesPerTilemap == 25) {
        tiles.setCurrentTilemap(tilemap`level2`)
    } else if (tilesPerTilemap == 50) {
        tiles.setCurrentTilemap(tilemap`level3`)
    } else if (tilesPerTilemap == 100) {
        tiles.setCurrentTilemap(tilemap`level4`)
    } else {
        tiles.setCurrentTilemap(tilemap`level`)
    }
    tilemapValid = false
    tiles.placeOnTile(Rico, tiles.getTileLocation(0, 0))
    controller.moveSprite(Rico, 0, 0)
    tiles.setTileAt(tiles.getTileLocation(0, 0), assets.tile`myTile`)
    for (let value2 of tiles.getTilesByType(assets.tile`transparency16`)) {
        if (Math.percentChance(10)) {
            tiles.setTileAt(value2, assets.tile`myTile0`)
            tiles.setWallAt(value2, true)
        } else {
            tiles.setTileAt(value2, assets.tile`myTile`)
        }
    }
    for (let value1 of tiles.getTilesByType(assets.tile`transparency16`)) {
        tiles.setTileAt(value1, assets.tile`myTile`)
    }
    Sphere = sprites.create(img`
. . . . . . . . . . . . . . . .
. . . . . . 6 6 6 6 . . . . . .
. . . . 6 6 6 5 5 6 6 6 . . . .
. . . 7 7 7 7 6 6 6 6 6 6 . . .
. . 6 7 7 7 7 8 8 8 1 1 6 6 . .
. . 7 7 7 7 7 8 8 8 1 1 5 6 . .
. 6 7 7 7 7 8 8 8 8 8 5 5 6 6 .
. 6 7 7 7 8 8 8 6 6 6 6 5 6 6 .
. 6 6 7 7 8 8 6 6 6 6 6 6 6 6 .
. 6 8 7 7 8 8 6 6 6 6 6 6 6 6 .
. . 6 8 7 7 8 6 6 6 6 6 8 6 . .
. . 6 8 8 7 8 8 6 6 6 8 6 6 . .
. . . 6 8 8 8 8 8 8 8 8 6 . . .
. . . . 6 6 8 8 8 8 6 6 . . . .
. . . . . . 6 6 6 6 . . . . . .
. . . . . . . . . . . . . . . .
`, SpriteKind.Food)
    tiles.placeOnRandomTile(Sphere, assets.tile`myTile`)
    for (let index = 0; index < ghosts; index++) {
        enemySprite = sprites.create(img`
........................
........................
........................
........................
..........ffff..........
........ff1111ff........
.......fb111111bf.......
.......f11111111f.......
......fd11111111df......
......fd11111111df......
......fddd1111dddf......
......fbdbfddfbdbf......
......fcdcf11fcdcf......
.......fb111111bf.......
......fffcdb1bdffff.....
....fc111cbfbfc111cf....
....f1b1b1ffff1b1b1f....
....fbfbffffffbfbfbf....
.........ffffff.........
...........fff..........
........................
........................
........................
........................
`, SpriteKind.Enemy)
        tiles.placeOnRandomTile(enemySprite, assets.tile`myTile`)
    }
    testerSprite = sprites.create(img`
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . d . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
`, SpriteKind.Tester)
    tiles.placeOnTile(testerSprite, tiles.getTileLocation(0, 0))
    scene.followPath(testerSprite, scene.aStar(tiles.getTileLocation(0, 0),
        Sphere.tilemapLocation()), 99999999999)
    checkingForValidity = true
    hintTextSpriteMoveWithPlayer()
}
info.onLifeZero(function () {
    if (actuallyPlaying) {
        if (info.score() >= 5) {
            game.gameOver(true)
        } else {
            game.gameOver(false)
        }
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    if (actuallyPlaying) {
        info.changeScoreBy(1)
        hintsLeft += 1
        hintTextSprite()
        counter += -1
        if (counter <= 0) {
            ghosts += 1
            counter = 5
        }
        if (ogGameplay) {
            generateTilemap()
        } else {
            dontGenerateTilemap()
        }
    } else {
        generateTilemap()
    }
})
function hintTextSpriteMoveWithPlayer() {
    if (tilesPerTilemap == 10) {
        if (Rico.y >= 60 && Rico.y <= 100) {
            hintCounterTextsprite.y = Rico.y
            hintCounterTextsprite.y -= 51
        }
    } else if (tilesPerTilemap == 25) {
        if (Rico.x >= 80 && Rico.x <= 320) {
            hintCounterTextsprite.x = Rico.x
        }
        if (Rico.y >= 60 && Rico.y <= 340) {
            hintCounterTextsprite.y = Rico.y
            hintCounterTextsprite.y -= 51
        }
    } else if (tilesPerTilemap == 50) {
        if (Rico.x >= 80 && Rico.x <= 720) {
            hintCounterTextsprite.x = Rico.x
        }
        if (Rico.y >= 60 && Rico.y <= 740) {
            hintCounterTextsprite.y = Rico.y
            hintCounterTextsprite.y -= 51
        }
    } else if (tilesPerTilemap == 100) {
        if (Rico.x >= 80 && Rico.x <= 1520) {
            hintCounterTextsprite.x = Rico.x
        }
        if (Rico.y >= 60 && Rico.y <= 1540) {
            hintCounterTextsprite.y = Rico.y
            hintCounterTextsprite.y -= 51
        }
    } else {
        if (Rico.x >= 80 && Rico.x <= 3440) {
            hintCounterTextsprite.x = Rico.x
        }
        if (Rico.y >= 60 && Rico.y <= 3460) {
            hintCounterTextsprite.y = Rico.y
            hintCounterTextsprite.y -= 51
        }
    }
}
function dontGenerateTilemap() {
    actuallyPlaying = false
    animation.stopAnimation(animation.AnimationTypes.All, Rico)
    animation.runImageAnimation(
        Rico,
        [img`
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. . f e 2 f f f f f f 2 e f . .
. . f f f f e e e e f f f f . .
. f f e f b f 4 4 f b f e f f .
. f e e 4 1 f d d f 1 4 e e f .
. . f e e d d d d d d e e f . .
. . . f e e 4 4 4 4 e e f . . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . . . . f f f f f f . . . . .
. . . . . f f . . f f . . . . .
`, img`
. . . . . . . . . . . . . . . .
. . . . . . . f f . . . . . . .
. . 4 4 e . f e f f f f f . . .
. . 4 d 4 f e e e f e f f f . .
. . f f f e e 4 f f 2 e f f f .
f f 4 2 2 e d 1 b f f 2 e f f .
f f 4 2 2 4 d f f e f 2 e 2 f f
. f 5 2 2 4 d d 4 e f 2 e 2 2 f
. f 5 2 2 4 d d 4 e f 2 e 2 2 f
f f 4 2 2 4 d f f e f 2 e 2 f f
f f 4 2 2 e d 1 b f f 2 e f f .
. . f f f e e 4 f f 2 e f f f .
. . 4 d 4 f e e e f e e f f . .
. . 4 4 e . f e f f f f f . . .
. . . . . . . f f . . . . . . .
. . . . . . . . . . . . . . . .
`, img`
. . . . . f f . . f f . . . . .
. . . . . f f f f f f . . . . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . . f e e 4 4 4 4 e e f . . .
. . f e e d d d d d d e e f . .
. f e e 4 1 f d d f 1 4 e e f .
. f f e f b f 4 4 f b f e f f .
. . f f f f e e e e f f f f . .
. . f e 2 f f f f f f 2 e f . .
. . f e e 2 2 2 2 2 2 e f f . .
. . f f f e e e e e e f f f . .
. . . f f f 2 2 2 2 f f f . . .
. . . . f f f 2 2 f f f . . . .
. . . . . . f f f f . . . . . .
`, img`
. . . . . . . . . . . . . . . .
. . . . . . . f f . . . . . . .
. . . f f f f f e f . e 4 4 . .
. . f f e e f e e e f 4 d 4 . .
. f f f e 2 f f 4 e e f f f . .
. f f e 2 f f b 1 d e 2 2 4 f f
f f 2 e 2 f e f f d 4 2 2 4 f f
f 2 2 e 2 f e 4 d d 4 2 2 5 f .
f 2 2 e 2 f e 4 d d 4 2 2 5 f .
f f 2 e 2 f e f f d 4 2 2 4 f f
. f f e 2 f f b 1 d e 2 2 4 f f
. f f f e 2 f f 4 e e f f f . .
. . f f f e f e e e f 4 d 4 . .
. . . f f f f f e f . e 4 4 . .
. . . . . . . f f . . . . . . .
. . . . . . . . . . . . . . . .
`],
        100,
        true
    )
    if (info.life() == 3) {
        Lives = 3
    } else if (info.life() == 2) {
        Lives = 2
    } else if (info.life() == 1) {
        Lives = 1
    }
    info.setLife(0)
    info.showScore(false)
    sprites.destroyAllSpritesOfKind(SpriteKind.uiKind)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Tester)
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    sprites.destroyAllSpritesOfKind(SpriteKind.textSpriteKind)
    textSprite2 = textsprite.create("Randomizing Sprites...")
    textSprite2.setPosition(scene.cameraProperty(CameraProperty.X),
        (scene.cameraProperty(CameraProperty.Y) - 55))
    textSprite2.setOutline(1, 15)
    textSprite2.setKind(SpriteKind.textSpriteKind)
    controller.moveSprite(Rico, 0, 0)
    tilemapValid2 = false
    Sphere = sprites.create(img`
. . . . . . . . . . . . . . . .
. . . . . . 6 6 6 6 . . . . . .
. . . . 6 6 6 5 5 6 6 6 . . . .
. . . 7 7 7 7 6 6 6 6 6 6 . . .
. . 6 7 7 7 7 8 8 8 1 1 6 6 . .
. . 7 7 7 7 7 8 8 8 1 1 5 6 . .
. 6 7 7 7 7 8 8 8 8 8 5 5 6 6 .
. 6 7 7 7 8 8 8 6 6 6 6 5 6 6 .
. 6 6 7 7 8 8 6 6 6 6 6 6 6 6 .
. 6 8 7 7 8 8 6 6 6 6 6 6 6 6 .
. . 6 8 7 7 8 6 6 6 6 6 8 6 . .
. . 6 8 8 7 8 8 6 6 6 8 6 6 . .
. . . 6 8 8 8 8 8 8 8 8 6 . . .
. . . . 6 6 8 8 8 8 6 6 . . . .
. . . . . . 6 6 6 6 . . . . . .
. . . . . . . . . . . . . . . .
`, SpriteKind.Food)
    tiles.placeOnRandomTile(Sphere, assets.tile`myTile`)
    for (let index = 0; index < ghosts; index++) {
        enemySprite = sprites.create(img`
........................
........................
........................
........................
..........ffff..........
........ff1111ff........
.......fb111111bf.......
.......f11111111f.......
......fd11111111df......
......fd11111111df......
......fddd1111dddf......
......fbdbfddfbdbf......
......fcdcf11fcdcf......
.......fb111111bf.......
......fffcdb1bdffff.....
....fc111cbfbfc111cf....
....f1b1b1ffff1b1b1f....
....fbfbffffffbfbfbf....
.........ffffff.........
...........fff..........
........................
........................
........................
........................
`, SpriteKind.Enemy)
        tiles.placeOnRandomTile(enemySprite, assets.tile`myTile`)
    }
    testerSprite = sprites.create(img`
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . d . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
`, SpriteKind.Tester)
    tiles.placeOnTile(testerSprite, Rico.tilemapLocation())
    scene.followPath(testerSprite, scene.aStar(Rico.tilemapLocation(),
        Sphere.tilemapLocation()), 99999999999)
    checkingForValidity = true
    hintTextSpriteMoveWithPlayer()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    if (actuallyPlaying) {
        if (!(invincible)) {
            info.changeLifeBy(-1)
            invincible = true
            animation.stopAnimation(animation.AnimationTypes.All, sprite)
            animation.runImageAnimation(
                sprite,
                [img`
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. . f e 2 f f f f f f 2 e f . .
. . f f f f e e e e f f f f . .
. f f e f b f 4 4 f b f e f f .
. f e e 4 1 f d d f 1 4 e e f .
. . f e e d d d d d d e e f . .
. . . f e e 4 4 4 4 e e f . . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . . . . f f f f f f . . . . .
. . . . . f f . . f f . . . . .
`, img`
. . . . . . f f f f . . . . . .
. . . . f f f . . f f f . . . .
. . . f f f . . . . f f f . . .
. . f f f . . . . . . f f f . .
. . f f . . . . . . . . . f . .
. . f . . f f f f f f . . f . .
. . f f f f . . . . f f f f . .
. f f . f . . . . . . f . f f .
. f . . . . . . . . . . . . f .
. . f . . . . . . . . . . f . .
. . . f . . . . . . . . f . . .
. . . . f . . . . . . f . . . .
. . . . f . . . . . . f . . . .
. . . . f . . . . . . f . . . .
. . . . . f f f f f f . . . . .
. . . . . f f . . f f . . . . .
`],
                100,
                true
            )
            timer.after(1600, function () {
                invincible = false
                animation.stopAnimation(animation.AnimationTypes.All, sprite)
                animation.runImageAnimation(
                    sprite,
                    [img`
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. . f e 2 f f f f f f 2 e f . .
. . f f f f e e e e f f f f . .
. f f e f b f 4 4 f b f e f f .
. f e e 4 1 f d d f 1 4 e e f .
. . f e e d d d d d d e e f . .
. . . f e e 4 4 4 4 e e f . . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . . . . f f f f f f . . . . .
. . . . . f f . . f f . . . . .
`, img`
. . . . . . . . . . . . . . . .
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. f f e 2 f f f f f f 2 e f f .
. f f f f f e e e e f f f f f .
. . f e f b f 4 4 f b f e f . .
. . f e 4 1 f d d f 1 4 e f . .
. . . f e 4 d d d d 4 e f e . .
. . f e f 2 2 2 2 e d d 4 e . .
. . e 4 f 2 2 2 2 e d d e . . .
. . . . f 4 4 5 5 f e e . . . .
. . . . f f f f f f f . . . . .
. . . . f f f . . . . . . . . .
`, img`
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. . f e 2 f f f f f f 2 e f . .
. . f f f f e e e e f f f f . .
. f f e f b f 4 4 f b f e f f .
. f e e 4 1 f d d f 1 4 e e f .
. . f e e d d d d d d e e f . .
. . . f e e 4 4 4 4 e e f . . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . . . . f f f f f f . . . . .
. . . . . f f . . f f . . . . .
`, img`
. . . . . . . . . . . . . . . .
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f e e 2 2 2 2 2 2 e f f . .
. f f e 2 f f f f f f 2 e f f .
. f f f f f e e e e f f f f f .
. . f e f b f 4 4 f b f e f . .
. . f e 4 1 f d d f 1 4 e f . .
. . e f e 4 d d d d 4 e f . . .
. . e 4 d d e 2 2 2 2 f e f . .
. . . e d d e 2 2 2 2 f 4 e . .
. . . . e e f 5 5 4 4 f . . . .
. . . . . f f f f f f f . . . .
. . . . . . . . . f f f . . . .
`],
                    90,
                    true
                )
            })
        }
    } else {
        touchedSomethingInvalid = true
    }
})
let testSpritesY = 0
let testSpritesX = 0
let verifyingLevel = false
let invincible = false
let textSprite2: TextSprite = null
let enemySprite: Sprite = null
let textSprite: TextSprite = null
let Lives = 0
let tilemapValid2 = false
let tilemapValid = false
let Arrow: Sprite = null
let testerSprite: Sprite = null
let searchingForRico = false
let Sphere: Sprite = null
let cheatPath: tiles.Location[] = []
let actuallyPlaying = false
let touchedSomethingInvalid = false
let Rico: Sprite = null
let myMenu2: Sprite = null
let ogGameplay = false
let myMenu: Sprite = null
let checkingForValidity = false
let tilesPerTilemap = 0
let counter = 0
let ghosts = 0
let hintsLeft = 0
let hintCounterTextsprite: TextSprite = null
hintsLeft = 1
ghosts = 1
counter = 4
tilesPerTilemap = 50
checkingForValidity = false
let inMenus = true
game.showLongText("Are you new here?", DialogLayout.Top)
let myMenu0 = miniMenu.createMenu(
    miniMenu.createMenuItem("Yes"),
    miniMenu.createMenuItem("No")
)
miniMenu.onButtonPressed(myMenu0, miniMenu.Button.A, function (selection, selectedIndex) {
    miniMenu.close(myMenu0)
    if (selectedIndex == 0) {
        game.showLongText("Great! ", DialogLayout.Top)
        game.showLongText("This is a simple runner game. You use wasd or the arrow keys to move.If you're stuck on a RANDOMLY GENERATED level, you can use the A button (keyboard spacebar) to use a hint.You get 1 hint at the end of each level, and there's a counter on the top center.You also can see your lives and current level on the top!", DialogLayout.Full)
    }
    game.showLongText("On the end of each level would you rather have the game:",
        DialogLayout.Top)
    myMenu = miniMenu.createMenu(
        miniMenu.createMenuItem("Randomize Entire Tilemap"),
        miniMenu.createMenuItem("Randomize Sprites")
    )
    miniMenu.onButtonPressed(myMenu, miniMenu.Button.A, function (selection, selectedIndex) {
        if (selectedIndex == 0) {
            ogGameplay = true
        } else {
            ogGameplay = false
        }
        miniMenu.close(myMenu)
        myMenu2 = miniMenu.createMenu(
            miniMenu.createMenuItem("Easiest (10 x 10)"),
            miniMenu.createMenuItem("Easy (25 x 25)"),
            miniMenu.createMenuItem("Medium (50 x 50)"),
            miniMenu.createMenuItem("Hard (100 x 100)"),
            miniMenu.createMenuItem("Impossible (220 x 220)")
        )
        miniMenu.onButtonPressed(myMenu2, miniMenu.Button.A, function (selection,
            selectedIndex) {
            if (selectedIndex == 0) {
                tilesPerTilemap = 10
            } else if (selectedIndex == 1) {
                tilesPerTilemap = 25
            } else if (selectedIndex == 2) {
                tilesPerTilemap = 50
            } else if (selectedIndex == 3) {
                tilesPerTilemap = 100
            } else {
                tilesPerTilemap = 220
            }
            miniMenu.close(myMenu2)
            Rico = sprites.create(img`
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. . f e 2 f f f f f f 2 e f . .
. . f f f f e e e e f f f f . .
. f f e f b f 4 4 f b f e f f .
. f e e 4 1 f d d f 1 4 e e f .
. . f e e d d d d d d e e f . .
. . . f e e 4 4 4 4 e e f . . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . . . . f f f f f f . . . . .
. . . . . f f . . f f . . . . .
`, SpriteKind.Player)
            Rico.setStayInScreen(true)
            scene.cameraFollowSprite(Rico)
            info.setLife(3)
            info.setScore(1)
            game.setGameOverMessage(true, "You Win!")
            game.setGameOverEffect(true, effects.smiles)
            game.setGameOverMessage(false, "You Lose...")
            game.setGameOverEffect(false, effects.dissolve)
            inMenus = false
            hintTextSprite()
            generateTilemap()
        })
    })
})
game.onUpdate(function () {
    if (checkingForValidity) {
        if ((tilemapValid && !(touchedSomethingInvalid)) || (tilemapValid2 &&
            !(touchedSomethingInvalid))) {
            info.setLife(Lives)
            info.showScore(true)
            hintTextSprite()
            actuallyPlaying = true
            tilemapValid = false
            verifyingLevel = false
            checkingForValidity = false
            sprites.destroyAllSpritesOfKind(SpriteKind.textSpriteKind)
            controller.moveSprite(Rico, 150, 150)
            animation.runImageAnimation(
                Rico,
                [img`
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. . f e 2 f f f f f f 2 e f . .
. . f f f f e e e e f f f f . .
. f f e f b f 4 4 f b f e f f .
. f e e 4 1 f d d f 1 4 e e f .
. . f e e d d d d d d e e f . .
. . . f e e 4 4 4 4 e e f . . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . . . . f f f f f f . . . . .
. . . . . f f . . f f . . . . .
`, img`
. . . . . . . . . . . . . . . .
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. f f e 2 f f f f f f 2 e f f .
. f f f f f e e e e f f f f f .
. . f e f b f 4 4 f b f e f . .
. . f e 4 1 f d d f 1 4 e f . .
. . . f e 4 d d d d 4 e f e . .
. . f e f 2 2 2 2 e d d 4 e . .
. . e 4 f 2 2 2 2 e d d e . . .
. . . . f 4 4 5 5 f e e . . . .
. . . . f f f f f f f . . . . .
. . . . f f f . . . . . . . . .
`, img`
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f f e 2 2 2 2 2 2 e e f . .
. . f e 2 f f f f f f 2 e f . .
. . f f f f e e e e f f f f . .
. f f e f b f 4 4 f b f e f f .
. f e e 4 1 f d d f 1 4 e e f .
. . f e e d d d d d d e e f . .
. . . f e e 4 4 4 4 e e f . . .
. . e 4 f 2 2 2 2 2 2 f 4 e . .
. . 4 d f 2 2 2 2 2 2 f d 4 . .
. . 4 4 f 4 4 5 5 4 4 f 4 4 . .
. . . . . f f f f f f . . . . .
. . . . . f f . . f f . . . . .
`, img`
. . . . . . . . . . . . . . . .
. . . . . . f f f f . . . . . .
. . . . f f f 2 2 f f f . . . .
. . . f f f 2 2 2 2 f f f . . .
. . f f f e e e e e e f f f . .
. . f e e 2 2 2 2 2 2 e f f . .
. f f e 2 f f f f f f 2 e f f .
. f f f f f e e e e f f f f f .
. . f e f b f 4 4 f b f e f . .
. . f e 4 1 f d d f 1 4 e f . .
. . e f e 4 d d d d 4 e f . . .
. . e 4 d d e 2 2 2 2 f e f . .
. . . e d d e 2 2 2 2 f 4 e . .
. . . . e e f 5 5 4 4 f . . . .
. . . . . f f f f f f f . . . .
. . . . . . . . . f f f . . . .
`],
                90,
                true
            )
        } else {
            checkingForValidity = false
            hintTextSpriteMoveWithPlayer()
            for (let value of sprites.allOfKind(SpriteKind.Tester)) {
                testSpritesX = value.x
                testSpritesY = value.y
                timer.after(100, function () {
                    if (testSpritesX == value.x && testSpritesY == value.y || touchedSomethingInvalid) {
                        sprites.destroy(textSprite)
                        sprites.destroy(value)
                        touchedSomethingInvalid = false
                        if (ogGameplay) {
                            generateTilemap()
                        } else {
                            dontGenerateTilemap()
                        }
                    }
                    checkingForValidity = true
                })
            }
        }
    }
})
game.onUpdate(function () {
    if (!(inMenus)) {
        hintTextSpriteMoveWithPlayer()
    }
})
game.onUpdateInterval(500, function () {
    if (actuallyPlaying) {
        for (let value3 of sprites.allOfKind(SpriteKind.Enemy)) {
            scene.followPath(value3, scene.aStar(value3.tilemapLocation(), Rico.tilemapLocation()),
                130)
        }
    }
})