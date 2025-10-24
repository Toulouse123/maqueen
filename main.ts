let IR_waarde = 0
let vooruit = 10
let achteruit = 39
let links = 109
let rechs = 221
let stop = 47
basic.forever(function () {
    if (IR_waarde == vooruit) {
        basic.showLeds(`
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            `)
    }
    if (IR_waarde == achteruit) {
        basic.showLeds(`
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            `)
    }
    if (IR_waarde == links) {
        basic.showLeds(`
            . # # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            `)
    }
    if (IR_waarde == rechs) {
        basic.showLeds(`
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            `)
    }
    if (IR_waarde == stop) {
        basic.showLeds(`
            . . . . .
            . # # # .
            . # . # .
            . # # # .
            . . . . .
            `)
    }
})
basic.forever(function () {
    IR_waarde = IR.IR_read()
})
