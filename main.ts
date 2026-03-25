basic.showLeds(`
    . . # # #
    . . # . .
    . . # . .
    # # # . .
    # # # . .
    `)
basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0) && (input.pinIsPressed(TouchPin.P1) && input.pinIsPressed(TouchPin.P2))) {
        music.play(music.tonePlayable(494, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.showString("B")
    } else {
        if (input.pinIsPressed(TouchPin.P1) && input.pinIsPressed(TouchPin.P2)) {
            music.play(music.tonePlayable(440, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
            basic.showString("A")
        } else {
            if (input.pinIsPressed(TouchPin.P0) && input.pinIsPressed(TouchPin.P2)) {
                music.play(music.tonePlayable(392, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
                basic.showString("G")
            } else {
                if (input.pinIsPressed(TouchPin.P0) && input.pinIsPressed(TouchPin.P1)) {
                    music.play(music.tonePlayable(349, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
                    basic.showString("F")
                } else {
                    if (input.pinIsPressed(TouchPin.P2)) {
                        music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
                        basic.showString("E")
                    } else {
                        if (input.pinIsPressed(TouchPin.P1)) {
                            music.play(music.tonePlayable(294, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
                            basic.showString("D")
                        } else {
                            if (input.pinIsPressed(TouchPin.P0)) {
                                music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
                                basic.showString("C")
                            }
                        }
                    }
                }
            }
        }
    }
})
