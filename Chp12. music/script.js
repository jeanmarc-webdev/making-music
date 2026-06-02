let play = document.querySelector("#play");
let playing = document.querySelector("#playing");
play.addEventListener("click", () => {
// Hide this button
play.style = "display: none";
playing.style = " ";

Tone.start();

// Converts a string to an array of notes or null.
// Dots in the string become nulls in the array and are silent.
function mkSequence(pattern) {
    return pattern.split("").map(value => {
        if (value == ".") {
            return null;
        }   else {
            return value;
        }
    });
}

let drumPattern = {
    kick: "x..xx...",
    snare: "..x...x.",
    hitHat: "xxxxxxxxx",
};

let reverb = new Tone.Reverb({
    decay: 1,
    wet: 0.4
}).toDestination();

let hiHatFilter = new Tone.Filter(15000, "bandpass").connect(reverb);

let hihat = new Tone.NoiseSynth({
    envelope: {
        attack: 0.001, decay: 0.1, sustain:0, release:0
    }, 
    volume: -6
}).connect(hiHatFilter);

new Tone.Sequence(time => {
    hihat.triggerAttackRelease("16n", time);
    },mkSequence(drumPattern.hitHat), "8n").start("0:0:0").stop("4:0:0");

class Snare {
    constructor() {
        this.noiseFilter = new Tone.Filter(5000, "bandpass").connect(reverb);
        this.noiseSynth = new Tone.NoiseSynth({
            envelope: {
                attack: 0.001, decay: 0.1, sustain: 0, release: 0 
            },
            volume: -12
        }).connect(this.noiseFilter);

        this.synth = new Tone.Synth({
            envelope: {
                attack: 0.0001, decay: 0.1, sustain: 0, release:0
            },
            Oscillator: {type: "sine"},
            volume: -12
        }).connect(reverb);
    }
    triggerAttackRelease(duration, when) {
        this.noiseSynth.triggerAttackRelease(duration, when);
        this.synth.triggerAttackRelease("G3", duration, when);
    }
}
let snare = new Snare();

new Tone.Sequence(time => {
    snare.triggerAttackRelease("16n", time);
}, mkSequence(drumPattern.snare),"8n").start("0:0:0").stop("4:0:0");

let kick = new Tone.MembraneSynth({
    pitchDecay: 0.02,
    octaves: 6,
    volume: -9
}).connect(reverb);

new Tone.Sequence(time => {
    kick.triggerAttackRelease(50, "16n", time);
}, mkSequence(drumPattern.kick),"8n").start("0:0:0").stop("4:0:0");

Tone.Transport.start();
});