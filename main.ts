pins.setPull(DigitalPin.P2, PinPullMode.PullUp)
basic.forever(function () {
    basic.showNumber(pins.analogReadPin(AnalogReadWritePin.P2))
})
