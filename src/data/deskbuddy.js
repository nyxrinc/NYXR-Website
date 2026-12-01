// NYXR DeskBuddy (NYXR 5.2, "Officially Frontier"). Numbers are from the real board on home Wi-Fi, 1 Dec 2026.
export const deskbuddy = {
  steps: [
    { title: 'Hold F8', text: 'Anywhere on your PC. DeskBuddy’s blue light turns on and its own microphone starts listening. No button on the device to reach for.' },
    { title: 'Talk, then let go', text: 'Your voice streams to NYXR on your PC over Wi-Fi while you speak, so nothing waits for a file to finish.' },
    { title: 'NYXR does it', text: 'The same NYXR as when you type: instant commands, your chats, reminders, computer use. Anything risky still asks on screen first.' },
    { title: 'DeskBuddy answers', text: 'The reply plays from DeskBuddy’s speaker. With exclusive voice routing on, every reply and reminder NYXR speaks goes there too.' },
  ],
  highlights: [
    { icon: 'voice', title: 'Hold F8 to talk', text: 'Push-to-talk from your keyboard, in any app. The board’s BOOT button works too, as a backup.' },
    { icon: 'spark', title: 'One-click setup', text: 'Plug it in, type your Wi-Fi, click Install on DeskBuddy. NYXR writes the firmware, checks every byte and waits until it is connected.' },
    { icon: 'route', title: 'Finds your PC by itself', text: 'New Wi-Fi or a phone hotspot? DeskBuddy asks the network where NYXR is and remembers it. No re-flashing.' },
    { icon: 'shield', title: 'Private by design', text: 'It talks only to NYXR on your own network, with a pairing token. Other devices on a hotspot can’t use it.' },
    { icon: 'timeline', title: 'Checks its own health', text: 'After every reply DeskBuddy reports how smoothly it played. Settings shows it, and a USB check finds problems in seconds.' },
    { icon: 'sliders', title: 'Tuned for a tiny speaker', text: 'Volume lives in NYXR’s Settings with a Hear it button, so the 3 W speaker stays clear on USB power.' },
  ],
  measured: [
    ['10 s', 'from power-on to connected: Wi-Fi in 2 s, then NYXR found'],
    ['1.8 s', '“What time is it?”: from your voice reaching NYXR to the spoken answer ready'],
    ['3.0 s in 3.1 s', 'of speech played on the board, smoothly'],
    ['65 ms', 'longest wait for the network while speaking'],
    ['16 kHz', 'audio both ways, 16-bit mono'],
    ['0 taps', 'on the device: F8 on your keyboard does it all'],
  ],
  measuredNote:
    'Measured on our own DeskBuddy on home Wi-Fi. Questions that need the AI take longer (about 5–9 s), because the AI is thinking, not DeskBuddy.',
  parts: [
    ['ESP32 DevKit (WROOM-32, 38-pin)', 'The brain. Runs MicroPython 1.29.'],
    ['INMP441 microphone', 'Digital I2S mic, 16 kHz.'],
    ['MAX98357A amplifier', 'Digital I2S amp, powered from 5 V USB.'],
    ['4 Ω, 3 W speaker', 'Small and loud enough for a desk.'],
    ['USB cable (data, not charge-only)', 'Power, and the one-time install.'],
  ],
  wiring: [
    ['INMP441', 'SCK', 'GPIO 26'],
    ['INMP441', 'WS', 'GPIO 25'],
    ['INMP441', 'SD', 'GPIO 33'],
    ['INMP441', 'L/R · VDD', 'GND · 3V3'],
    ['MAX98357A', 'BCLK', 'GPIO 14'],
    ['MAX98357A', 'LRC', 'GPIO 27'],
    ['MAX98357A', 'DIN', 'GPIO 13'],
    ['MAX98357A', 'VIN', '5V'],
    ['Status light', 'Onboard blue LED', 'GPIO 2'],
  ],
  firmwareNote:
    'The firmware is a single MicroPython file (main.py, about 22 KB). It is in the NYXR 5.2 source download, with a README for flashing it by hand in Thonny if you prefer.',
};
