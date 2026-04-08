// Manual reset button just in case
input.onButtonPressed(Button.A, function () {
    count = 0
    basic.showNumber(count)
})
let count = 0
basic.showNumber(count)
basic.forever(function () {
    // 1. Detect Motion
    if (input.isGesture(Gesture.Shake)) {
        count += 1
        // 2. Reset logic: If count goes over 100, go back to 0
        if (count > 100) {
            count = 0
        }
        // 3. Display the current number
        basic.showNumber(count)
    }
})
