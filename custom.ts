enum Choice {
    C,
    D
}

//% weight=100 color=#ff69b4 icon="\u26a1" 
//% groups="['Conveyor belt', 'Screen']"
namespace convoyeur {

    //lit état BP au démarrage (==1) 
    let boutonPrecedentC = pins.digitalReadPin(DigitalPin.P13)
    let boutonPrecedentD = pins.digitalReadPin(DigitalPin.P14)
    //initialise le moteur OFF 
    let moteurON = false

    // initialise les résistances pull-up pour les BP 
    export function init() {
        pins.setPull(DigitalPin.P13, PinPullMode.PullUp) // bouton C
        pins.setPull(DigitalPin.P14, PinPullMode.PullUp) // bouton D
    }

    //% block="motor ON/OFF on %choice at %speed"
    //% group='Conveyor belt'
    export function button(choice: Choice, speed: number) {

        if (choice == Choice.C) {
            let boutonActuel = pins.digitalReadPin(DigitalPin.P13)
            // détection premier appui (transition 0 → 1) 
            if (boutonPrecedentC == 1 && boutonActuel == 0) {
                moteurON = !moteurON
                if (moteurON) {
                    pins.digitalWritePin(DigitalPin.P15, 1) //active le moteur (=ON) 
                    pins.digitalWritePin(DigitalPin.P16, 0)
                    //détection second appui 
                } else {
                    pins.digitalWritePin(DigitalPin.P15, 0) //désactive le moteur (=OFF) 
                    pins.digitalWritePin(DigitalPin.P16, 0)
                }
            }
            boutonPrecedentC = boutonActuel //garde en mémoire la valeur du dernier appui 
        }

        if (choice == Choice.D) {
            let boutonActuel = pins.digitalReadPin(DigitalPin.P14)
            if (boutonPrecedentD == 1 && boutonActuel == 0) {
                moteurON = !moteurON
                if (moteurON) {
                    pins.digitalWritePin(DigitalPin.P15, 1)
                    pins.digitalWritePin(DigitalPin.P16, 0)
                } else {
                    pins.digitalWritePin(DigitalPin.P15, 0)
                    pins.digitalWritePin(DigitalPin.P16, 0)
                }
            }
            boutonPrecedentD = boutonActuel
        }

    }

    //% block set speed at %speed 
    //% group='Conveyor belt'
    //% speed.min=0 speed.max=100 speed.defl=50 
    export function setSpeed(speed: number) {
        return speed*1023/100;
    }

    //%block stop motor 
    //% group='Conveyor belt'
    export function stopMotor() {
        pins.digitalWritePin(DigitalPin.P15, 0)
        pins.digitalWritePin(DigitalPin.P16, 0) 
    }

    //%block start motor 
    //% group='Conveyor belt' 
    export function startMotor() {
        pins.digitalWritePin(DigitalPin.P15, 1)
        pins.digitalWritePin(DigitalPin.P16, 0)
    }
}