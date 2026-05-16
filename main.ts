input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 100; index++) {
        basic.showIcon(IconNames.Heart)
        basic.showIcon(IconNames.SmallHeart)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showString("LOVE YOU!")
})
