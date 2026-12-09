window.DATA = {
 "parts": [
  {
   "id": "uno",
   "name": "UNO R3 board",
   "cat": "brain",
   "qty": 1,
   "icon": "🧠",
   "what": "The brain of every project. It reads signals from sensors and buttons, makes decisions with your code, and switches lights, sounds and motors on and off.",
   "how": "Inside the big black chip is a tiny computer called a microcontroller. You write a program on your computer, send it down the USB cable, and the UNO runs it over and over, as long as it has power.",
   "fact": "The UNO runs its program about 16 million steps every second.",
   "tip": "Always unplug the USB cable before you move wires around."
  },
  {
   "id": "proto",
   "name": "Prototype expansion module",
   "cat": "brain",
   "qty": 1,
   "icon": "🧩",
   "what": "A board that stacks on top of the UNO with a tiny breadboard on it, so small circuits can ride right on top of the UNO.",
   "how": "Its pins line up with the UNO's pins and connect straight through. Anything plugged into it is connected to the same UNO pin underneath.",
   "fact": "Boards that stack on an Arduino are called 'shields'.",
   "tip": "You don't need it for these projects. The big breadboard is easier to start with."
  },
  {
   "id": "usb",
   "name": "USB cable",
   "cat": "power",
   "qty": 1,
   "icon": "🔌",
   "what": "Connects the UNO to your computer. It carries your code to the UNO and also powers it.",
   "how": "One end plugs into your computer, the square end plugs into the UNO. The computer gives the UNO 5 volts of power through it.",
   "fact": "Your computer can talk to the UNO and power it at the same time through one cable.",
   "tip": "If the computer can't find the UNO, try a different USB port."
  },
  {
   "id": "breadboard",
   "name": "Breadboard (830 holes)",
   "cat": "build",
   "qty": 1,
   "icon": "🔲",
   "what": "A board full of holes for building circuits without glue or soldering. Push parts and wires in, pull them out to change things.",
   "how": "Under the holes are metal strips. Each short row of 5 holes is connected. The long lines along the edges (the rails) are connected all the way along. The gap in the middle splits the board in half.",
   "fact": "Long ago, people really built circuits on wooden boards for cutting bread. That's where the name comes from!",
   "tip": "Use the red + rail for 5V and the blue − rail for GND. Try the interactive breadboard on the Start here page."
  },
  {
   "id": "jumper",
   "name": "Jumper wires (male-to-male)",
   "cat": "build",
   "qty": 65,
   "icon": "〰️",
   "what": "Wires with a pin on both ends. They connect the UNO to the breadboard, or one breadboard row to another.",
   "how": "Metal inside the plastic carries electricity from one end to the other.",
   "fact": "Wire colors don't change anything electrically, but using red for power and black for ground makes mistakes easy to spot.",
   "tip": "Red = 5V, black = GND, other colors = signals. That's the color plan in every project here."
  },
  {
   "id": "dupont",
   "name": "Female-to-male wires",
   "cat": "build",
   "qty": 20,
   "icon": "➰",
   "what": "Wires with a socket on one end and a pin on the other. Perfect for modules that have pins sticking out.",
   "how": "The socket end slides over a module's pin, and the pin end goes into the UNO or breadboard.",
   "fact": "They're often called Dupont wires, after an old connector maker.",
   "tip": "Push the socket all the way onto the pin so it doesn't wiggle loose."
  },
  {
   "id": "powermod",
   "name": "Power supply module",
   "cat": "power",
   "qty": 1,
   "icon": "⚡",
   "what": "Plugs into the end of the breadboard and gives the rails extra power for motors.",
   "how": "It takes power from the 9V adapter and turns it into steady 5V (or 3.3V) on the breadboard rails. Little yellow jumpers choose the voltage for each side.",
   "fact": "Motors can pull more power than a computer's USB port should give, so this module helps keep your computer safe.",
   "tip": "Set both jumpers to 5V. Press its button to turn it on and off."
  },
  {
   "id": "adapter",
   "name": "9V 1A adapter",
   "cat": "power",
   "qty": 1,
   "icon": "🔋",
   "what": "A wall plug that gives 9 volts. In these projects it powers the power supply module.",
   "how": "It turns electricity from the wall into safe 9V electricity.",
   "fact": "It can also plug straight into the UNO's round power jack to run it without a computer.",
   "tip": "Ask a grown-up before plugging anything into the wall."
  },
  {
   "id": "battery",
   "name": "9V battery with clip",
   "cat": "power",
   "qty": 1,
   "icon": "🪫",
   "what": "Portable power. The clip has a round plug that fits the UNO's power jack.",
   "how": "Chemicals inside the battery push electricity out when the circuit is complete.",
   "fact": "A 9V battery is really six small 1.5V cells stacked inside!",
   "tip": "Unclip the battery when you're done so it doesn't drain."
  },
  {
   "id": "led",
   "name": "LEDs",
   "cat": "light",
   "qty": 25,
   "icon": "💡",
   "what": "Tiny lights in red, green, yellow, blue and white.",
   "how": "LED stands for Light Emitting Diode. Electricity can only go through it one way: in the long leg (+) and out the short leg (−).",
   "fact": "LEDs can last for over 10 years of being switched on.",
   "tip": "An LED always needs a resistor, or it can burn out in a flash."
  },
  {
   "id": "rgb",
   "name": "RGB LED",
   "cat": "light",
   "qty": 2,
   "icon": "🌈",
   "what": "Three LEDs in one: red, green and blue. Mix them to make almost any color.",
   "how": "It has 4 legs: one for each color and one shared leg. The longest leg is the shared one (it goes to GND).",
   "fact": "Your TV and phone screen make every color by mixing tiny red, green and blue lights, just like this.",
   "tip": "Each color leg needs its own 220Ω resistor."
  },
  {
   "id": "resistor",
   "name": "Resistors",
   "cat": "tiny",
   "qty": 120,
   "icon": "〽️",
   "what": "Small parts that slow down electricity, like a narrow part of a pipe slows water.",
   "how": "The colored stripes tell you how much they resist, measured in ohms (Ω). Bigger number = less electricity gets through.",
   "fact": "Resistors don't have a + or − side. They work either way around.",
   "tip": "Use the resistor color helper on the Start here page to find 220Ω, 1kΩ and 10kΩ."
  },
  {
   "id": "button",
   "name": "Push buttons",
   "cat": "input",
   "qty": 5,
   "icon": "🔘",
   "what": "Little switches that connect while you press them.",
   "how": "They have 4 legs but really only 2 connections: legs on the same side are joined inside. Pressing connects the two sides.",
   "fact": "The keys on a computer keyboard are buttons too, there are just a lot of them!",
   "tip": "Place buttons across the middle gap of the breadboard so they fit snugly."
  },
  {
   "id": "pot",
   "name": "Potentiometer (10kΩ)",
   "cat": "input",
   "qty": 2,
   "icon": "🎛️",
   "what": "A knob you turn to change a value, like a volume knob.",
   "how": "It's a resistor with a sliding middle leg. Turning the knob moves the slider, changing the voltage on the middle leg.",
   "fact": "Old radios used these to change the volume and the station.",
   "tip": "In the LCD projects, turn it to make the letters show up."
  },
  {
   "id": "joystick",
   "name": "Joystick module",
   "cat": "input",
   "qty": 1,
   "icon": "🕹️",
   "what": "A thumb stick like on a game controller. It knows which way you push and if you click it down.",
   "how": "Inside are two potentiometers, one for left-right (X) and one for up-down (Y), plus a button under the stick.",
   "fact": "Game controllers use the same idea, with two of these sticks.",
   "tip": "Read X and Y on analog pins, and the click on a digital pin."
  },
  {
   "id": "keypad",
   "name": "Membrane keypad",
   "cat": "input",
   "qty": 1,
   "icon": "🔢",
   "what": "A flat 16-key keypad with numbers, letters, * and #.",
   "how": "The keys are arranged in 4 rows and 4 columns. Pressing a key connects one row wire to one column wire, so the UNO can figure out which key it was.",
   "fact": "Only 8 wires can read 16 keys because of the row-and-column trick.",
   "tip": "Use the Keypad library to read it easily."
  },
  {
   "id": "remote",
   "name": "IR remote control",
   "cat": "input",
   "qty": 1,
   "icon": "📟",
   "what": "A remote like a TV remote. Each button sends a different invisible code.",
   "how": "It flashes an infrared light very fast in a pattern. Each pattern is a different button.",
   "fact": "You can see the invisible flashes through a phone camera!",
   "tip": "Pull out the clear plastic tab from the battery before you use it."
  },
  {
   "id": "rotary",
   "name": "Rotary encoder module",
   "cat": "input",
   "qty": 1,
   "icon": "🎚️",
   "what": "A knob that clicks as it turns and can spin forever in either direction.",
   "how": "As you turn it, two switches inside click in a pattern that tells which way it turned. You can also press the knob like a button.",
   "fact": "Car stereos and microwave ovens often use these knobs.",
   "tip": "It's in your kit for your own experiments. None of these projects use it yet."
  },
  {
   "id": "tilt",
   "name": "Tilt ball switch",
   "cat": "sense",
   "qty": 1,
   "icon": "🎱",
   "what": "A switch that turns on or off when you tip it.",
   "how": "A tiny metal ball rolls inside a tube. When the ball touches the two contacts at the bottom, the switch is on. Tip it over and the ball rolls away.",
   "fact": "Some toys use tilt switches to know when they're picked up.",
   "tip": "Shake it near your ear, you can hear the ball rattle!"
  },
  {
   "id": "ultrasonic",
   "name": "Ultrasonic sensor",
   "cat": "sense",
   "qty": 1,
   "icon": "🦇",
   "what": "Measures how far away something is, like a bat using echoes.",
   "how": "One 'eye' sends out a sound too high for people to hear. The other listens for the echo. The longer the echo takes, the farther away the object is.",
   "fact": "Bats and dolphins find their way using echoes the same way.",
   "tip": "Point it at flat things like a wall or a book for the best readings."
  },
  {
   "id": "dht11",
   "name": "DHT11 temperature and humidity module",
   "cat": "sense",
   "qty": 1,
   "icon": "🌡️",
   "what": "Measures how hot it is and how much water is in the air (humidity).",
   "how": "A tiny chip inside measures, then sends the numbers to the UNO over one wire.",
   "fact": "Humidity is why a hot summer day can feel sticky.",
   "tip": "Breathe on it gently and watch the humidity jump."
  },
  {
   "id": "ir",
   "name": "IR receiver module",
   "cat": "sense",
   "qty": 1,
   "icon": "📡",
   "what": "An eye that sees the invisible flashes from the remote control.",
   "how": "It only notices infrared light that flickers 38,000 times a second, so sunlight and lamps don't confuse it.",
   "fact": "Your TV has one of these hiding behind its front panel.",
   "tip": "Point the remote straight at the black bump."
  },
  {
   "id": "gyro",
   "name": "GY-6500 motion module",
   "cat": "sense",
   "qty": 1,
   "icon": "🧭",
   "what": "Feels tilting, turning and shaking. Its chip is a cousin of the famous MPU-6050.",
   "how": "Microscopic springy parts inside the chip bend when it moves. It measures acceleration (speeding up) and rotation (turning) in 3 directions each.",
   "fact": "Phones use a chip like this to know when you turn them sideways.",
   "tip": "Keep the module still and flat first, then tilt it slowly and watch the numbers change."
  },
  {
   "id": "pir",
   "name": "HC-SR501 PIR motion sensor",
   "cat": "sense",
   "qty": 1,
   "icon": "🚶",
   "what": "Notices when a person or pet moves nearby.",
   "how": "Everything warm gives off invisible infrared heat. The sensor watches for heat that moves across its view. The white dome is a special lens that helps it see a wide area.",
   "fact": "Automatic doors and security lights use these sensors.",
   "tip": "It needs about a minute to warm up after you power it on."
  },
  {
   "id": "rfid",
   "name": "RC522 RFID module + card + tag",
   "cat": "sense",
   "qty": 1,
   "icon": "💳",
   "what": "Reads the secret ID number hidden in the white card and the blue key tag.",
   "how": "The reader makes a small radio field. When a card comes close, the field powers a tiny chip inside the card, which answers with its ID. No battery needed in the card!",
   "fact": "School ID cards and hotel room keys often work this way.",
   "tip": "This module uses 3.3V, not 5V. Wiring it to 5V can damage it."
  },
  {
   "id": "water",
   "name": "Water level sensor",
   "cat": "sense",
   "qty": 1,
   "icon": "💧",
   "what": "Tells how deep the water is.",
   "how": "Water carries a little electricity between the stripes. The deeper the water, the more stripes are covered, and the bigger the number the UNO reads.",
   "fact": "Rain detectors on some car windshields work in a similar way.",
   "tip": "Only dip the striped part in water. Keep the top part and the UNO dry."
  },
  {
   "id": "sound",
   "name": "Sound sensor module",
   "cat": "sense",
   "qty": 1,
   "icon": "🎤",
   "what": "A little microphone that hears claps and loud sounds.",
   "how": "The microphone turns sound into a wiggly voltage. The blue box has a screw that sets how loud a sound has to be to count.",
   "fact": "Sound is really air wiggling back and forth very fast.",
   "tip": "Turn the tiny screw on the blue box slowly with a small screwdriver to adjust it."
  },
  {
   "id": "photocell",
   "name": "Photoresistor (light sensor)",
   "cat": "sense",
   "qty": 2,
   "icon": "☀️",
   "what": "A part that senses how bright it is.",
   "how": "It's a resistor that changes with light: in bright light it lets lots of electricity through, in the dark it lets very little through.",
   "fact": "Night lights that turn on by themselves use one of these.",
   "tip": "Cover it with your hand to make it 'dark'."
  },
  {
   "id": "thermistor",
   "name": "Thermistor",
   "cat": "sense",
   "qty": 1,
   "icon": "🔥",
   "what": "A part that senses temperature.",
   "how": "It's a resistor that changes with heat. When it warms up, it lets more electricity through.",
   "fact": "Many digital thermometers have a thermistor inside.",
   "tip": "Pinch it between your fingers to warm it up."
  },
  {
   "id": "active",
   "name": "Active buzzer",
   "cat": "sound",
   "qty": 1,
   "icon": "📢",
   "what": "Makes a beep as soon as it gets power.",
   "how": "It has its own little circuit inside that wiggles the speaker for you. Give it power and it beeps.",
   "fact": "Smoke alarms and microwave ovens use buzzers like this.",
   "tip": "It's the one with a sticker on top and a black bottom (no green board)."
  },
  {
   "id": "passive",
   "name": "Passive buzzer",
   "cat": "sound",
   "qty": 1,
   "icon": "🎵",
   "what": "A tiny speaker that can play different notes.",
   "how": "It needs the UNO to wiggle it on and off very fast. The faster the wiggle, the higher the note.",
   "fact": "Musical greeting cards play songs with a part like this.",
   "tip": "It's the one with the green circuit board on the bottom."
  },
  {
   "id": "servo",
   "name": "SG90 servo motor",
   "cat": "move",
   "qty": 1,
   "icon": "🦾",
   "what": "A motor that turns to an exact angle, from 0° to 180°, and holds it there.",
   "how": "Inside are a small motor, gears, and a sensor that checks the angle. The UNO tells it which angle to go to.",
   "fact": "Robot arms and remote-control car steering use servos.",
   "tip": "Brown wire = GND, red = 5V, orange = signal."
  },
  {
   "id": "motor",
   "name": "DC motor with fan blade",
   "cat": "move",
   "qty": 1,
   "icon": "🌀",
   "what": "A motor that just spins and spins. With the fan blade on, it's a mini fan.",
   "how": "Magnets inside push and pull on coils of wire when electricity flows. Swap the two wires and it spins the other way.",
   "fact": "Electric toothbrushes, toy cars and drones all use small DC motors.",
   "tip": "Never power it straight from a UNO pin. Use the L293D chip and the power module."
  },
  {
   "id": "stepper",
   "name": "Stepper motor",
   "cat": "move",
   "qty": 1,
   "icon": "⚙️",
   "what": "A motor that turns in tiny exact steps, so you can tell it exactly how far to go.",
   "how": "Four coils inside switch on in order, pulling the shaft around one small step at a time. This one needs 2048 steps for one full turn.",
   "fact": "3D printers use stepper motors to move exactly to each spot.",
   "tip": "It plugs into the ULN2003 driver board. The plug only fits one way."
  },
  {
   "id": "uln2003",
   "name": "ULN2003 stepper driver board",
   "cat": "move",
   "qty": 1,
   "icon": "🎛",
   "what": "The helper board that drives the stepper motor.",
   "how": "UNO pins are too weak to power motor coils. This board uses the UNO's small signals to switch the bigger motor power on and off.",
   "fact": "The 4 little LEDs on it light up as each coil switches on.",
   "tip": "Power its + and − pins from the power supply module."
  },
  {
   "id": "relay",
   "name": "5V relay",
   "cat": "move",
   "qty": 1,
   "icon": "🔀",
   "what": "A switch that's flipped by electricity instead of your finger.",
   "how": "When power goes into its coil, a magnet pulls a metal arm and click! The switch inside connects. It lets a small signal control a separate circuit.",
   "fact": "You can hear the relay click when it switches.",
   "tip": "Look at the symbol printed on top to find its legs."
  },
  {
   "id": "lcd",
   "name": "LCD1602 screen",
   "cat": "show",
   "qty": 1,
   "icon": "📺",
   "what": "A screen that shows 2 lines of 16 letters each.",
   "how": "Liquid crystals inside turn dark or clear in little dot shapes to make letters. The UNO sends it which letters to show.",
   "fact": "1602 means 16 letters wide and 2 lines tall.",
   "tip": "If the screen looks blank or shows boxes, turn the potentiometer knob."
  },
  {
   "id": "max7219",
   "name": "MAX7219 LED dot matrix",
   "cat": "show",
   "qty": 1,
   "icon": "🟥",
   "what": "A grid of 64 little red lights (8 by 8) that can draw letters and pictures.",
   "how": "The MAX7219 chip on the back remembers which lights are on, so the UNO only needs 3 wires to control all 64.",
   "fact": "Scrolling signs in stores are made of lots of these grids.",
   "tip": "You need the LedControl library to use it."
  },
  {
   "id": "seg1",
   "name": "1-digit 7-segment display",
   "cat": "show",
   "qty": 1,
   "icon": "8️⃣",
   "what": "Shows one number from 0 to 9.",
   "how": "It's 7 long LEDs (called segments a to g) plus a dot. Lighting different segments makes different numbers.",
   "fact": "Old calculators and alarm clocks used these displays.",
   "tip": "Each segment needs a 220Ω resistor, just like any LED."
  },
  {
   "id": "seg4",
   "name": "4-digit 7-segment display",
   "cat": "show",
   "qty": 1,
   "icon": "🔢",
   "what": "Shows up to four numbers, like a clock.",
   "how": "All four digits share the same segment pins. Separate 'digit' pins choose which digit is switched on.",
   "fact": "Microwave ovens and car dashboards often use these.",
   "tip": "In the kit project, all four digits show the same number."
  },
  {
   "id": "ic595",
   "name": "74HC595 chip",
   "cat": "chip",
   "qty": 1,
   "icon": "🔲",
   "what": "A helper chip that gives the UNO 8 extra outputs using only 3 pins.",
   "how": "The UNO sends 8 on/off values one after another (like passing notes down a line), then says 'go!' and all 8 outputs change at once.",
   "fact": "This trick is called shifting, so the chip is called a shift register.",
   "tip": "The little notch or dot shows which end is pin 1."
  },
  {
   "id": "l293d",
   "name": "L293D motor driver chip",
   "cat": "chip",
   "qty": 1,
   "icon": "🔳",
   "what": "A helper chip that lets the UNO control a motor's speed and direction.",
   "how": "It works like a set of switches that can send power through the motor one way or the other way. The UNO tells the switches what to do.",
   "fact": "It can drive two motors at once. We only use half of it.",
   "tip": "The notch on one end shows where pin 1 is."
  },
  {
   "id": "rtc",
   "name": "DS1307 real time clock module",
   "cat": "sense",
   "qty": 1,
   "icon": "⏰",
   "what": "A clock that keeps the time and date, even when the UNO is unplugged.",
   "how": "A crystal inside ticks 32,768 times a second, and the chip counts those ticks. The coin battery keeps it running.",
   "fact": "Computers have a clock chip with a battery too, so they know the time when you turn them on.",
   "tip": "It talks to the UNO using two pins called SDA and SCL."
  },
  {
   "id": "diode",
   "name": "Diodes",
   "cat": "tiny",
   "qty": 5,
   "icon": "➡️",
   "what": "One-way gates for electricity.",
   "how": "Electricity can go through one way (toward the stripe) but not back the other way.",
   "fact": "An LED is a special diode that also gives off light.",
   "tip": "The silver stripe marks the end electricity comes out of."
  },
  {
   "id": "cap",
   "name": "Capacitors",
   "cat": "tiny",
   "qty": 14,
   "icon": "🫙",
   "what": "Tiny storage tanks for electricity. Your kit has big ones (100µF, 10µF) and small round ones (104 and 22pF).",
   "how": "They fill up with electricity and let it out when needed, which smooths out bumps in the power.",
   "fact": "The camera flash in old cameras was powered by a capacitor dumping its energy all at once.",
   "tip": "The tall ones have a − side marked with a stripe. Put it toward GND."
  },
  {
   "id": "transistor",
   "name": "Transistors (PN2222 and S8050)",
   "cat": "tiny",
   "qty": 10,
   "icon": "🔺",
   "what": "Tiny electric switches with no moving parts.",
   "how": "A small current into the middle leg lets a bigger current flow through the other two legs.",
   "fact": "The UNO's main chip has thousands of transistors inside. Your phone has billions!",
   "tip": "Save these for your own inventions after you finish the projects."
  },
  {
   "id": "multimeter",
   "name": "Multimeter",
   "cat": "tools",
   "qty": 0,
   "icon": "📟",
   "what": "A measuring tool for electricity. It can tell you volts, ohms, and whether two things are connected. It's not in the kit, but a basic one costs about as much as a pizza.",
   "how": "Two probes touch the circuit: black always goes in the COM hole, red goes in the hole marked V and Ω. The dial picks what you measure: V with a straight line (DC volts), Ω (ohms), or the sound-wave symbol (beep test).",
   "fact": "Engineers use a multimeter more than almost any other tool. It's how you stop guessing and start knowing.",
   "tip": "Never use the 10A hole, and never measure a wall outlet. Batteries and the UNO only!"
  }
 ],
 "cats": [
  [
   "brain",
   "The brain"
  ],
  [
   "build",
   "Building and wiring"
  ],
  [
   "power",
   "Power"
  ],
  [
   "light",
   "Lights"
  ],
  [
   "sound",
   "Sound"
  ],
  [
   "input",
   "Buttons and controls"
  ],
  [
   "sense",
   "Sensors"
  ],
  [
   "move",
   "Things that move"
  ],
  [
   "show",
   "Screens and displays"
  ],
  [
   "chip",
   "Helper chips"
  ],
  [
   "tiny",
   "Tiny parts"
  ],
  [
   "tools",
   "Tools (not in the kit)"
  ]
 ],
 "lessons": [
  {
   "id": "2.1",
   "title": "Light an LED",
   "icon": "💡",
   "level": 1,
   "time": "15 min",
   "blurb": "Make an LED glow using power straight from the UNO, then swap resistors to see it get brighter and dimmer.",
   "learn": [
    "How a breadboard connects things",
    "Which LED leg is + and which is −",
    "Why an LED needs a resistor"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "led",
     1
    ],
    [
     "resistor",
     "220Ω, 1kΩ and 10kΩ"
    ],
    [
     "jumper",
     2
    ]
   ],
   "nocode": "No code this time! The UNO is just a battery for this project. Plug in the USB cable and the UNO gives 5 volts of power.",
   "steps": [
    {
     "kind": "place",
     "text": "Find the long leg of a red LED. That's the + side. The short leg is the − side (it's also next to a flat edge on the LED)."
    },
    {
     "kind": "place",
     "text": "Push the LED into the breadboard so each leg is in a different row of 5 holes."
    },
    {
     "kind": "place",
     "text": "Find the 220Ω resistor (use the color helper on the Start page). Put one leg in the same row as the LED's long leg, and the other leg in an empty row."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → the resistor's empty row.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → the row with the LED's short leg.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Plug the USB cable into the UNO. The LED lights up!"
    }
   ],
   "expect": "The LED glows brightly with the 220Ω resistor. Swap in the 1kΩ resistor: it gets dimmer. With the 10kΩ resistor it barely glows.",
   "clues": [
    [
     "5V → resistor → LED → GND",
     "Electricity flows in a loop: out of 5V, through the resistor, through the LED, and back into GND. If the loop is broken anywhere, nothing lights."
    ],
    [
     "Bigger resistor = dimmer",
     "A bigger resistor lets less electricity through, so the LED gets less power."
    ]
   ],
   "tryit": [
    "Move the resistor to the other side of the LED (between the short leg and GND). Does it still work? (Yes! It just has to be somewhere in the loop.)",
    "Pull the red wire out and tap it back in. You've made a switch!"
   ],
   "fix": [
    "LED doesn't light? Turn it around. LEDs only work one way.",
    "Make sure the resistor and LED leg are really in the same row of 5.",
    "Check that the UNO's green ON light is lit."
   ],
   "quiz": {
    "q": "Which leg of an LED is the + side?",
    "options": [
     "The short leg",
     "The long leg",
     "Either one"
    ],
    "answer": 1,
    "why": "The long leg is +. Electricity goes in the long leg and out the short leg."
   }
  },
  {
   "id": "2.2",
   "title": "RGB color mixer",
   "icon": "🌈",
   "level": 1,
   "time": "20 min",
   "blurb": "Fade one special LED from red to green to blue and back, mixing colors in between.",
   "learn": [
    "How 3 colors mix into many colors",
    "What PWM pins (~) do",
    "How analogWrite sets brightness from 0 to 255"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "rgb",
     1
    ],
    [
     "resistor",
     "3 × 220Ω"
    ],
    [
     "jumper",
     4
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Look at the RGB LED. The longest leg is the shared leg (−). Hold it so the flat edge is on the left: the legs go Red, Shared (longest), Green, Blue."
    },
    {
     "kind": "place",
     "text": "Push the RGB LED into the breadboard so each leg has its own row."
    },
    {
     "kind": "place",
     "text": "Put a 220Ω resistor from the Red leg's row to an empty row. Do the same for the Green leg and the Blue leg (3 resistors)."
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "UNO pin 6 → the Red leg's resistor.",
     "pin": "D6",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "UNO pin 5 → the Green leg's resistor.",
     "pin": "D5",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "UNO pin 3 → the Blue leg's resistor.",
     "pin": "D3",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → the longest leg's row.",
     "pin": "GND1",
     "pin2": null
    }
   ],
   "expect": "The LED fades smoothly from red to green, then green to blue, then blue back to red, over and over.",
   "clues": [
    [
     "#define RED 6",
     "Gives pin 6 a nickname, RED, so the code is easier to read."
    ],
    [
     "analogWrite(RED, redValue);",
     "Sets the brightness of the red light. 0 is off and 255 is full brightness. It only works on pins with a ~ next to the number."
    ],
    [
     "for (int i = 0; i < 255; i += 1)",
     "Repeats 255 times. Each time, one color gets a little dimmer and the next gets a little brighter."
    ]
   ],
   "tryit": [
    "Change delayTime from 10 to 50. What happens to the speed?",
    "Write your own color: try analogWrite(RED, 255); analogWrite(GREEN, 100); analogWrite(BLUE, 0); for orange."
   ],
   "fix": [
    "Only one color works? Check that color's resistor and wire.",
    "Colors in the wrong order? Swap the wires on pins 3 and 6.",
    "Nothing lights? Make sure the longest leg goes to GND."
   ],
   "quiz": {
    "q": "What number makes analogWrite give FULL brightness?",
    "options": [
     "1",
     "100",
     "255"
    ],
    "answer": 2,
    "why": "analogWrite goes from 0 (off) to 255 (full on)."
   },
   "code": "// Project 2.2: RGB color mixer\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// define pins\n#define BLUE 3\n#define GREEN 5\n#define RED 6\n\nvoid setup()\n{\n  pinMode(RED, OUTPUT);\n  pinMode(GREEN, OUTPUT);\n  pinMode(BLUE, OUTPUT);\n  digitalWrite(RED, HIGH);\n  digitalWrite(GREEN, LOW);\n  digitalWrite(BLUE, LOW);\n}\n\n// define variables\nint redValue;\nint greenValue;\nint blueValue;\n\n// main loop\nvoid loop()\n{\n#define delayTime 10 // fading time between colors\n\n  redValue = 255; // choose a value between 1 and 255 to change the color.\n  greenValue = 0;\n  blueValue = 0;\n\n  // this is unnecessary as we've either turned on RED in SETUP\n  // or in the previous loop ... regardless, this turns RED off\n  // analogWrite(RED, 0);\n  // delay(1000);\n\n  for (int i = 0; i < 255; i += 1) // fades out red bring green full when i=255\n  {\n    redValue -= 1;\n    greenValue += 1;\n    // The following was reversed, counting in the wrong directions\n    // analogWrite(RED, 255 - redValue);\n    // analogWrite(GREEN, 255 - greenValue);\n    analogWrite(RED, redValue);\n    analogWrite(GREEN, greenValue);\n    delay(delayTime);\n  }\n\n  redValue = 0;\n  greenValue = 255;\n  blueValue = 0;\n\n  for (int i = 0; i < 255; i += 1) // fades out green bring blue full when i=255\n  {\n    greenValue -= 1;\n    blueValue += 1;\n    // The following was reversed, counting in the wrong directions\n    // analogWrite(GREEN, 255 - greenValue);\n    // analogWrite(BLUE, 255 - blueValue);\n    analogWrite(GREEN, greenValue);\n    analogWrite(BLUE, blueValue);\n    delay(delayTime);\n  }\n\n  redValue = 0;\n  greenValue = 0;\n  blueValue = 255;\n\n  for (int i = 0; i < 255; i += 1) // fades out blue bring red full when i=255\n  {\n    // The following code has been rearranged to match the other two similar sections\n    blueValue -= 1;\n    redValue += 1;\n    // The following was reversed, counting in the wrong directions\n    // analogWrite(BLUE, 255 - blueValue);\n    // analogWrite(RED, 255 - redValue);\n    analogWrite(BLUE, blueValue);\n    analogWrite(RED, redValue);\n    delay(delayTime);\n  }\n}\n"
  },
  {
   "id": "2.3",
   "title": "Two-button light switch",
   "icon": "🔘",
   "level": 1,
   "time": "20 min",
   "blurb": "Press one button to turn an LED on and another button to turn it off.",
   "learn": [
    "How the UNO reads a button",
    "What INPUT_PULLUP means",
    "How 'if' makes decisions"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "led",
     1
    ],
    [
     "resistor",
     "1 × 220Ω"
    ],
    [
     "button",
     2
    ],
    [
     "jumper",
     7
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Push two buttons across the middle gap of the breadboard, a few rows apart."
    },
    {
     "kind": "place",
     "text": "Put the LED in the breadboard. Put a 220Ω resistor from the LED's long leg row to an empty row."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "UNO pin 5 → the resistor's empty row.",
     "pin": "D5",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "LED short leg → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "UNO pin 9 → one leg of the top button (button A).",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "The opposite leg of button A (other side of the gap) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "UNO pin 8 → one leg of the bottom button (button B).",
     "pin": "D8",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "The opposite leg of button B → − rail.",
     "pin": null,
     "pin2": null
    }
   ],
   "expect": "Press button A: the LED turns on and stays on. Press button B: it turns off.",
   "clues": [
    [
     "pinMode(buttonApin, INPUT_PULLUP);",
     "Makes the pin an input, and gently pulls it up to HIGH when nothing is pressed."
    ],
    [
     "if (digitalRead(buttonApin) == LOW)",
     "Pressing the button connects the pin to GND, so it reads LOW. LOW means pressed! It's a little upside down."
    ],
    [
     "digitalWrite(ledPin, HIGH);",
     "Turns the LED on."
    ]
   ],
   "tryit": [
    "Make button B also turn the LED on, and button A turn it off.",
    "Change the LED to blink while button A is held down."
   ],
   "fix": [
    "LED always on or always off? Turn the buttons a quarter turn. Legs on the same side are already connected inside.",
    "Check the LED direction (long leg toward the resistor)."
   ],
   "quiz": {
    "q": "With INPUT_PULLUP, what does digitalRead say when the button is pressed?",
    "options": [
     "HIGH",
     "LOW",
     "255"
    ],
    "answer": 1,
    "why": "Pressing connects the pin to GND, so it reads LOW."
   },
   "code": "// Project 2.3: Two-button light switch\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\nint ledPin = 5;\nint buttonApin = 9;\nint buttonBpin = 8;\n\nvoid setup() \n{\n  pinMode(ledPin, OUTPUT);\n  pinMode(buttonApin, INPUT_PULLUP);  \n  pinMode(buttonBpin, INPUT_PULLUP);  \n}\n\nvoid loop() \n{\n  if (digitalRead(buttonApin) == LOW)\n  {\n    digitalWrite(ledPin, HIGH);\n  }\n  if (digitalRead(buttonBpin) == LOW)\n  {\n    digitalWrite(ledPin, LOW);\n  }\n}\n"
  },
  {
   "id": "2.4",
   "title": "Chat with the Serial Monitor",
   "icon": "💬",
   "level": 1,
   "time": "10 min",
   "blurb": "Type messages to your UNO and get answers back. Type 'on' or 'off' to control the little L light on the board.",
   "learn": [
    "What the Serial Monitor is",
    "What baud rate means",
    "How the UNO reads what you type"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "usb",
     1
    ]
   ],
   "serial": true,
   "steps": [
    {
     "kind": "place",
     "text": "No wiring! This project uses the little L light that's already on the UNO, next to pin 13."
    }
   ],
   "expect": "The Serial Monitor says 'Hi! I'm your UNO.' Type on and press Enter: the L light turns on. Type off: it turns off. Type status to ask about it.",
   "clues": [
    [
     "Serial.begin(9600);",
     "Starts talking to the computer at 9600 baud (bits per second). The Serial Monitor must be set to the same number."
    ],
    [
     "Serial.println(\"Hi! I'm your UNO.\");",
     "Sends a message to your computer and starts a new line."
    ],
    [
     "Serial.readStringUntil('\\n');",
     "Reads what you typed until you pressed Enter."
    ]
   ],
   "tryit": [
    "Add a new word, like 'blink', that blinks the light 3 times.",
    "Change the welcome message to say your name."
   ],
   "fix": [
    "Weird symbols in the Serial Monitor? Set the speed box to 9600 baud.",
    "Nothing happens when you type? Make sure you press Enter after the word."
   ],
   "quiz": {
    "q": "What must match between your code and the Serial Monitor?",
    "options": [
     "The baud rate",
     "The screen color",
     "The USB port color"
    ],
    "answer": 0,
    "why": "Both sides must use the same speed (baud rate), like 9600."
   },
   "code": "// Project 2.4: Chat with the Serial Monitor\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// Serial Monitor: chat with your UNO!\n// Open Tools > Serial Monitor, choose 9600 baud,\n// then type on, off or status and press Enter.\n\nString command = \"\";\n\nvoid setup() {\n  pinMode(LED_BUILTIN, OUTPUT);   // the little \"L\" light on the board\n  Serial.begin(9600);             // start talking to the computer\n  Serial.println(\"Hi! I'm your UNO.\");\n  Serial.println(\"Type: on, off or status\");\n}\n\nvoid loop() {\n  if (Serial.available() > 0) {               // did you type something?\n    command = Serial.readStringUntil('\\n');   // read it\n    command.trim();                           // remove extra spaces\n    command.toLowerCase();                    // ON and on mean the same\n\n    if (command == \"on\") {\n      digitalWrite(LED_BUILTIN, HIGH);\n      Serial.println(\"Light is ON\");\n    } else if (command == \"off\") {\n      digitalWrite(LED_BUILTIN, LOW);\n      Serial.println(\"Light is OFF\");\n    } else if (command == \"status\") {\n      if (digitalRead(LED_BUILTIN) == HIGH) {\n        Serial.println(\"The light is on\");\n      } else {\n        Serial.println(\"The light is off\");\n      }\n    } else {\n      Serial.print(\"I don't know \\\"\");\n      Serial.print(command);\n      Serial.println(\"\\\". Try on, off or status.\");\n    }\n  }\n}\n"
  },
  {
   "id": "2.5",
   "title": "Beep with an active buzzer",
   "icon": "📢",
   "level": 1,
   "time": "10 min",
   "blurb": "Make an alarm-style beeping sound.",
   "learn": [
    "The difference between active and passive buzzers",
    "How fast on/off makes a sound",
    "What while(1) does"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "active",
     1
    ],
    [
     "dupont",
     2
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Find the active buzzer: it has a sticker on top and a black bottom. Peel the sticker off for a louder sound. The longer leg (or the + mark) is +."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Buzzer + leg → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Buzzer − leg → UNO GND.",
     "pin": "GND1",
     "pin2": null
    }
   ],
   "expect": "The buzzer makes two different beeping tones, one after the other, forever.",
   "clues": [
    [
     "digitalWrite(buzzer,HIGH); delay(1);",
     "Turns the buzzer on for 1 thousandth of a second, then off. Doing that over and over makes a buzz."
    ],
    [
     "for(i=0;i<80;i++)",
     "Repeats 80 times, which makes a short burst of sound."
    ],
    [
     "while(1)",
     "Means 'repeat forever'. 1 always counts as true."
    ]
   ],
   "tryit": [
    "Change delay(2) to delay(4) in the second part. Does the sound get lower?",
    "Make it beep, then be quiet for one second with delay(1000)."
   ],
   "fix": [
    "No sound? Swap the two wires.",
    "Still nothing? Make sure you're using the active buzzer, not the passive one."
   ],
   "quiz": {
    "q": "Which buzzer beeps as soon as it gets power?",
    "options": [
     "Active buzzer",
     "Passive buzzer"
    ],
    "answer": 0,
    "why": "The active buzzer has its own little circuit inside that makes the beep."
   },
   "code": "// Project 2.5: Beep with an active buzzer\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\nint buzzer = 12;//the pin of the active buzzer\nvoid setup()\n{\n pinMode(buzzer,OUTPUT);//initialize the buzzer pin as an output\n}\nvoid loop()\n{\n unsigned char i;\n while(1)\n {\n   //output an frequency\n   for(i=0;i<80;i++)\n   {\n    digitalWrite(buzzer,HIGH);\n    delay(1);//wait for 1ms\n    digitalWrite(buzzer,LOW);\n    delay(1);//wait for 1ms\n    }\n    //output another frequency\n     for(i=0;i<100;i++)\n      {\n        digitalWrite(buzzer,HIGH);\n        delay(2);//wait for 2ms\n        digitalWrite(buzzer,LOW);\n        delay(2);//wait for 2ms\n      }\n  }\n} \n"
  },
  {
   "id": "2.6",
   "title": "Play a scale with a passive buzzer",
   "icon": "🎵",
   "level": 1,
   "time": "15 min",
   "blurb": "Play Do-Re-Mi-Fa-So-La-Ti-Do with a tiny speaker.",
   "learn": [
    "How pitch (high or low notes) works",
    "What an array (list) is",
    "How tone() plays a note"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "passive",
     1
    ],
    [
     "dupont",
     2
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Find the passive buzzer: it has a green circuit board on the bottom."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Buzzer + leg → UNO pin 8.",
     "pin": "D8",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Buzzer − leg → UNO GND.",
     "pin": "GND1",
     "pin2": null
    }
   ],
   "expect": "It plays 8 notes going up the scale, one each second, then waits 2 seconds and plays them again.",
   "clues": [
    [
     "#define NOTE_C5 523",
     "Note C5 means wiggling the buzzer 523 times every second."
    ],
    [
     "int melody[] = { NOTE_C5, NOTE_D5, ... };",
     "An array is a list. This list holds the 8 notes in order. The first item is number 0."
    ],
    [
     "tone(8, melody[thisNote], duration);",
     "Plays the note from the list on pin 8 for 500 milliseconds (half a second)."
    ]
   ],
   "tryit": [
    "Make the notes go down instead of up (hint: change the order in the list).",
    "Change duration to 200 and delay(1000) to delay(250) for a fast scale."
   ],
   "fix": [
    "No sound? Check you used pin 8 and the passive buzzer (green board).",
    "Very quiet? Push the wires on firmly."
   ],
   "quiz": {
    "q": "A higher number in tone() makes the note…",
    "options": [
     "Lower",
     "Higher",
     "Louder"
    ],
    "answer": 1,
    "why": "More wiggles each second = higher pitch."
   },
   "code": "// Project 2.6: Play a scale with a passive buzzer\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// The musical notes we need (how many times per second the buzzer wiggles)\n#define NOTE_C5  523\n#define NOTE_D5  587\n#define NOTE_E5  659\n#define NOTE_F5  698\n#define NOTE_G5  784\n#define NOTE_A5  880\n#define NOTE_B5  988\n#define NOTE_C6  1047\n \n// notes in the melody:\nint melody[] = {\n  NOTE_C5, NOTE_D5, NOTE_E5, NOTE_F5, NOTE_G5, NOTE_A5, NOTE_B5, NOTE_C6};\nint duration = 500;  // 500 miliseconds\n \nvoid setup() {\n \n}\n \nvoid loop() {  \n  for (int thisNote = 0; thisNote < 8; thisNote++) {\n    // pin18 output the voice, every scale is 0.5 sencond\n    tone(8, melody[thisNote], duration);\n     \n    // Output the voice after several minutes\n    delay(1000);\n  }\n   \n  // restart after two seconds \n  delay(2000);\n}\n"
  },
  {
   "id": "2.7",
   "title": "Tilt alarm",
   "icon": "🎱",
   "level": 1,
   "time": "10 min",
   "blurb": "Tip a little switch and watch a light turn on.",
   "learn": [
    "How a tilt switch works",
    "Reading a digital input",
    "Using the UNO's built-in L light"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "tilt",
     1
    ],
    [
     "jumper",
     2
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Push the tilt switch into the breadboard, each leg in its own row."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "One leg's row → UNO pin 2.",
     "pin": "D2",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Other leg's row → UNO GND.",
     "pin": "GND1",
     "pin2": null
    }
   ],
   "expect": "Hold the breadboard upright: the L light on the UNO is on. Tip it over: the light turns off.",
   "clues": [
    [
     "digitalWrite(2, HIGH);",
     "On an input pin, this turns on the pull-up, so the pin reads HIGH when the switch is open."
    ],
    [
     "if(HIGH == digitalVal)",
     "HIGH means the ball rolled away (switch open), so the light turns off."
    ],
    [
     "const int ledPin = 13;",
     "Pin 13 is connected to the little L light on the board."
    ]
   ],
   "tryit": [
    "Swap HIGH and LOW in the two digitalWrite lines so it works the other way around.",
    "Add the active buzzer to pin 12 to make a real alarm."
   ],
   "fix": [
    "Light never changes? Shake the switch, you should hear the ball. Check both wires.",
    "Make sure you're watching the L light, not the ON light."
   ],
   "quiz": {
    "q": "What's inside a tilt ball switch?",
    "options": [
     "A tiny motor",
     "A tiny rolling metal ball",
     "A tiny battery"
    ],
    "answer": 1,
    "why": "The ball rolls onto the contacts to connect them."
   },
   "code": "// Project 2.7: Tilt alarm\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\nconst int ledPin = 13;//the led attach to\n\nvoid setup()\n{ \n  pinMode(ledPin,OUTPUT);//initialize the ledPin as an output\n  pinMode(2,INPUT);\n  digitalWrite(2, HIGH);\n} \n\nvoid loop() \n{ \n  int digitalVal = digitalRead(2); //read pin 2\n  if(HIGH == digitalVal)\n  {\n    digitalWrite(ledPin,LOW);//turn the led off\n  }\n  else\n  {\n    digitalWrite(ledPin,HIGH);//turn the led on \n  }\n}\n"
  },
  {
   "id": "2.8",
   "title": "Servo sweep",
   "icon": "🦾",
   "level": 1,
   "time": "15 min",
   "blurb": "Make a servo motor swing to exact angles.",
   "learn": [
    "How a servo knows its angle",
    "Using a library",
    "Angles from 0° to 180°"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "servo",
     1
    ],
    [
     "jumper",
     3
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Press a white plastic arm onto the servo's shaft so you can see it move."
    },
    {
     "kind": "place",
     "text": "Push 3 jumper wires into the holes of the servo's plug."
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Servo brown wire → UNO GND.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Servo red wire → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "Servo orange wire → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    }
   ],
   "expect": "The servo arm moves to 90°, then 60°, then 90°, then 150°, one second each, again and again.",
   "clues": [
    [
     "#include <Servo.h>",
     "Brings in the Servo library, ready-made code that knows how to talk to servos. It comes with Arduino."
    ],
    [
     "myservo.attach(9);",
     "Tells the code the servo's signal wire is on pin 9."
    ],
    [
     "myservo.write(90);",
     "Moves the servo to 90°, which is straight up the middle."
    ]
   ],
   "tryit": [
    "Make it wave hello: go between 60 and 120 quickly with delay(300).",
    "Use a for loop to sweep slowly from 0 to 180."
   ],
   "fix": [
    "Servo jitters or the UNO resets? Unplug and replug the USB. Servos can pull a lot of power for a moment.",
    "Doesn't move? Check the orange wire is on pin 9."
   ],
   "quiz": {
    "q": "Which servo wire goes to GND?",
    "options": [
     "Orange",
     "Red",
     "Brown"
    ],
    "answer": 2,
    "why": "Brown = GND, red = 5V, orange = signal."
   },
   "code": "// Project 2.8: Servo sweep\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n#include <Servo.h>\n/* After including the corresponding libraries,\n   we can use the \"class\" like \"Servo\" created by the developer for us.\n   We can use the functions and variables created in the libraries by creating \n   objects like the following \"myservo\" to refer to the members in \".\".*/\n\nServo myservo;\n//it created an object called myservo.\n/*  you can see Servo as a complex date type(Including functions and various data types)\n    and see myservo as variables.               */\n\nvoid setup(){\n  /*\"attach\" and \"write\" are both functions,\n     and they are members contained in the complex structure of \"Servo\". \n     We can only use them if we create the object \"myservo\" for the complex structure of \"Servo\".\n  */\n  myservo.attach(9);//connect pin 9 with the control line(the middle line of Servo) \n  myservo.write(90);// move servos to center position -> 90°\n} \nvoid loop(){\n  myservo.write(90);// move servos to center position -> 90°\n  delay(1000);\n  myservo.write(60);// move servos to center position -> 60°\n  delay(1000);\n  myservo.write(90);// move servos to center position -> 90°\n  delay(1000);\n  myservo.write(150);// move servos to center position -> 120°\n  delay(1000);\n}\n"
  },
  {
   "id": "2.9",
   "title": "Bat-sense distance meter",
   "icon": "🦇",
   "level": 2,
   "time": "15 min",
   "blurb": "Measure how far away your hand is using echoes, like a bat.",
   "learn": [
    "How echoes measure distance",
    "Timing with pulseIn",
    "Printing numbers to the Serial Monitor"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "ultrasonic",
     1
    ],
    [
     "dupont",
     4
    ]
   ],
   "serial": true,
   "steps": [
    {
     "kind": "wire",
     "color": "red",
     "text": "Sensor VCC → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Sensor Trig → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Sensor Echo → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Sensor GND → UNO GND.",
     "pin": "GND1",
     "pin2": null
    }
   ],
   "expect": "Every second, the Serial Monitor shows the distance in centimeters, like 23cm. Move your hand closer and the number gets smaller.",
   "clues": [
    [
     "digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);",
     "Tells the sensor to shout a sound pulse for 10 millionths of a second."
    ],
    [
     "pulseIn(ECHO_PIN, HIGH, 30000UL);",
     "Times how long until the echo comes back, in millionths of a second."
    ],
    [
     "return duration / 29 / 2;",
     "Sound travels 1 cm about every 29 microseconds. We divide by 2 because the sound goes there AND back."
    ]
   ],
   "tryit": [
    "Make the L light (pin 13) turn on when something is closer than 10 cm.",
    "Turn the centimeters into inches: divide by 2.54."
   ],
   "fix": [
    "Always 0? Check that Trig and Echo aren't swapped.",
    "Jumpy numbers? Point it at something flat and big, like a book."
   ],
   "quiz": {
    "q": "Why do we divide the echo time by 2?",
    "options": [
     "The sound goes there and back",
     "The sensor has 2 eyes",
     "To make the number smaller"
    ],
    "answer": 0,
    "why": "The sound travels to the object and back, so the real distance is half the trip."
   },
   "code": "// Project 2.9: Bat-sense distance meter\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// Ultrasonic distance sensor (HC-SR04)\n// No extra library needed - everything is in this one file!\n\n#define TRIG_PIN 12   // Trig pin on the sensor\n#define ECHO_PIN 11   // Echo pin on the sensor\n\nlong a;   // the distance we measure, in centimeters\n\n// Send out a \"ping\" and time how long the echo takes to come back\nlong readDistanceCm() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);   // shout!\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n  long duration = pulseIn(ECHO_PIN, HIGH, 30000UL);  // listen for the echo\n  // Sound moves about 1 cm every 29 microseconds, and it goes there AND back\n  return duration / 29 / 2;\n}\n\nvoid setup() {\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n  Serial.begin(9600);   // start talking to the computer\n  delay(1000);\n}\n\nvoid loop() {\n  a = readDistanceCm();\n  Serial.print(a);\n  Serial.println(\"cm\");\n  delay(1000);\n}\n"
  },
  {
   "id": "2.10",
   "title": "Secret keypad",
   "icon": "🔢",
   "level": 2,
   "time": "20 min",
   "blurb": "Read every key on a 16-button keypad and show it on your computer.",
   "learn": [
    "Rows and columns",
    "Using a library from the Library Manager",
    "What a char is"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "keypad",
     1
    ],
    [
     "jumper",
     8
    ]
   ],
   "libs": [
    "keypad"
   ],
   "serial": true,
   "steps": [
    {
     "kind": "place",
     "text": "Lay the keypad face up. Its ribbon has 8 holes. Push a jumper wire into each one. We'll call them 1 to 8 from left to right."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Keypad wire 1 → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Keypad wire 2 → UNO pin 8.",
     "pin": "D8",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Keypad wire 3 → UNO pin 7.",
     "pin": "D7",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Keypad wire 4 → UNO pin 6.",
     "pin": "D6",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Keypad wire 5 → UNO pin 5.",
     "pin": "D5",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Keypad wire 6 → UNO pin 4.",
     "pin": "D4",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Keypad wire 7 → UNO pin 3.",
     "pin": "D3",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Keypad wire 8 → UNO pin 2.",
     "pin": "D2",
     "pin2": null
    }
   ],
   "expect": "Each key you press shows up in the Serial Monitor: 1, 5, A, #, and so on.",
   "clues": [
    [
     "char hexaKeys[ROWS][COLS] = {...}",
     "A grid that says which character is at each row and column, just like the keypad looks."
    ],
    [
     "byte rowPins[ROWS] = {9, 8, 7, 6};",
     "The 4 row wires are on pins 9, 8, 7 and 6."
    ],
    [
     "char customKey = customKeypad.getKey();",
     "Asks the library 'was a key pressed?'. If yes, customKey holds it."
    ]
   ],
   "tryit": [
    "Turn on the L light (pin 13) only when someone presses #.",
    "Make a secret code: count how many correct keys in a row someone presses."
   ],
   "fix": [
    "Wrong keys show up? Your wires may be in a different order. Check wire 1 is on pin 9.",
    "Error about Keypad.h? Install the Keypad library (see the box above)."
   ],
   "quiz": {
    "q": "How many wires does the UNO need to read all 16 keys?",
    "options": [
     "16",
     "8",
     "4"
    ],
    "answer": 1,
    "why": "4 row wires + 4 column wires = 8 wires."
   },
   "code": "// Project 2.10: Secret keypad\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n/* @file CustomKeypad.pde\n|| @version 1.0\n|| @author Alexander Brevig\n|| @contact alexanderbrevig@gmail.com\n||\n|| @description\n|| | Demonstrates changing the keypad size and key values.\n|| #\n*/\n#include <Keypad.h>\n\nconst byte ROWS = 4; //four rows\nconst byte COLS = 4; //four columns\n//define the two-dimensional array on the buttons of the keypads\nchar hexaKeys[ROWS][COLS] = {\n  {'1','2','3','A'},\n  {'4','5','6','B'},\n  {'7','8','9','C'},\n  {'*','0','#','D'}\n};\nbyte rowPins[ROWS] = {9, 8, 7, 6}; //connect to the row pinouts of the keypad\nbyte colPins[COLS] = {5, 4, 3, 2}; //connect to the column pinouts of the keypad\n\n//initialize an instance of class NewKeypad\nKeypad customKeypad = Keypad( makeKeymap(hexaKeys), rowPins, colPins, ROWS, COLS); \n\nvoid setup(){\n  Serial.begin(9600);\n}\n  \nvoid loop(){\n  char customKey = customKeypad.getKey();\n  \n  if (customKey){\n    Serial.println(customKey);\n  }\n}\n"
  },
  {
   "id": "2.11",
   "title": "Weather station",
   "icon": "🌡️",
   "level": 2,
   "time": "15 min",
   "blurb": "Measure the temperature and humidity in your room.",
   "learn": [
    "Reading a digital sensor",
    "Decimal numbers (float)",
    "Checking for errors with isnan"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "dht11",
     1
    ],
    [
     "dupont",
     3
    ]
   ],
   "libs": [
    "dht"
   ],
   "serial": true,
   "steps": [
    {
     "kind": "place",
     "text": "Look at the DHT11 module's 3 pins: S (signal), the middle one (+), and − ."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "DHT11 S → UNO pin 2.",
     "pin": "D2",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "DHT11 middle pin (+) → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "DHT11 − → UNO GND.",
     "pin": "GND1",
     "pin2": null
    }
   ],
   "expect": "Every 2 seconds, the Serial Monitor shows something like: Temperature: 72.5 F (22.5 C)   Humidity: 41 %.",
   "clues": [
    [
     "DHT dht(DHTPIN, DHTTYPE);",
     "Makes a sensor object called dht on pin 2, and tells it we have a DHT11."
    ],
    [
     "float tempC = dht.readTemperature();",
     "A float is a number with a decimal point, like 22.5."
    ],
    [
     "if (isnan(humidity) || isnan(tempC))",
     "If the reading isn't a number, something went wrong, so we print a helpful message instead."
    ]
   ],
   "tryit": [
    "Breathe on the sensor and watch the humidity go up.",
    "Turn on the L light (pin 13) if it's warmer than 80 °F."
   ],
   "fix": [
    "'Can't read the sensor'? Check the S wire is on pin 2 and the + and − aren't swapped.",
    "Error about DHT.h? Install the DHT sensor library (see the box above)."
   ],
   "quiz": {
    "q": "What does humidity measure?",
    "options": [
     "How windy it is",
     "How much water is in the air",
     "How bright it is"
    ],
    "answer": 1,
    "why": "Humidity is the amount of water vapor in the air."
   },
   "code": "// Project 2.11: Weather station\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// DHT11 temperature and humidity sensor\n// Needs the \"DHT sensor library\" by Adafruit (see the library box above)\n\n#include <DHT.h>\n\n#define DHTPIN 2        // the sensor's S pin goes to pin 2\n#define DHTTYPE DHT11   // our sensor is the blue DHT11\n\nDHT dht(DHTPIN, DHTTYPE);\n\nvoid setup() {\n  Serial.begin(9600);\n  dht.begin();\n  Serial.println(\"Reading temperature and humidity...\");\n}\n\nvoid loop() {\n  delay(2000);   // the DHT11 likes a 2 second rest between readings\n\n  float humidity = dht.readHumidity();\n  float tempC = dht.readTemperature();       // Celsius\n  float tempF = dht.readTemperature(true);   // Fahrenheit\n\n  if (isnan(humidity) || isnan(tempC)) {     // isnan = \"is not a number\"\n    Serial.println(\"Can't read the sensor. Check the wires!\");\n    return;\n  }\n\n  Serial.print(\"Temperature: \");\n  Serial.print(tempF, 1);\n  Serial.print(\" F (\");\n  Serial.print(tempC, 1);\n  Serial.print(\" C)   Humidity: \");\n  Serial.print(humidity, 0);\n  Serial.println(\" %\");\n}\n"
  },
  {
   "id": "2.12",
   "title": "Joystick reader",
   "icon": "🕹️",
   "level": 2,
   "time": "15 min",
   "blurb": "See the numbers a game joystick makes as you push and click it.",
   "learn": [
    "Analog inputs (0 to 1023)",
    "X and Y directions",
    "analogRead"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "joystick",
     1
    ],
    [
     "dupont",
     5
    ]
   ],
   "serial": true,
   "steps": [
    {
     "kind": "wire",
     "color": "black",
     "text": "Joystick GND → UNO GND.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Joystick +5V → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Joystick VRx → UNO A0.",
     "pin": "A0",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Joystick VRy → UNO A1.",
     "pin": "A1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Joystick SW → UNO pin 2.",
     "pin": "D2",
     "pin2": null
    }
   ],
   "expect": "The Serial Monitor shows Switch, X-axis and Y-axis every second. In the middle, X and Y are around 512. Push the stick and they go toward 0 or 1023. Click the stick and Switch shows 0.",
   "clues": [
    [
     "analogRead(X_pin)",
     "Reads a number from 0 to 1023 depending on how far the stick is pushed."
    ],
    [
     "digitalWrite(SW_pin, HIGH);",
     "Turns on the pull-up for the click button, so it reads 1 normally and 0 when clicked."
    ],
    [
     "const int X_pin = 0;",
     "The X wire is on analog pin A0."
    ]
   ],
   "tryit": [
    "Change delay(1000) to delay(100) for faster updates.",
    "Print 'LEFT' when X is less than 100 and 'RIGHT' when it's more than 900."
   ],
   "fix": [
    "Numbers stuck at 0 or 1023? Check the 5V and GND wires.",
    "X and Y swapped? Swap the A0 and A1 wires."
   ],
   "quiz": {
    "q": "What number does analogRead give when the stick is in the middle?",
    "options": [
     "About 0",
     "About 512",
     "About 1023"
    ],
    "answer": 1,
    "why": "The middle is halfway between 0 and 1023."
   },
   "code": "// Project 2.12: Joystick reader\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// Arduino pin numbers\nconst int SW_pin = 2; // digital pin connected to switch output\nconst int X_pin = 0; // analog pin connected to X output\nconst int Y_pin = 1; // analog pin connected to Y output\n\nvoid setup() {\n  pinMode(SW_pin, INPUT);\n  digitalWrite(SW_pin, HIGH);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  Serial.print(\"Switch:  \");\n  Serial.print(digitalRead(SW_pin));\n  Serial.print(\"\\n\");\n  Serial.print(\"X-axis: \");\n  Serial.print(analogRead(X_pin));\n  Serial.print(\"\\n\");\n  Serial.print(\"Y-axis: \");\n  Serial.println(analogRead(Y_pin));\n  Serial.print(\"\\n\\n\");\n  delay(1000);\n}\n"
  },
  {
   "id": "2.13",
   "title": "Remote control decoder",
   "icon": "📡",
   "level": 2,
   "time": "15 min",
   "blurb": "Press buttons on the remote and see which one you pressed.",
   "learn": [
    "How infrared remotes send codes",
    "Hexadecimal numbers (like 0xFF629D)",
    "switch and case"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "ir",
     1
    ],
    [
     "remote",
     1
    ],
    [
     "dupont",
     3
    ]
   ],
   "serial": true,
   "codenote": "This is ELEGOO's newer version that needs no library. The UNO measures the light flashes itself!",
   "steps": [
    {
     "kind": "place",
     "text": "Pull the clear plastic tab out of the remote's battery slot."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "IR receiver S (signal) → UNO pin 2.",
     "pin": "D2",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "IR receiver middle pin (+) → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "IR receiver − → UNO GND.",
     "pin": "GND1",
     "pin2": null
    }
   ],
   "expect": "Point the remote at the receiver and press buttons. The Serial Monitor shows the code and the button's name, like VOL+ or 5.",
   "clues": [
    [
     "readPulse(LOW)",
     "Measures how long the signal stays LOW. Remotes send a pattern of short and long flashes."
    ],
    [
     "if (bitHigh > 1000) code |= 1;",
     "A long gap means 1 and a short gap means 0. 32 of them make the button's code."
    ],
    [
     "case 0xFF629D: Serial.println(\"VOL+\");",
     "0x means the number is written in hexadecimal (base 16). Each button has its own code."
    ]
   ],
   "tryit": [
    "Make button 1 turn the L light (pin 13) on and button 0 turn it off.",
    "Try your TV remote. Does it show OTHER BUTTON?"
   ],
   "fix": [
    "Nothing shows up? Check the S wire is on pin 2 and the battery tab is out.",
    "Lots of OTHER BUTTON? Hold the remote closer and point it straight at the receiver."
   ],
   "quiz": {
    "q": "What kind of light does a remote control use?",
    "options": [
     "Ultraviolet",
     "Infrared",
     "Green laser"
    ],
    "answer": 1,
    "why": "Infrared light is invisible to our eyes, but cameras and the IR receiver can see it."
   },
   "code": "// Project 2.13: Remote control decoder\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\nconst int IR = 2;  // IR receiver data pin\n\n/**\n * @brief Read the duration of a specific logic level (HIGH/LOW)\n * @param level Target logic level to read (HIGH/LOW)\n * @param timeout Maximum waiting time in microseconds (default: 20000us = 20ms)\n * @return Duration of the level in microseconds, 0 if timeout\n */\nunsigned long readPulse(int level, unsigned long timeout = 20000) {\n  unsigned long start = micros();  // Record start time in microseconds\n  // Wait until level changes or timeout\n  while (digitalRead(IR) == level) {\n    if (micros() - start > timeout) return 0;  // Return 0 on timeout\n  }\n  return micros() - start;  // Return the actual duration of the level\n}\n\nvoid setup() {\n  Serial.begin(9600);  // Initialize serial communication at 9600 baud rate\n  pinMode(IR, INPUT);  // Set IR pin as input\n  Serial.println(\"NEC decoder started...\");\n}\n\nvoid loop() {\n  // Wait for NEC leader code LOW (9ms)\n  if (digitalRead(IR) == LOW) {\n    unsigned long lowTime = readPulse(LOW);\n    // Validate leader code LOW duration (8ms ~ 10ms, target: 9ms)\n    if (lowTime < 8000 || lowTime > 10000) return;\n\n    // Read leader code HIGH (4.5ms)\n    unsigned long highTime = readPulse(HIGH);\n    // Validate leader code HIGH duration (4ms ~ 5ms, target: 4.5ms)\n    if (highTime < 4000 || highTime > 5000) return;\n\n    // Start reading 32-bit data (16-bit address + 16-bit command)\n    unsigned long code = 0;\n\n    for (int i = 0; i < 32; i++) {\n      // Each bit starts with 560us LOW\n      unsigned long bitLow = readPulse(LOW);\n      // Validate bit LOW duration (400us ~ 700us, target: 560us)\n      if (bitLow < 400 || bitLow > 700) return;\n\n      // Then read HIGH duration: 560us = 0, 1680us = 1\n      unsigned long bitHigh = readPulse(HIGH);\n      if (bitHigh == 0) return;  // Return if timeout\n\n      code <<= 1;  // Shift left to make room for new bit\n      if (bitHigh > 1000) code |= 1;  // Long HIGH (1680us) = bit 1\n      else code |= 0;                 // Short HIGH (560us) = bit 0\n    }\n\n    // Print decoded code in hexadecimal format\n    Serial.print(\"Received code: 0x\");\n    Serial.println(code, HEX);\n\n    // Match code to corresponding button\n    switch (code) {\n      case 0xFFA25D: Serial.println(\"POWER\"); break;\n      case 0xFFE21D: Serial.println(\"FUNC/STOP\"); break;\n      case 0xFF629D: Serial.println(\"VOL+\"); break;\n      case 0xFF22DD: Serial.println(\"FAST BACK\"); break;\n      case 0xFF02FD: Serial.println(\"PAUSE\"); break;\n      case 0xFFC23D: Serial.println(\"FAST FORWARD\"); break;\n      case 0xFFE01F: Serial.println(\"DOWN\"); break;\n      case 0xFFA857: Serial.println(\"VOL-\"); break;\n      case 0xFF906F: Serial.println(\"UP\"); break;\n      case 0xFF9867: Serial.println(\"EQ\"); break;\n      case 0xFFB04F: Serial.println(\"ST/REPT\"); break;\n      case 0xFF6897: Serial.println(\"0\"); break;\n      case 0xFF30CF: Serial.println(\"1\"); break;\n      case 0xFF18E7: Serial.println(\"2\"); break;\n      case 0xFF7A85: Serial.println(\"3\"); break;\n      case 0xFF10EF: Serial.println(\"4\"); break;\n      case 0xFF38C7: Serial.println(\"5\"); break;\n      case 0xFF5AA5: Serial.println(\"6\"); break;\n      case 0xFF42BD: Serial.println(\"7\"); break;\n      case 0xFF4AB5: Serial.println(\"8\"); break;\n      case 0xFF52AD: Serial.println(\"9\"); break;\n      case 0xFFFFFFFF: Serial.println(\"REPEAT\"); break;\n      default: Serial.println(\"OTHER BUTTON\"); break;\n    }\n\n    delay(150);  // Debounce delay to avoid duplicate readings\n  }\n}\n"
  },
  {
   "id": "2.14",
   "title": "Motion and tilt sensor",
   "icon": "🧭",
   "level": 3,
   "time": "15 min",
   "blurb": "Read the motion chip that feels tilting and turning.",
   "learn": [
    "I2C: talking on just 2 wires (SDA and SCL)",
    "Acceleration and rotation",
    "Negative numbers"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "gyro",
     1
    ],
    [
     "dupont",
     4
    ]
   ],
   "serial": true,
   "steps": [
    {
     "kind": "wire",
     "color": "red",
     "text": "Module VCC → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Module GND → UNO GND.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Module SCL → UNO A5.",
     "pin": "A5",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Module SDA → UNO A4.",
     "pin": "A4",
     "pin2": null
    }
   ],
   "expect": "The Serial Monitor shows AcX, AcY, AcZ (tilting), Tmp (temperature) and GyX, GyY, GyZ (turning) every half second. Tilt the module and the numbers change.",
   "clues": [
    [
     "Wire.begin();",
     "Starts I2C, a way for chips to talk using just two wires: SDA (data) and SCL (clock)."
    ],
    [
     "Wire.write(0x6B); Wire.write(0);",
     "Wakes up the motion chip. It starts out asleep to save power."
    ],
    [
     "AcX=Wire.read()<<8|Wire.read();",
     "Each value comes in two halves (bytes). This sticks the two halves together into one number."
    ]
   ],
   "tryit": [
    "Lay it flat, then flip it upside down. Which number changes from + to −?",
    "Turn on the L light (pin 13) when AcX is bigger than 8000 (tilted)."
   ],
   "fix": [
    "All numbers are 0 or -1? Check SDA is on A4 and SCL on A5.",
    "Your module may have extra pins (like XDA, XCL, AD0, INT). Leave those empty."
   ],
   "quiz": {
    "q": "Which two UNO pins carry I2C signals?",
    "options": [
     "A4 and A5",
     "D0 and D1",
     "5V and GND"
    ],
    "answer": 0,
    "why": "On the UNO, SDA is A4 and SCL is A5."
   },
   "code": "// Project 2.14: Motion and tilt sensor\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// MPU-6050 Short Example Sketch\n//www.elegoo.com\n//2016.12.9\n\n#include<Wire.h>\nconst int MPU_addr=0x68;  // I2C address of the MPU-6050\nint16_t AcX,AcY,AcZ,Tmp,GyX,GyY,GyZ;\nvoid setup(){\n  Wire.begin();\n  Wire.beginTransmission(MPU_addr);\n  Wire.write(0x6B);  // PWR_MGMT_1 register\n  Wire.write(0);     // set to zero (wakes up the MPU-6050)\n  Wire.endTransmission(true);\n  Serial.begin(9600);\n}\nvoid loop(){\n  Wire.beginTransmission(MPU_addr);\n  Wire.write(0x3B);  // starting with register 0x3B (ACCEL_XOUT_H)\n  Wire.endTransmission(false);\n  Wire.requestFrom(MPU_addr,14,true);  // request a total of 14 registers\n  AcX=Wire.read()<<8|Wire.read();  // 0x3B (ACCEL_XOUT_H) & 0x3C (ACCEL_XOUT_L)    \n  AcY=Wire.read()<<8|Wire.read();  // 0x3D (ACCEL_YOUT_H) & 0x3E (ACCEL_YOUT_L)\n  AcZ=Wire.read()<<8|Wire.read();  // 0x3F (ACCEL_ZOUT_H) & 0x40 (ACCEL_ZOUT_L)\n  Tmp=Wire.read()<<8|Wire.read();  // 0x41 (TEMP_OUT_H) & 0x42 (TEMP_OUT_L)\n  GyX=Wire.read()<<8|Wire.read();  // 0x43 (GYRO_XOUT_H) & 0x44 (GYRO_XOUT_L)\n  GyY=Wire.read()<<8|Wire.read();  // 0x45 (GYRO_YOUT_H) & 0x46 (GYRO_YOUT_L)\n  GyZ=Wire.read()<<8|Wire.read();  // 0x47 (GYRO_ZOUT_H) & 0x48 (GYRO_ZOUT_L)\n  Serial.print(\"AcX = \"); Serial.print(AcX);\n  Serial.print(\" | AcY = \"); Serial.print(AcY);\n  Serial.print(\" | AcZ = \"); Serial.print(AcZ);\n  Serial.print(\" | Tmp = \"); Serial.print(Tmp/340.00+36.53);  //From the datasheet of MPU6050, we can know the temperature formula\n  Serial.print(\" | GyX = \"); Serial.print(GyX);\n  Serial.print(\" | GyY = \"); Serial.print(GyY);\n  Serial.print(\" | GyZ = \"); Serial.println(GyZ);\n  \n  delay(500);\n  \n}\n"
  },
  {
   "id": "2.15",
   "title": "Motion detector",
   "icon": "🚶",
   "level": 2,
   "time": "10 min",
   "blurb": "Light up when someone walks by, like a security light.",
   "learn": [
    "How PIR sensors see body heat",
    "Warm-up time for sensors",
    "Copying an input to an output"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "pir",
     1
    ],
    [
     "dupont",
     3
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Gently pull off the white dome to read the 3 pin labels (VCC, OUT, GND), then put it back on."
    },
    {
     "kind": "place",
     "text": "Find the little jumper on the sensor and set it to H (repeat trigger) if you can."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Sensor VCC → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Sensor OUT → UNO pin 6.",
     "pin": "D6",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Sensor GND → UNO GND.",
     "pin": "GND1",
     "pin2": null
    }
   ],
   "expect": "Wait about one minute for the sensor to warm up. Then wave your hand: the L light on the UNO turns on. Hold still and it turns off after a few seconds.",
   "clues": [
    [
     "pirValue = digitalRead(pirPin);",
     "Reads the sensor: HIGH means it saw motion."
    ],
    [
     "digitalWrite(ledPin, pirValue);",
     "Copies what the sensor says straight onto the L light."
    ]
   ],
   "tryit": [
    "Add the active buzzer on pin 12 so it beeps when it sees motion.",
    "Turn the orange knobs on the sensor to change how long it stays on and how far it sees."
   ],
   "fix": [
    "Light stays on all the time? Wait the full minute, and keep still.",
    "Never turns on? Double-check VCC and GND aren't swapped."
   ],
   "quiz": {
    "q": "What does a PIR sensor actually notice?",
    "options": [
     "Sound",
     "Moving body heat",
     "Colors"
    ],
    "answer": 1,
    "why": "It watches for invisible infrared heat that moves."
   },
   "code": "// Project 2.15: Motion detector\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// PIR motion sensor (HC-SR501)\n// When it sees movement, the \"L\" light on the UNO turns on.\n\nint ledPin = 13;   // the little \"L\" light on the UNO\nint pirPin = 6;    // the sensor's OUT pin\nint pirValue;      // a place to keep what the sensor says\n\nvoid setup() {\n  pinMode(ledPin, OUTPUT);\n  pinMode(pirPin, INPUT);\n  digitalWrite(ledPin, LOW);\n}\n\nvoid loop() {\n  pirValue = digitalRead(pirPin);   // HIGH = motion, LOW = no motion\n  digitalWrite(ledPin, pirValue);   // copy it to the light\n}\n"
  },
  {
   "id": "2.16",
   "title": "RFID card reader",
   "icon": "💳",
   "level": 3,
   "time": "20 min",
   "blurb": "Read the secret ID number hidden in your RFID card and key tag.",
   "learn": [
    "How RFID cards work with no battery",
    "SPI: a fast way for chips to talk",
    "Why some parts need 3.3V"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "rfid",
     1
    ],
    [
     "dupont",
     7
    ],
    [
     "breadboard",
     1
    ]
   ],
   "libs": [
    "mfrc522"
   ],
   "serial": true,
   "codenote": "We made ELEGOO's example simpler: this version just reads the card's ID (theirs also tries to change special cards).",
   "steps": [
    {
     "kind": "place",
     "text": "If your reader's pins point straight out, plug the female ends of the wires right onto them."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Reader 3.3V → UNO 3.3V. NOT 5V!",
     "pin": "3V3",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "Reader RST → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Reader GND → UNO GND.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Reader IRQ: leave it empty."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Reader MISO → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Reader MOSI → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Reader SCK → UNO pin 13.",
     "pin": "D13",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "purple",
     "text": "Reader SDA → UNO pin 10.",
     "pin": "D10",
     "pin2": null
    }
   ],
   "expect": "Hold the card or the blue tag flat on the reader. The Serial Monitor prints something like Card ID: 4A 2F 9C 11. Every card has a different ID.",
   "clues": [
    [
     "MFRC522 rfid(SS_PIN, RST_PIN);",
     "Makes a reader object that uses pin 10 (SDA/SS) and pin 9 (RST)."
    ],
    [
     "rfid.PICC_IsNewCardPresent()",
     "Asks the reader 'is there a new card near you?'"
    ],
    [
     "Serial.print(rfid.uid.uidByte[i], HEX);",
     "Prints each piece of the ID in hexadecimal."
    ]
   ],
   "tryit": [
    "Write down your card's ID. Make the L light (pin 13) turn on only for that card.",
    "Add the buzzer to beep when any card is read."
   ],
   "fix": [
    "Nothing happens? Check every wire. SPI needs all of them right.",
    "Error about MFRC522.h? Install the MFRC522 library (see the box above)."
   ],
   "quiz": {
    "q": "Which power pin does the RFID reader use?",
    "options": [
     "5V",
     "3.3V",
     "VIN"
    ],
    "answer": 1,
    "why": "The RC522 is a 3.3V part. 5V can damage it."
   },
   "code": "// Project 2.16: RFID card reader\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// RC522 RFID reader: read the secret ID inside a card or key tag\n// Needs the \"MFRC522\" library (see the library box above)\n\n#include <SPI.h>\n#include <MFRC522.h>\n\n#define RST_PIN 9    // RST pin on the reader\n#define SS_PIN  10   // SDA pin on the reader\n\nMFRC522 rfid(SS_PIN, RST_PIN);\n\nvoid setup() {\n  Serial.begin(9600);\n  SPI.begin();          // start the SPI \"phone line\" to the reader\n  rfid.PCD_Init();      // wake up the reader\n  Serial.println(\"Hold a card or key tag near the reader...\");\n}\n\nvoid loop() {\n  // Is there a new card? If not, check again in a moment.\n  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) {\n    delay(50);\n    return;\n  }\n\n  // Print the card's ID number\n  Serial.print(\"Card ID:\");\n  for (byte i = 0; i < rfid.uid.size; i++) {\n    Serial.print(rfid.uid.uidByte[i] < 0x10 ? \" 0\" : \" \");\n    Serial.print(rfid.uid.uidByte[i], HEX);\n  }\n  Serial.println();\n\n  rfid.PICC_HaltA();   // tell the card we're done\n  delay(1000);\n}\n"
  },
  {
   "id": "2.17",
   "title": "8 LEDs with a shift register",
   "icon": "🔲",
   "level": 3,
   "time": "35 min",
   "blurb": "Light up 8 LEDs one after another using only 3 UNO pins.",
   "learn": [
    "How a shift register works",
    "Bits and bytes",
    "shiftOut and bitSet"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "ic595",
     1
    ],
    [
     "led",
     8
    ],
    [
     "resistor",
     "8 × 220Ω"
    ],
    [
     "jumper",
     14
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Push the 74HC595 chip across the middle gap of the breadboard with its notch on the left. Pin 1 is bottom-left. Pins count left to right along the bottom (1 to 8), then right to left along the top (9 to 16)."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → breadboard + rail (red).",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail (blue).",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Chip pin 16 (VCC) → + rail. Chip pin 10 (MR) → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Chip pin 8 (GND) → − rail. Chip pin 13 (OE) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Chip pin 14 (DS, data) → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Chip pin 12 (ST_CP, latch) → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Chip pin 11 (SH_CP, clock) → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Put 8 LEDs in a line on the breadboard, each in its own row, long legs on the same side."
    },
    {
     "kind": "wire",
     "color": "white",
     "text": "Chip pin 15 (Q0) → LED 1 long leg. Chip pins 1, 2, 3, 4, 5, 6, 7 (Q1 to Q7) → LEDs 2 to 8 long legs, in order.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Connect each LED's short leg to the − rail through a 220Ω resistor (8 resistors in all)."
    }
   ],
   "expect": "The LEDs light up one by one until all 8 are on, then they all go off, and it starts again.",
   "clues": [
    [
     "byte leds = 0;",
     "A byte is 8 on/off switches (bits). One bit for each LED. 0 means all off."
    ],
    [
     "bitSet(leds, i);",
     "Turns on bit number i, which will turn on LED number i."
    ],
    [
     "shiftOut(dataPin, clockPin, LSBFIRST, leds);",
     "Sends the 8 bits to the chip, one at a time."
    ],
    [
     "digitalWrite(latchPin, HIGH);",
     "Says 'go!' so all 8 LEDs update at the same moment."
    ]
   ],
   "tryit": [
    "Change tDelay to 500 for a slower show.",
    "Make the lights go the other way by changing LSBFIRST to MSBFIRST."
   ],
   "fix": [
    "Nothing lights? Check chip pins 16 and 10 go to + and pins 8 and 13 go to −.",
    "Some LEDs never light? Check those LEDs' direction and resistors.",
    "Check the chip notch is on the left."
   ],
   "quiz": {
    "q": "How many UNO pins control all 8 LEDs?",
    "options": [
     "8",
     "3",
     "1"
    ],
    "answer": 1,
    "why": "Data, clock and latch: just 3 pins!"
   },
   "code": "// Project 2.17: 8 LEDs with a shift register\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\nint tDelay = 100;\nint latchPin = 11;      // (11) ST_CP [RCK] on 74HC595\nint clockPin = 9;      // (9) SH_CP [SCK] on 74HC595\nint dataPin = 12;     // (12) DS [S1] on 74HC595\n\nbyte leds = 0;\n/*   The most common method of using 74CH595\n *   lctchPin->LOW : Begin transmitting signals.\n *   shiftOut(dataPin, clockPin, bitOrder, value)\n *   dataPin: the pin on which to output each bit. Allowed data types: int.\n *   clockPin: the pin to toggle once the dataPin has been set to the correct value. Allowed data types: int.\n *   bitOrder: which order to shift out the bits; either MSBFIRST or LSBFIRST. (Most Significant Bit First, or, Least Significant Bit First).\n *   value: the data to shift out. Allowed data types: byte. \n *   lctchPin->HIch : The end of the transmission signal.\n*/\nvoid updateShiftRegister()\n{\n   digitalWrite(latchPin, LOW);\n   shiftOut(dataPin, clockPin, LSBFIRST, leds);\n   digitalWrite(latchPin, HIGH);\n}\n\nvoid setup() \n{\n  pinMode(latchPin, OUTPUT);\n  pinMode(dataPin, OUTPUT);  \n  pinMode(clockPin, OUTPUT);\n}\n\nvoid loop() \n{\n  //Turn off all led\n  leds = 0;\n  updateShiftRegister();\n  delay(tDelay);\n  //Create a for loop:i 0 through 7 have gradually increased\n  for (int i = 0; i < 8; i++)\n  {\n    //turn on the led with the i transform\n    bitSet(leds, i);\n    updateShiftRegister();\n    delay(tDelay);\n  }\n}\n"
  },
  {
   "id": "2.18",
   "title": "Type to light LEDs",
   "icon": "⌨️",
   "level": 3,
   "time": "10 min",
   "blurb": "Use the same 8-LED circuit, but type numbers on your computer to choose which LEDs turn on.",
   "learn": [
    "Sending commands from the computer",
    "Characters vs numbers",
    "Building on an old project"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "ic595",
     1
    ],
    [
     "led",
     8
    ],
    [
     "resistor",
     "8 × 220Ω"
    ],
    [
     "jumper",
     14
    ]
   ],
   "serial": true,
   "intro": "Keep your circuit from project 2.17. The wiring is exactly the same!",
   "steps": [
    {
     "kind": "place",
     "text": "Push the 74HC595 chip across the middle gap of the breadboard with its notch on the left. Pin 1 is bottom-left. Pins count left to right along the bottom (1 to 8), then right to left along the top (9 to 16)."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → breadboard + rail (red).",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail (blue).",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Chip pin 16 (VCC) → + rail. Chip pin 10 (MR) → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Chip pin 8 (GND) → − rail. Chip pin 13 (OE) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Chip pin 14 (DS, data) → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Chip pin 12 (ST_CP, latch) → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Chip pin 11 (SH_CP, clock) → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Put 8 LEDs in a line on the breadboard, each in its own row, long legs on the same side."
    },
    {
     "kind": "wire",
     "color": "white",
     "text": "Chip pin 15 (Q0) → LED 1 long leg. Chip pins 1, 2, 3, 4, 5, 6, 7 (Q1 to Q7) → LEDs 2 to 8 long legs, in order.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Connect each LED's short leg to the − rail through a 220Ω resistor (8 resistors in all)."
    }
   ],
   "expect": "In the Serial Monitor, type a number from 0 to 7 and press Enter. That LED turns on. Type x to turn them all off.",
   "clues": [
    [
     "char ch = Serial.read();",
     "Reads one character you typed."
    ],
    [
     "int led = ch - '0';",
     "Turns the character '3' into the number 3. Characters are stored as codes, and subtracting '0' fixes that."
    ],
    [
     "if (ch == 'x')",
     "If you typed x, clear all the LEDs."
    ]
   ],
   "tryit": [
    "Add the letter a to turn ALL the LEDs on (hint: leds = 255;).",
    "Make typing a number turn that LED off if it's already on (hint: bitClear)."
   ],
   "fix": [
    "Nothing happens when you type? Set the Serial Monitor to 9600 baud.",
    "If 2.17 worked, the wiring is fine."
   ],
   "quiz": {
    "q": "What does leds = 0 do?",
    "options": [
     "Turns all LEDs off",
     "Turns LED 0 on",
     "Nothing"
    ],
    "answer": 0,
    "why": "All 8 bits become 0, so every LED goes off."
   },
   "code": "// Project 2.18: Type to light LEDs\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\nint latchPin = 11;\nint clockPin = 9;\nint dataPin = 12;\n\nbyte leds = 0;\n/*   The most common method of using 74CH595\n *   lctchPin->LOW : Begin transmitting signals.\n *   shiftOut(dataPin, clockPin, bitOrder, value)\n *   dataPin: the pin on which to output each bit. Allowed data types: int.\n *   clockPin: the pin to toggle once the dataPin has been set to the correct value. Allowed data types: int.\n *   bitOrder: which order to shift out the bits; either MSBFIRST or LSBFIRST. (Most Significant Bit First, or, Least Significant Bit First).\n *   value: the data to shift out. Allowed data types: byte. \n *   lctchPin->HIch : The end of the transmission signal.\n*/\nvoid updateShiftRegister()\n{\n   digitalWrite(latchPin, LOW);\n   shiftOut(dataPin, clockPin, LSBFIRST, leds);\n   digitalWrite(latchPin, HIGH);\n}\nvoid setup() \n{\n  pinMode(latchPin, OUTPUT);\n  pinMode(dataPin, OUTPUT);  \n  pinMode(clockPin, OUTPUT);\n  updateShiftRegister();\n  Serial.begin(9600);\n  while (! Serial); // Wait untilSerial is ready - Leonardo\n  Serial.println(\"Enter LED Number 0 to 7 or 'x' to clear\");\n}\n\nvoid loop() \n{\n  if (Serial.available())//judge the serial if receive data\n  {\n    char ch = Serial.read();//Read serial data and save it in \"ch\"\n    \n    if (ch >= '0' && ch <= '7')  //If the data of \"ch\" is the character'0'~character'7'\n    {\n      int led = ch - '0'; //Converting strings to binary numbers  example: '0' -> 0 or '1' -> 1\n      bitSet(leds, led);\n      updateShiftRegister();\n      Serial.print(\"Turned on LED \");\n      Serial.println(led);\n    }\n    if (ch == 'x')\n    {\n      leds = 0;\n      updateShiftRegister();\n      Serial.println(\"Cleared\");\n    }\n  }\n}\n"
  },
  {
   "id": "2.19",
   "title": "Fan motor with speed control",
   "icon": "🌀",
   "level": 3,
   "time": "35 min",
   "blurb": "Spin a fan forwards and backwards, and change its speed.",
   "learn": [
    "Why motors need a driver chip",
    "Changing direction",
    "Speed control with PWM"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "l293d",
     1
    ],
    [
     "motor",
     1
    ],
    [
     "powermod",
     1
    ],
    [
     "adapter",
     1
    ],
    [
     "jumper",
     5
    ]
   ],
   "safety": "Motors use more power than the UNO can give. That's why we use the power supply module and the L293D chip. Keep fingers away from the spinning fan.",
   "steps": [
    {
     "kind": "place",
     "text": "Push the power supply module onto one end of the breadboard so its pins go into both sets of rails. Make sure its + lines up with the red rails."
    },
    {
     "kind": "place",
     "text": "Set both yellow jumpers on the module to 5V."
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail (blue). This lets the UNO and the module share the same ground.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Push the L293D chip across the middle gap with its notch on the left. Pin 1 is bottom-left, and pins count along the bottom (1 to 8), then back along the top (9 to 16)."
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "Chip pin 1 (Enable 1) → UNO pin 5.",
     "pin": "D5",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Chip pin 2 (Input 1) → UNO pin 3.",
     "pin": "D3",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Chip pin 7 (Input 2) → UNO pin 4.",
     "pin": "D4",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Chip pins 4 and 5 (GND) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Chip pin 8 (motor power) → + rail. Chip pin 16 (chip power) → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "white",
     "text": "Chip pin 3 (Output 1) → one motor wire. Chip pin 6 (Output 2) → the other motor wire.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Push the fan blade onto the motor. Plug the 9V adapter into the power module and press its power button."
    }
   ],
   "expect": "The fan goes back and forth, then spins one way, slows to a stop, spins the other way, then speeds up and slows down in steps. The Serial Monitor tells you which part is running.",
   "clues": [
    [
     "digitalWrite(DIRA,HIGH); digitalWrite(DIRB,LOW);",
     "Sends power through the motor one way. Swap HIGH and LOW and it spins the other way."
    ],
    [
     "digitalWrite(ENABLE,LOW);",
     "Turns off the motor. It coasts to a slow stop."
    ],
    [
     "analogWrite(ENABLE,128);",
     "PWM on the enable pin sets the speed. 255 is full speed, 128 is about half."
    ]
   ],
   "tryit": [
    "Make the fan spin at full speed for 5 seconds, then stop.",
    "Find the slowest speed where the fan still turns."
   ],
   "fix": [
    "Motor doesn't move? Is the power module turned on (its light lit)?",
    "Check that UNO GND goes to the − rail.",
    "Check the chip notch is on the left."
   ],
   "quiz": {
    "q": "Why don't we connect the motor straight to a UNO pin?",
    "options": [
     "Motors need more power than a pin can give",
     "Motors only work at night",
     "The wire is too short"
    ],
    "answer": 0,
    "why": "UNO pins give only a tiny bit of power. The L293D and power module handle the big power."
   },
   "code": "// Project 2.19: Fan motor with speed control\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n/************************\nExercise the motor using\nthe L293D chip\n************************/\n\n#define ENABLE 5\n#define DIRA 3\n#define DIRB 4\n\nint i;\n \nvoid setup() {\n  //---set pin direction\n  pinMode(ENABLE,OUTPUT);\n  pinMode(DIRA,OUTPUT);\n  pinMode(DIRB,OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  //---back and forth example\n    Serial.println(\"One way, then reverse\");\n    digitalWrite(ENABLE,HIGH); // enable on\n    for (i=0;i<5;i++) {\n    digitalWrite(DIRA,HIGH); //one way\n    digitalWrite(DIRB,LOW);\n    delay(500);\n    digitalWrite(DIRA,LOW);  //reverse\n    digitalWrite(DIRB,HIGH);\n    delay(500);\n  }\n  digitalWrite(ENABLE,LOW); // disable\n  delay(2000);\n\n  Serial.println(\"fast Slow example\");\n  //---fast/slow stop example\n  digitalWrite(ENABLE,HIGH); //enable on\n  digitalWrite(DIRA,HIGH); //one way\n  digitalWrite(DIRB,LOW);\n  delay(3000);\n  digitalWrite(ENABLE,LOW); //slow stop\n  delay(1000);\n  digitalWrite(ENABLE,HIGH); //enable on\n  digitalWrite(DIRA,LOW); //one way\n  digitalWrite(DIRB,HIGH);\n  delay(3000);\n  digitalWrite(DIRA,LOW); //fast stop\n  delay(2000);\n\n  Serial.println(\"PWM full then slow\");\n  //---PWM example, full speed then slow\n  analogWrite(ENABLE,255); //enable on\n  digitalWrite(DIRA,HIGH); //one way\n  digitalWrite(DIRB,LOW);\n  delay(2000);\n  analogWrite(ENABLE,180); //half speed\n  delay(2000);\n  analogWrite(ENABLE,128); //half speed\n  delay(2000);\n  analogWrite(ENABLE,50); //half speed\n  delay(2000);\n  analogWrite(ENABLE,128); //half speed\n  delay(2000);\n  analogWrite(ENABLE,180); //half speed\n  delay(2000);\n  analogWrite(ENABLE,255); //half speed\n  delay(2000);\n  digitalWrite(ENABLE,LOW); //all done\n  delay(10000);\n}\n"
  },
  {
   "id": "2.20",
   "title": "Stepper motor turns",
   "icon": "⚙️",
   "level": 3,
   "time": "25 min",
   "blurb": "Turn a motor exactly one full turn one way, then one full turn back.",
   "learn": [
    "How stepper motors move in steps",
    "Using the Stepper library",
    "Steps per turn"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "stepper",
     1
    ],
    [
     "uln2003",
     1
    ],
    [
     "powermod",
     1
    ],
    [
     "adapter",
     1
    ],
    [
     "dupont",
     6
    ],
    [
     "jumper",
     2
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Push the power supply module onto one end of the breadboard so its pins go into both sets of rails. Make sure its + lines up with the red rails."
    },
    {
     "kind": "place",
     "text": "Set both yellow jumpers on the module to 5V."
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail (blue). This lets the UNO and the module share the same ground.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Plug the stepper motor's white plug into the driver board. It only fits one way."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Driver IN1 → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Driver IN2 → UNO pin 10.",
     "pin": "D10",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Driver IN3 → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "purple",
     "text": "Driver IN4 → UNO pin 8.",
     "pin": "D8",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Driver + → breadboard + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Driver − → breadboard − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Plug the 9V adapter into the power module and press its power button."
    }
   ],
   "expect": "The motor turns one full slow turn clockwise, waits half a second, then turns all the way back. The small LEDs on the driver board flicker as it moves.",
   "clues": [
    [
     "const int stepsPerRevolution = 2048;",
     "This motor takes 2048 tiny steps to go all the way around once."
    ],
    [
     "Stepper myStepper(stepsPerRevolution, 11, 9, 10, 8);",
     "The odd order 11, 9, 10, 8 is on purpose. It switches the coils in the right order."
    ],
    [
     "myStepper.step(-stepsPerRevolution);",
     "A negative number of steps turns the other way."
    ]
   ],
   "tryit": [
    "Turn just a quarter turn (512 steps).",
    "Make a clock hand: step 34 steps every second (2048 ÷ 60)."
   ],
   "fix": [
    "Motor buzzes but doesn't turn? Check the IN1 to IN4 wires are on 11, 10, 9, 8.",
    "Nothing at all? Is the power module on?"
   ],
   "quiz": {
    "q": "How many steps make one full turn for this motor?",
    "options": [
     "360",
     "100",
     "2048"
    ],
    "answer": 2,
    "why": "The kit's stepper needs 2048 steps for one turn."
   },
   "code": "// Project 2.20: Stepper motor turns\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n/*\n  Stepper Motor Control - one revolution\n\n  This program drives a unipolar or bipolar stepper motor.\n  The motor is attached to digital pins 8 - 11 of the Arduino.\n\n  The motor should revolve one revolution in one direction, then\n  one revolution in the other direction.\n\n*/\n\n#include <Stepper.h>\n\nconst int stepsPerRevolution = 2048;  // change this to fit the number of steps per revolution\nconst int rolePerMinute = 15;         // Adjustable range of 28BYJ-48 stepper is 0~17 rpm\n\n// initialize the stepper library on pins 8 through 11:\nStepper myStepper(stepsPerRevolution, 11, 9, 10, 8);\n\nvoid setup() {\n  myStepper.setSpeed(rolePerMinute);\n  // initialize the serial port:\n  Serial.begin(9600);\n}\n\nvoid loop() {  \n  // step one revolution in one direction:\n  Serial.println(\"clockwise\");\n  myStepper.step(stepsPerRevolution);\n  delay(500);\n\n  // step one revolution in the other direction:\n  Serial.println(\"counterclockwise\");\n  myStepper.step(-stepsPerRevolution);\n  delay(500);\n}\n"
  },
  {
   "id": "2.21",
   "title": "Water level detector",
   "icon": "💧",
   "level": 2,
   "time": "10 min",
   "blurb": "Measure how deep the water is in a cup.",
   "learn": [
    "Analog sensors",
    "Only printing when something changes"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "water",
     1
    ],
    [
     "dupont",
     3
    ]
   ],
   "serial": true,
   "codenote": "ELEGOO's download for this one is broken, so we rebuilt the code from the lesson. It works the same way.",
   "safety": "Only the striped part of the sensor goes in the water. Keep the UNO, wires and the top of the sensor dry. Ask a grown-up to help.",
   "steps": [
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Sensor S → UNO A0.",
     "pin": "A0",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Sensor + → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Sensor − → UNO GND.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Get a small cup with a little water, on a towel, away from the UNO."
    }
   ],
   "expect": "The Serial Monitor prints ADC0 level is ... whenever the reading changes. Dip the sensor slowly deeper and the number goes up.",
   "clues": [
    [
     "int value = analogRead(adc_id);",
     "Reads the sensor on A0: a number from 0 (dry) up to several hundred (wet)."
    ],
    [
     "if (... (HistoryValue - value) > 10 ...)",
     "Only prints if the number changed by more than 10, so the screen doesn't fill up."
    ],
    [
     "sprintf(printBuffer, \"ADC%d level is %d\\n\", ...);",
     "Builds a sentence with the numbers stuck in where the %d marks are."
    ]
   ],
   "tryit": [
    "Turn on the L light (pin 13) when the value goes over 300.",
    "Make the buzzer beep when the water gets too high: a flood alarm!"
   ],
   "fix": [
    "Always 0? Check the S wire is on A0.",
    "Number never changes? Dip it deeper, and make sure + and − are right."
   ],
   "quiz": {
    "q": "What happens to the reading when the sensor goes deeper in water?",
    "options": [
     "It goes up",
     "It goes down",
     "It stays the same"
    ],
    "answer": 0,
    "why": "More wet stripes let more electricity through, so the number gets bigger."
   },
   "code": "// Project 2.21: Water level detector\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// Water Level Sensor - rebuilt from the Elegoo 2.21 lesson\n// (Elegoo's download link for this file is broken.)\n// Sensor S pin -> A0, + -> 5V, - -> GND\n\nint adc_id = 0;          // read from analog pin A0\nint HistoryValue = 0;    // last value we printed\nchar printBuffer[128];   // space to build the message\n\nvoid setup()\n{\n  Serial.begin(9600);\n}\n\nvoid loop()\n{\n  int value = analogRead(adc_id); // get adc value\n\n  // only print when the value changed by more than 10\n  if (((HistoryValue >= value) && ((HistoryValue - value) > 10)) ||\n      ((HistoryValue < value) && ((value - HistoryValue) > 10)))\n  {\n    sprintf(printBuffer, \"ADC%d level is %d\\n\", adc_id, value);\n    Serial.print(printBuffer);\n    HistoryValue = value;\n  }\n}\n"
  },
  {
   "id": "2.22",
   "title": "LED dot matrix",
   "icon": "🟥",
   "level": 3,
   "time": "15 min",
   "blurb": "Spell out 'Arduino' and make light patterns on a grid of 64 LEDs.",
   "learn": [
    "How a grid of LEDs makes letters",
    "Binary pictures like B01111110",
    "Controlling 64 LEDs with 3 wires"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "max7219",
     1
    ],
    [
     "jumper",
     5
    ]
   ],
   "libs": [
    "ledcontrol"
   ],
   "codenote": "ELEGOO's download for this one is broken, so we rebuilt the code from the lesson. It works the same way.",
   "steps": [
    {
     "kind": "wire",
     "color": "red",
     "text": "Module VCC → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Module GND → UNO GND.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Module DIN → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Module CS → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Module CLK → UNO pin 10.",
     "pin": "D10",
     "pin2": null
    }
   ],
   "expect": "The letters A, r, d, u, i, n, o appear one at a time. Then rows, columns and single dots light up in patterns.",
   "clues": [
    [
     "LedControl lc=LedControl(12,10,11,1);",
     "Data on pin 12, clock on pin 10, CS on pin 11, and we have 1 matrix."
    ],
    [
     "byte a[5]={B01111110,B10001000,...};",
     "Each B number is a row of dots. 1 = light on, 0 = off. Five rows draw the letter A."
    ],
    [
     "lc.setLed(0,row,col,true);",
     "Turns on one dot at a row and column."
    ]
   ],
   "tryit": [
    "Draw a smiley face: make your own 8 rows of 1s and 0s and show them with lc.setRow.",
    "Change lc.setIntensity(0,8) to 1 (dim) or 15 (bright)."
   ],
   "fix": [
    "Error about LedControl.h? Install the LedControl library (see the box above).",
    "Nothing lights? Check DIN, CS and CLK are on 12, 11, 10."
   ],
   "quiz": {
    "q": "In B01111110, what does each 1 mean?",
    "options": [
     "A light that's on",
     "A light that's off",
     "A wire"
    ],
    "answer": 0,
    "why": "1 = on, 0 = off. It's a little picture made of bits."
   },
   "code": "// Project 2.22: LED dot matrix\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// MAX7219 LED Dot Matrix - rebuilt from the Elegoo 2.22 lesson\n// (Elegoo's download link for this file is broken.)\n// Needs the \"LedControl\" library (Tools > Manage Libraries > search LedControl)\n\n//We always have to include the library\n#include \"LedControl.h\"\n\n/*\n Now we need a LedControl to work with.\n pin 12 is connected to the DataIn\n pin 10 is connected to the CLK\n pin 11 is connected to LOAD(CS)\n We have only a single MAX72XX.\n */\nLedControl lc=LedControl(12,10,11,1);\n\n/* we always wait a bit between updates of the display */\nunsigned long delaytime1=500;\nunsigned long delaytime2=50;\n\nvoid setup() {\n  /*\n   The MAX72XX is in power-saving mode on startup,\n   we have to do a wakeup call\n   */\n  lc.shutdown(0,false);\n  /* Set the brightness to a medium values */\n  lc.setIntensity(0,8);\n  /* and clear the display */\n  lc.clearDisplay(0);\n}\n\n/* show one 5-row letter pattern, then pause */\nvoid showLetter(byte *letter) {\n  for (int row = 0; row < 5; row++) {\n    lc.setRow(0, row, letter[row]);\n  }\n  delay(delaytime1);\n}\n\n/*\n This method will display the characters for the\n word \"Arduino\" one after the other on the matrix.\n */\nvoid writeArduinoOnMatrix() {\n  /* here is the data for the characters */\n  byte a[5]={B01111110,B10001000,B10001000,B10001000,B01111110};\n  byte r[5]={B00010000,B00100000,B00100000,B00010000,B00111110};\n  byte d[5]={B11111110,B00010010,B00100010,B00100010,B00011100};\n  byte u[5]={B00111110,B00000100,B00000010,B00000010,B00111100};\n  byte i[5]={B00000000,B00000010,B10111110,B00100010,B00000000};\n  byte n[5]={B00011110,B00100000,B00100000,B00010000,B00111110};\n  byte o[5]={B00011100,B00100010,B00100010,B00100010,B00011100};\n\n  /* now display them one by one with a small delay */\n  showLetter(a);\n  showLetter(r);\n  showLetter(d);\n  showLetter(u);\n  showLetter(i);\n  showLetter(n);\n  showLetter(o);\n  for (int row = 0; row < 5; row++) lc.setRow(0, row, 0);\n  delay(delaytime1);\n}\n\n/* light up rows one after another */\nvoid rows() {\n  for(int row=0;row<8;row++) {\n    delay(delaytime2);\n    lc.setRow(0,row,B10100000);\n    delay(delaytime2);\n    lc.setRow(0,row,(byte)0);\n    for(int i=0;i<row;i++) {\n      delay(delaytime2);\n      lc.setRow(0,row,B10100000);\n      delay(delaytime2);\n      lc.setRow(0,row,(byte)0);\n    }\n  }\n}\n\n/* light up columns one after another */\nvoid columns() {\n  for(int col=0;col<8;col++) {\n    delay(delaytime2);\n    lc.setColumn(0,col,B10100000);\n    delay(delaytime2);\n    lc.setColumn(0,col,(byte)0);\n    for(int i=0;i<col;i++) {\n      delay(delaytime2);\n      lc.setColumn(0,col,B10100000);\n      delay(delaytime2);\n      lc.setColumn(0,col,(byte)0);\n    }\n  }\n}\n\n/* light up every single LED one by one */\nvoid single() {\n  for(int row=0;row<8;row++) {\n    for(int col=0;col<8;col++) {\n      delay(delaytime2);\n      lc.setLed(0,row,col,true);\n      delay(delaytime2);\n      for(int i=0;i<col;i++) {\n        lc.setLed(0,row,col,false);\n        delay(delaytime2);\n        lc.setLed(0,row,col,true);\n        delay(delaytime2);\n      }\n    }\n  }\n}\n\nvoid loop() {\n  writeArduinoOnMatrix();\n  rows();\n  columns();\n  single();\n}\n"
  },
  {
   "id": "2.23",
   "title": "Real time clock",
   "icon": "⏰",
   "level": 3,
   "time": "15 min",
   "blurb": "Keep the real date and time, even when the UNO is unplugged.",
   "learn": [
    "How a clock chip with a battery remembers time",
    "I2C again (SDA and SCL)",
    "Setting the time by typing"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "rtc",
     1
    ],
    [
     "dupont",
     4
    ]
   ],
   "libs": [
    "rtclib"
   ],
   "serial": true,
   "codenote": "Your kit has a DS1307 clock, so this code uses RTC_DS1307. (ELEGOO's example was written for a different clock chip.)",
   "steps": [
    {
     "kind": "wire",
     "color": "black",
     "text": "Clock GND → UNO GND.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Clock VCC → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Clock SDA → UNO A4.",
     "pin": "A4",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Clock SCL → UNO A5.",
     "pin": "A5",
     "pin2": null
    }
   ],
   "expect": "The Serial Monitor shows the date and time every second, like 2026-11-28  08:30:05. If it's wrong, type the right time like 2026-11-28 08:30:00 and press Enter.",
   "clues": [
    [
     "RTC_DS1307 rtc;",
     "Makes a clock object for the DS1307 chip."
    ],
    [
     "rtc.adjust(DateTime(F(__DATE__), F(__TIME__)));",
     "Sets the clock to the moment you uploaded the code."
    ],
    [
     "DateTime now = rtc.now();",
     "Asks the clock what time it is right now."
    ]
   ],
   "tryit": [
    "Unplug the UNO for a minute, then plug it back in. Is the time still right?",
    "Make the buzzer beep at a certain minute: an alarm clock!"
   ],
   "fix": [
    "'Can't find the clock'? Check SDA is on A4 and SCL is on A5.",
    "Error about RTClib.h? Install RTClib (see the box above)."
   ],
   "quiz": {
    "q": "How does the clock keep time while the UNO is unplugged?",
    "options": [
     "Magic",
     "Its own coin battery",
     "It doesn't"
    ],
    "answer": 1,
    "why": "The coin battery on the module keeps the clock chip running."
   },
   "code": "// Project 2.23: Real time clock\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// DS1307 Real Time Clock: a clock that keeps time even when unplugged\n// Needs the \"RTClib\" library by Adafruit (see the library box above)\n\n#include <Wire.h>\n#include <RTClib.h>\n\nRTC_DS1307 rtc;\n\n// print a number with a 0 in front if it's less than 10 (so 7 shows as 07)\nvoid print2(int n) {\n  if (n < 10) Serial.print(\"0\");\n  Serial.print(n);\n}\n\nvoid setup() {\n  Serial.begin(9600);\n\n  if (!rtc.begin()) {\n    Serial.println(\"Can't find the clock. Check the SDA and SCL wires!\");\n    while (1);   // stop here\n  }\n\n  if (!rtc.isrunning()) {\n    Serial.println(\"Clock wasn't running. Setting it to the time you uploaded this sketch.\");\n    rtc.adjust(DateTime(F(__DATE__), F(__TIME__)));\n  }\n\n  Serial.println(\"To change the time, type it like this: 2026-11-28 08:30:00\");\n}\n\nvoid loop() {\n  // Did you type a new time?\n  if (Serial.available() >= 19) {\n    String input = Serial.readStringUntil('\\n');\n    input.trim();\n    if (input.length() >= 19) {\n      int year   = input.substring(0, 4).toInt();\n      int month  = input.substring(5, 7).toInt();\n      int day    = input.substring(8, 10).toInt();\n      int hour   = input.substring(11, 13).toInt();\n      int minute = input.substring(14, 16).toInt();\n      int second = input.substring(17, 19).toInt();\n      rtc.adjust(DateTime(year, month, day, hour, minute, second));\n      Serial.println(\"Time set!\");\n    }\n  }\n\n  DateTime now = rtc.now();\n  Serial.print(now.year());  Serial.print(\"-\");\n  print2(now.month());       Serial.print(\"-\");\n  print2(now.day());         Serial.print(\"  \");\n  print2(now.hour());        Serial.print(\":\");\n  print2(now.minute());      Serial.print(\":\");\n  print2(now.second());\n  Serial.println();\n\n  delay(1000);\n}\n"
  },
  {
   "id": "2.24",
   "title": "Clap detector",
   "icon": "🎤",
   "level": 2,
   "time": "15 min",
   "blurb": "Make the L light flash when you clap or make a loud sound.",
   "learn": [
    "Sound as a changing voltage",
    "Analog and digital outputs on one sensor",
    "The Serial Plotter"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "sound",
     1
    ],
    [
     "dupont",
     4
    ]
   ],
   "serial": true,
   "codenote": "ELEGOO's download for this one is broken, so we rebuilt the code from the lesson. It works the same way.",
   "steps": [
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Sensor AO → UNO A0.",
     "pin": "A0",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Sensor G → UNO GND.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Sensor + → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Sensor DO → UNO pin 3.",
     "pin": "D3",
     "pin2": null
    }
   ],
   "expect": "The Serial Monitor shows numbers that jump when you make noise. When a sound is loud enough, the L light flashes.",
   "clues": [
    [
     "analogValue = analogRead(sensorAnalogPin);",
     "How loud it is right now, as a number."
    ],
    [
     "digitalValue=digitalRead(sensorDigitalPin);",
     "HIGH when the sound is louder than the level set by the blue box's screw."
    ],
    [
     "delay(50);",
     "A tiny pause so the numbers don't scroll too fast."
    ]
   ],
   "tryit": [
    "Open Tools > Serial Plotter instead of the Monitor to see a wiggly sound graph.",
    "Count claps: add 1 to a number each time the L light turns on."
   ],
   "fix": [
    "Light always on or never on? Slowly turn the tiny screw on the blue box.",
    "Numbers never change? Check the AO wire is on A0."
   ],
   "quiz": {
    "q": "What does the screw on the blue box change?",
    "options": [
     "How loud a sound must be to count",
     "The color of the light",
     "The volume of the speaker"
    ],
    "answer": 0,
    "why": "It sets the trigger level for the DO pin."
   },
   "code": "// Project 2.24: Clap detector\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// Sound Sensor - rebuilt from the Elegoo 2.24 lesson\n// (Elegoo's download link for this file is broken.)\n\nint sensorAnalogPin = A0; // Select the Arduino input pin to accept the Sound Sensor's analog output\nint sensorDigitalPin = 3; // Select the Arduino input pin to accept the Sound Sensor's digital output\nint analogValue = 0;      // Define variable to store the analog value coming from the Sound Sensor\nint digitalValue;         // Define variable to store the digital value coming from the Sound Sensor\nint Led13 = 13;           // Define LED port; this is the LED built in to the Arduino (labled L)\n\nvoid setup()\n{\n  Serial.begin(9600);               // The IDE settings for Serial Monitor/Plotter (preferred) must match this speed\n  pinMode(sensorDigitalPin, INPUT); // Define pin 3 as an input port, to accept digital input\n  pinMode(Led13, OUTPUT);           // Define LED13 as an output port, to indicate digital trigger reached\n}\n\nvoid loop(){\n  analogValue = analogRead(sensorAnalogPin);    // Read the value of the analog interface A0\n  digitalValue = digitalRead(sensorDigitalPin); // Read the value of the digital interface 3\n  Serial.println(analogValue);                  // Send the analog value to the serial transmit interface\n\n  if(digitalValue==HIGH)  // When the Sound Sensor sends signal, via voltage present, light LED13 (L)\n  {\n    digitalWrite(Led13,HIGH);\n  }\n  else\n  {\n    digitalWrite(Led13,LOW);\n  }\n\n  delay(50); // Slight pause so that we don't overwhelm the serial interface\n}\n"
  },
  {
   "id": "2.25",
   "title": "Hello, LCD screen",
   "icon": "📺",
   "level": 3,
   "time": "35 min",
   "blurb": "Write 'Hello, World!' on a real screen with a seconds counter.",
   "learn": [
    "How a character LCD works",
    "The LiquidCrystal library",
    "setCursor and print"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "lcd",
     1
    ],
    [
     "pot",
     1
    ],
    [
     "jumper",
     16
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Push the LCD's 16 pins into the breadboard so each pin has its own row. Pin 1 (VSS) is on the left."
    },
    {
     "kind": "place",
     "text": "Push the potentiometer into the breadboard. It has 3 legs."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → + rail. UNO GND → − rail (use a black wire for this one).",
     "pin": "5V",
     "pin2": "GND1"
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Potentiometer left leg → + rail. Right leg → − rail (black wire).",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Potentiometer middle leg → LCD pin 3 (V0). This knob sets how dark the letters are.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "LCD pin 1 (VSS) → − rail. LCD pin 5 (RW) → − rail. LCD pin 16 (K) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "LCD pin 2 (VDD) → + rail. LCD pin 15 (A) → + rail. (Pin 15 lights up the backlight.)",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "LCD pin 4 (RS) → UNO pin 7.",
     "pin": "D7",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "LCD pin 6 (E) → UNO pin 8.",
     "pin": "D8",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "LCD pin 11 (D4) → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "LCD pin 12 (D5) → UNO pin 10.",
     "pin": "D10",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "LCD pin 13 (D6) → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "LCD pin 14 (D7) → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "LCD pins 7, 8, 9 and 10 (D0 to D3) stay empty. We only need 4 data wires."
    }
   ],
   "expect": "The top line says Hello, World! and the bottom line counts the seconds since the UNO started. Turn the knob until the letters are easy to read.",
   "clues": [
    [
     "LiquidCrystal lcd(7, 8, 9, 10, 11, 12);",
     "Tells the library which UNO pins go to RS, E, D4, D5, D6 and D7."
    ],
    [
     "lcd.begin(16, 2);",
     "Our screen is 16 letters wide and 2 lines tall."
    ],
    [
     "lcd.setCursor(0, 1);",
     "Moves to the first spot on the second line. Counting starts at 0!"
    ]
   ],
   "tryit": [
    "Change Hello, World! to your name.",
    "Print your name on line 2 instead of the seconds."
   ],
   "fix": [
    "Screen lit but blank, or full of boxes? Turn the potentiometer knob slowly.",
    "Gibberish letters? Check the 4 data wires D4 to D7 on pins 9 to 12.",
    "No backlight? Check LCD pins 15 and 16."
   ],
   "quiz": {
    "q": "lcd.setCursor(0, 1) moves to…",
    "options": [
     "The first line",
     "The second line",
     "The last letter"
    ],
    "answer": 1,
    "why": "Lines are counted 0 and 1, so 1 is the second line."
   },
   "code": "// Project 2.25: Hello, LCD screen\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n/*\n  LiquidCrystal Library - Hello World\n\n Demonstrates the use of a 16x2 LCD display.  The LiquidCrystal\n library works with all LCD displays that are compatible with the\n Hitachi HD44780 driver. There are many of them out there, and you\n can usually tell them by the 16-pin interface.\n\n This sketch prints \"Hello World!\" to the LCD\n and shows the time.\n\n  The circuit:\n * LCD RS pin to digital pin 7\n * LCD Enable pin to digital pin 8\n * LCD D4 pin to digital pin 9\n * LCD D5 pin to digital pin 10\n * LCD D6 pin to digital pin 11\n * LCD D7 pin to digital pin 12\n * LCD R/W pin to ground\n * LCD VSS pin to ground\n * LCD VCC pin to 5V\n * 10K resistor:\n * ends to +5V and ground\n * wiper to LCD VO pin (pin 3)\n\n This example code is in the public domain.\n */\n\n// include the library code:\n#include <LiquidCrystal.h>\n\n// initialize the library with the numbers of the interface pins\nLiquidCrystal lcd(7, 8, 9, 10, 11, 12);\n\nvoid setup() {\n  // set up the LCD's number of columns and rows:\n  lcd.begin(16, 2);\n  // Print a message to the LCD.\n  lcd.print(\"Hello, World!\");\n}\n\nvoid loop() {\n  // set the cursor to column 0, line 1\n  // (note: line 1 is the second row, since counting begins with 0):\n  lcd.setCursor(0, 1);\n  // print the number of seconds since reset:\n  lcd.print(millis() / 1000);\n}\n"
  },
  {
   "id": "3.1",
   "title": "LCD thermometer",
   "icon": "🌡️",
   "level": 4,
   "time": "40 min",
   "blurb": "Build a thermometer that shows the temperature on the LCD screen.",
   "learn": [
    "Combining a sensor and a screen",
    "Voltage dividers",
    "Turning a reading into degrees"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "lcd",
     1
    ],
    [
     "pot",
     1
    ],
    [
     "thermistor",
     1
    ],
    [
     "resistor",
     "1 × 10kΩ"
    ],
    [
     "jumper",
     18
    ]
   ],
   "intro": "This project puts two things together: the LCD from project 2.25 and a thermistor temperature sensor.",
   "steps": [
    {
     "kind": "place",
     "text": "Push the LCD's 16 pins into the breadboard so each pin has its own row. Pin 1 (VSS) is on the left."
    },
    {
     "kind": "place",
     "text": "Push the potentiometer into the breadboard. It has 3 legs."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → + rail. UNO GND → − rail (use a black wire for this one).",
     "pin": "5V",
     "pin2": "GND1"
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Potentiometer left leg → + rail. Right leg → − rail (black wire).",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Potentiometer middle leg → LCD pin 3 (V0). This knob sets how dark the letters are.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "LCD pin 1 (VSS) → − rail. LCD pin 5 (RW) → − rail. LCD pin 16 (K) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "LCD pin 2 (VDD) → + rail. LCD pin 15 (A) → + rail. (Pin 15 lights up the backlight.)",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "LCD pin 4 (RS) → UNO pin 7.",
     "pin": "D7",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "LCD pin 6 (E) → UNO pin 8.",
     "pin": "D8",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "LCD pin 11 (D4) → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "LCD pin 12 (D5) → UNO pin 10.",
     "pin": "D10",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "LCD pin 13 (D6) → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "LCD pin 14 (D7) → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "LCD pins 7, 8, 9 and 10 (D0 to D3) stay empty. We only need 4 data wires."
    },
    {
     "kind": "place",
     "text": "Push the thermistor into the breadboard, each leg in its own row."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "One thermistor leg → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Put the 10kΩ resistor from the thermistor's other leg row to the − rail."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "The row where the thermistor and resistor meet → UNO A0.",
     "pin": "A0",
     "pin2": null
    }
   ],
   "expect": "The LCD shows Temp followed by the temperature in °C, like Temp 22.40 C. Pinch the thermistor and watch it go up.",
   "clues": [
    [
     "int tempReading = analogRead(tempPin);",
     "Reads the voltage between the thermistor and the resistor (0 to 1023)."
    ],
    [
     "tempK = 1 / (0.001129148 + ...);",
     "A famous science formula (Steinhart-Hart) that turns the reading into a temperature in Kelvin."
    ],
    [
     "float tempC = tempK - 273.15;",
     "Kelvin minus 273.15 gives Celsius."
    ]
   ],
   "tryit": [
    "Show Fahrenheit instead: use the two lines that are marked // in the code.",
    "Show both: °C on line 1 and °F on line 2."
   ],
   "fix": [
    "Blank screen? Turn the potentiometer.",
    "Temperature looks way off? Check the 10kΩ resistor (brown-black-orange) and the A0 wire."
   ],
   "quiz": {
    "q": "What happens to a thermistor when it warms up?",
    "options": [
     "It lets more electricity through",
     "It lets less through",
     "It glows"
    ],
    "answer": 0,
    "why": "This thermistor's resistance drops as it gets warmer."
   },
   "code": "// Project 3.1: LCD thermometer\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n#include <LiquidCrystal.h>\nint tempPin = 0;\n//                BS  E  D4 D5  D6 D7\nLiquidCrystal lcd(7, 8, 9, 10, 11, 12);\nvoid setup()\n{\n  /*lcd.begin(cols, rows)\n    lcd: a variable of type LiquidCrystal\n    cols: the number of columns that the display has\n    rows: the number of rows that the display has \n  */\n  lcd.begin(16, 2);\n}\nvoid loop()\n{\n  int tempReading = analogRead(tempPin);\n  // This is OK\n  double tempK = log(10000.0 * ((1024.0 / tempReading - 1)));\n  tempK = 1 / (0.001129148 + (0.000234125 + (0.0000000876741 * tempK * tempK )) * tempK );       //  Temp Kelvin\n  float tempC = tempK - 273.15;            // Convert Kelvin to Celcius\n  float tempF = (tempC * 9.0)/ 5.0 + 32.0; // Convert Celcius to Fahrenheit\n  /*  replaced\n    float tempVolts = tempReading * 5.0 / 1024.0;\n    float tempC = (tempVolts - 0.5) * 10.0;\n    float tempF = tempC * 9.0 / 5.0 + 32.0;\n  */\n  // Display Temperature in C\n  lcd.setCursor(0, 0);\n  lcd.print(\"Temp         C  \");\n  // Display Temperature in F\n  //lcd.print(\"Temp         F  \");\n  lcd.setCursor(6, 0);\n  // Display Temperature in C\n  lcd.print(tempC);\n  // Display Temperature in F\n  //lcd.print(tempF);\n  delay(500);\n}\n"
  },
  {
   "id": "3.2",
   "title": "Countdown number display",
   "icon": "8️⃣",
   "level": 4,
   "time": "40 min",
   "blurb": "Count down from 9 to 0 on a big number display.",
   "learn": [
    "How 7 segments make numbers",
    "Using a shift register for a display",
    "Arrays of patterns"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "ic595",
     1
    ],
    [
     "seg1",
     1
    ],
    [
     "resistor",
     "8 × 220Ω"
    ],
    [
     "jumper",
     26
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Push the 74HC595 chip across the middle gap of the breadboard with its notch on the left. Pin 1 is bottom-left. Pins count left to right along the bottom (1 to 8), then right to left along the top (9 to 16)."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → breadboard + rail (red).",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail (blue).",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Chip pin 16 (VCC) → + rail. Chip pin 10 (MR) → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Chip pin 8 (GND) → − rail. Chip pin 13 (OE) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Chip pin 14 (DS, data) → UNO pin 2.",
     "pin": "D2",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Chip pin 12 (ST_CP, latch) → UNO pin 3.",
     "pin": "D3",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Chip pin 11 (SH_CP, clock) → UNO pin 4.",
     "pin": "D4",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Push the display across the middle gap with the dot at the bottom right. Its top pins are g, f, COM, a, b and its bottom pins are e, d, COM, c, dp (left to right)."
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Display COM (the middle pin, top or bottom) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "white",
     "text": "Through a 220Ω resistor each: chip pin 15 (Q0) → a, pin 1 (Q1) → b, pin 2 (Q2) → c, pin 3 (Q3) → d, pin 4 (Q4) → e, pin 5 (Q5) → f, pin 6 (Q6) → g, pin 7 (Q7) → dp.",
     "pin": null,
     "pin2": null
    }
   ],
   "expect": "The display counts down 9, 8, 7 … 0, one number per second, then waits and starts again.",
   "clues": [
    [
     "B11111100,  // = 0",
     "Each bit is one segment: a, b, c, d, e, f, g and the dot. This pattern lights a to f, which makes 0."
    ],
    [
     "shiftOut(dataPin, clockPin, LSBFIRST, seven_seg_digits[digit]);",
     "Sends the pattern for one digit to the chip."
    ],
    [
     "for (byte digit = 10; digit > 0; --digit)",
     "Counts backward from 10 down to 1, and we show digit − 1 (so 9 down to 0)."
    ]
   ],
   "tryit": [
    "Make it count up instead of down.",
    "Make a dice roller: show random(1, 7) when you press a button."
   ],
   "fix": [
    "Numbers look scrambled? A segment wire is on the wrong chip pin. Light one segment at a time to check.",
    "Nothing lights? Check COM goes to the − rail and the chip power pins."
   ],
   "quiz": {
    "q": "How many segments make the number 8?",
    "options": [
     "5",
     "7",
     "8"
    ],
    "answer": 1,
    "why": "All 7 segments (a to g) are lit for 8."
   },
   "code": "// Project 3.2: Countdown number display\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// define the LED digit patterns, from 0 - 9\n// 1 = LED on, 0 = LED off, in this order:\n//                74HC595 pin     Q0,Q1,Q2,Q3,Q4,Q5,Q6,Q7 \n//                Mapping to      a,b,c,d,e,f,g of Seven-Segment LED\nbyte seven_seg_digits[10] = { B11111100,  // = 0\n                              B01100000,  // = 1\n                              B11011010,  // = 2\n                              B11110010,  // = 3\n                              B01100110,  // = 4\n                              B10110110,  // = 5\n                              B10111110,  // = 6\n                              B11100000,  // = 7\n                              B11111110,  // = 8\n                              B11100110   // = 9\n                             };\n \n// connect to the ST_CP of 74HC595 (pin 3,latch pin)\nint latchPin = 3;\n// connect to the SH_CP of 74HC595 (pin 4, clock pin)\nint clockPin = 4;\n// connect to the DS of 74HC595 (pin 2)\nint dataPin = 2;\n \nvoid setup() {\n  // Set latchPin, clockPin, dataPin as output\n  pinMode(latchPin, OUTPUT);\n  pinMode(clockPin, OUTPUT);\n  pinMode(dataPin, OUTPUT);\n}\n \n// display a number on the digital segment display\nvoid sevenSegWrite(byte digit) {\n  // set the latchPin to low potential, before sending data\n  digitalWrite(latchPin, LOW);\n     \n  // the original data (bit pattern)\n  shiftOut(dataPin, clockPin, LSBFIRST, seven_seg_digits[digit]);  \n \n  // set the latchPin to high potential, after sending data\n  digitalWrite(latchPin, HIGH);\n}\n \nvoid loop() {       \n  // count from 9 to 0\n  for (byte digit = 10; digit > 0; --digit) {\n    delay(1000);\n    sevenSegWrite(digit - 1); \n  }\n   \n  // suspend 4 seconds\n  delay(3000);\n}\n"
  },
  {
   "id": "3.3",
   "title": "Light meter bar graph",
   "icon": "☀️",
   "level": 4,
   "time": "35 min",
   "blurb": "The brighter it is, the more LEDs light up, like a light meter.",
   "learn": [
    "Light sensors",
    "Turning a reading into a bar graph",
    "Bit shifting with <<"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "ic595",
     1
    ],
    [
     "led",
     8
    ],
    [
     "resistor",
     "8 × 220Ω and 1 × 1kΩ"
    ],
    [
     "photocell",
     1
    ],
    [
     "jumper",
     16
    ]
   ],
   "intro": "Start with the 8-LED circuit from project 2.17, then add the light sensor.",
   "steps": [
    {
     "kind": "place",
     "text": "Push the 74HC595 chip across the middle gap of the breadboard with its notch on the left. Pin 1 is bottom-left. Pins count left to right along the bottom (1 to 8), then right to left along the top (9 to 16)."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → breadboard + rail (red).",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail (blue).",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Chip pin 16 (VCC) → + rail. Chip pin 10 (MR) → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Chip pin 8 (GND) → − rail. Chip pin 13 (OE) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Chip pin 14 (DS, data) → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Chip pin 12 (ST_CP, latch) → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Chip pin 11 (SH_CP, clock) → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Put 8 LEDs in a line on the breadboard, each in its own row, long legs on the same side."
    },
    {
     "kind": "wire",
     "color": "white",
     "text": "Chip pin 15 (Q0) → LED 1 long leg. Chip pins 1, 2, 3, 4, 5, 6, 7 (Q1 to Q7) → LEDs 2 to 8 long legs, in order.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Connect each LED's short leg to the − rail through a 220Ω resistor (8 resistors in all)."
    },
    {
     "kind": "place",
     "text": "Push the photoresistor into the breadboard, each leg in its own row."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "One photoresistor leg → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Put the 1kΩ resistor from the photoresistor's other leg row to the − rail."
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "The row where the photoresistor and resistor meet → UNO A0.",
     "pin": "A0",
     "pin2": null
    }
   ],
   "expect": "In a bright room, lots of LEDs are on. Cover the sensor with your hand and the LEDs go out one by one.",
   "clues": [
    [
     "int reading = analogRead(lightPin);",
     "Reads how bright it is (0 to 1023)."
    ],
    [
     "int numLEDSLit = reading / 57;",
     "Divides the reading into steps, so bigger readings light more LEDs."
    ],
    [
     "leds = leds + (1 << i);",
     "1 << i means 'bit number i'. Adding them up turns on LEDs 0, 1, 2 … in a row."
    ]
   ],
   "tryit": [
    "Shine a flashlight on it. Can you light all 8?",
    "Flip it so MORE LEDs light up in the dark, like a night light."
   ],
   "fix": [
    "Always all on or all off? Check the 1kΩ resistor (brown-black-red) and the A0 wire.",
    "If 2.17 worked, the LED part is wired right."
   ],
   "quiz": {
    "q": "In the dark, the photoresistor lets…",
    "options": [
     "More electricity through",
     "Less electricity through"
    ],
    "answer": 1,
    "why": "Darkness makes its resistance go way up, so less gets through."
   },
   "code": "// Project 3.3: Light meter bar graph\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\nint lightPin = 0;\nint latchPin = 11;\nint clockPin = 9;\nint dataPin = 12;\n\nint leds = 0;\n\nvoid setup() \n{\n  pinMode(latchPin, OUTPUT);\n  pinMode(dataPin, OUTPUT);  \n  pinMode(clockPin, OUTPUT);\n}\n/*   The most common method of using 74CH595\n *   lctchPin->LOW : Begin transmitting signals.\n *   shiftOut(dataPin, clockPin, bitOrder, value)\n *   dataPin: the pin on which to output each bit. Allowed data types: int.\n *   clockPin: the pin to toggle once the dataPin has been set to the correct value. Allowed data types: int.\n *   bitOrder: which order to shift out the bits; either MSBFIRST or LSBFIRST. (Most Significant Bit First, or, Least Significant Bit First).\n *   value: the data to shift out. Allowed data types: byte. \n *   lctchPin->HIch : The end of the transmission signal.\n*/\nvoid updateShiftRegister()\n{\n   digitalWrite(latchPin, LOW);\n   shiftOut(dataPin, clockPin, LSBFIRST, leds);\n   digitalWrite(latchPin, HIGH);\n}\nvoid loop() \n{\n  int reading  = analogRead(lightPin);\n  int numLEDSLit = reading / 57;  //1023 / 9 / 2\n  if (numLEDSLit > 8) numLEDSLit = 8;\n  leds = 0;   // no LEDs lit to start\n  for (int i = 0; i < numLEDSLit; i++)\n  {\n    leds = leds + (1 << i);  // sets the i'th bit\n  }\n  updateShiftRegister();\n}\n"
  },
  {
   "id": "3.4",
   "title": "Four-digit display counter",
   "icon": "🔢",
   "level": 4,
   "time": "40 min",
   "blurb": "Count 1 to 9 and then A to F on a 4-digit display.",
   "learn": [
    "How multi-digit displays share pins",
    "Hexadecimal digits A to F",
    "MSBFIRST vs LSBFIRST"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "ic595",
     1
    ],
    [
     "seg4",
     1
    ],
    [
     "resistor",
     "4 × 220Ω"
    ],
    [
     "jumper",
     23
    ]
   ],
   "steps": [
    {
     "kind": "place",
     "text": "Push the 74HC595 chip across the middle gap of the breadboard with its notch on the left. Pin 1 is bottom-left. Pins count left to right along the bottom (1 to 8), then right to left along the top (9 to 16)."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → breadboard + rail (red).",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail (blue).",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Chip pin 16 (VCC) → + rail. Chip pin 10 (MR) → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Chip pin 8 (GND) → − rail. Chip pin 13 (OE) → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Chip pin 14 (DS, data) → UNO pin 8.",
     "pin": "D8",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Chip pin 12 (ST_CP, latch) → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Chip pin 11 (SH_CP, clock) → UNO pin 10.",
     "pin": "D10",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Push the 4-digit display across the middle gap with the dots at the bottom. Top pins (left to right): D1, a, f, D2, D3, b. Bottom pins: e, d, dp, c, g, D4."
    },
    {
     "kind": "wire",
     "color": "white",
     "text": "Chip pin 15 (Q0) → a, pin 1 (Q1) → b, pin 2 (Q2) → c, pin 3 (Q3) → d, pin 4 (Q4) → e, pin 5 (Q5) → f, pin 6 (Q6) → g, pin 7 (Q7) → dp.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Connect each digit pin (D1, D2, D3, D4) to the − rail through its own 220Ω resistor."
    }
   ],
   "expect": "All four digits show the same thing: 1, 2, 3 … 9, then A, b, C, d, E, F, half a second each.",
   "clues": [
    [
     "unsigned char table[]= {0x3f,0x06,...};",
     "Each hex number is a segment pattern. 0x3f lights the segments for 0."
    ],
    [
     "shiftOut(data,clock,MSBFIRST,table[num]);",
     "Sends the pattern to the chip, biggest bit first."
    ],
    [
     "Display(10);",
     "Pattern number 10 in the list is the letter A."
    ]
   ],
   "tryit": [
    "Show 0 to 9 only.",
    "Unplug the resistor on D4. Which digit goes dark?"
   ],
   "fix": [
    "Segments scrambled? Check the Q0 to Q7 wires match a to dp.",
    "Only some digits light? Check each digit pin's resistor goes to the − rail."
   ],
   "quiz": {
    "q": "Why do all 4 digits show the same number here?",
    "options": [
     "They share the same segment pins",
     "The display is broken",
     "The code says so"
    ],
    "answer": 0,
    "why": "All digits share segment pins, and all 4 digit pins are switched on together."
   },
   "code": "// Project 3.4: Four-digit display counter\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\nint latch=9;  //74HC595  pin 9 STCP\nint clock=10; //74HC595  pin 10 SHCP\nint data=8;   //74HC595  pin 8 DS\n\nunsigned char table[]=\n{0x3f,0x06,0x5b,0x4f,0x66,0x6d,0x7d,0x07,0x7f,0x6f,0x77,0x7c\n,0x39,0x5e,0x79,0x71,0x00};//Display digital data\n\nvoid setup() {\n  pinMode(latch,OUTPUT);\n  pinMode(clock,OUTPUT);\n  pinMode(data,OUTPUT);\n}\n/*   The most common method of using 74CH595\n *   latch->LOW : Begin transmitting signals.\n *   shiftOut(dataPin, clockPin, bitOrder, value)\n *   dataPin: the pin on which to output each bit. Allowed data types: int.\n *   clockPin: the pin to toggle once the dataPin has been set to the correct value. Allowed data types: int.\n *   bitOrder: which order to shift out the bits; either MSBFIRST or LSBFIRST. (Most Significant Bit First, or, Least Significant Bit First).\n *   value: the data to shift out. Allowed data types: byte. \n *   latch->HIch : The end of the transmission signal.\n*/\nvoid Display(unsigned char num)\n{\n\n  digitalWrite(latch,LOW);\n  shiftOut(data,clock,MSBFIRST,table[num]);\n  digitalWrite(latch,HIGH);\n  \n}\nvoid loop() {\n  Display(1);\n  delay(500);\n  Display(2);\n  delay(500);\n  Display(3);\n  delay(500);\n  Display(4);\n  delay(500);\n  Display(5);\n  delay(500);\n  Display(6);\n  delay(500);\n  Display(7);\n  delay(500);\n  Display(8);\n  delay(500);\n  Display(9);\n  delay(500);\n  Display(10);\n  delay(500);\n  Display(11);\n  delay(500);\n  Display(12);\n  delay(500);\n  Display(13);\n  delay(500);\n  Display(14);\n  delay(500);\n  Display(15);\n  delay(500);\n}\n"
  },
  {
   "id": "3.5",
   "title": "Relay-switched motor",
   "icon": "🔀",
   "level": 4,
   "time": "35 min",
   "blurb": "Use a relay, an electric switch you can hear click, to turn a motor on and off.",
   "learn": [
    "How a relay works",
    "Using a small signal to switch a separate circuit",
    "Hearing your circuit work"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "relay",
     1
    ],
    [
     "l293d",
     1
    ],
    [
     "motor",
     1
    ],
    [
     "jumper",
     10
    ]
   ],
   "safety": "Keep fingers away from the fan. Check your wiring before you plug in the USB.",
   "steps": [
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → breadboard + rail.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Push the L293D chip across the middle gap with the notch on the left (pin 1 is bottom-left)."
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "Chip pin 1 (Enable 1) → UNO pin 5.",
     "pin": "D5",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Chip pin 2 (Input 1) → UNO pin 3.",
     "pin": "D3",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Chip pin 7 (Input 2) → UNO pin 4.",
     "pin": "D4",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Chip pins 4 and 5 → − rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Chip pins 8 and 16 → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Push the relay into the breadboard. Look at the symbol on top: one end has the COM pin with the two coil pins at the corners; the other end has NO (normally open) and NC (normally closed)."
    },
    {
     "kind": "wire",
     "color": "white",
     "text": "Chip pin 3 (Output 1) → one relay coil pin. Chip pin 6 (Output 2) → the other coil pin.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Relay COM → + rail.",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "white",
     "text": "Relay NO → one motor wire. Other motor wire → − rail.",
     "pin": null,
     "pin2": null
    }
   ],
   "expect": "You hear the relay click and the motor spins in bursts, then stops for 3 seconds, again and again.",
   "clues": [
    [
     "digitalWrite(ENABLE,HIGH);",
     "Turns on the L293D, which sends power into the relay's coil. Click! The relay connects the motor."
    ],
    [
     "digitalWrite(ENABLE,LOW);",
     "Stops power to the coil. The relay springs open and the motor stops."
    ],
    [
     "delay(750);",
     "Keeps each step going for three quarters of a second."
    ]
   ],
   "tryit": [
    "Make the motor run for 5 seconds, then stop for 5 seconds.",
    "Use a button to switch the relay on and off."
   ],
   "fix": [
    "Relay clicks but the motor doesn't spin? Check COM, NO and the motor wires.",
    "No click? Check the chip power pins and the coil wires."
   ],
   "quiz": {
    "q": "What makes the relay's switch move?",
    "options": [
     "A magnet coil",
     "A spring only",
     "Your finger"
    ],
    "answer": 0,
    "why": "Power in the coil makes a magnet that pulls the switch closed."
   },
   "code": "// Project 3.5: Relay-switched motor\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n/************************\nExercise the motor using\nthe L293D chip\n************************/\n\n#define ENABLE 5\n#define DIRA 3\n#define DIRB 4\n\nint i;\n \nvoid setup() {\n  //---set pin direction\n  pinMode(ENABLE,OUTPUT);\n  pinMode(DIRA,OUTPUT);\n  pinMode(DIRB,OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n \n//---back and forth example\n    Serial.println(\"One way, then reverse\");\n    digitalWrite(ENABLE,HIGH); // enable on\n    for (i=0;i<5;i++) {\n    digitalWrite(DIRA,HIGH); //one way\n    digitalWrite(DIRB,LOW);\n    delay(750);\n    digitalWrite(DIRA,LOW);  //reverse\n    digitalWrite(DIRB,HIGH);\n    delay(750);\n  }\n  digitalWrite(ENABLE,LOW); // disable\n    delay(3000);\n      for (i=0;i<5;i++) {\n    digitalWrite(DIRA,HIGH); //one way\n    digitalWrite(DIRB,LOW);\n    delay(750);\n    digitalWrite(DIRA,LOW);  //reverse\n    digitalWrite(DIRB,HIGH);\n    delay(750);\n  }\n    digitalWrite(ENABLE,LOW); // disable\n    delay(3000);\n}\n"
  },
  {
   "id": "3.6",
   "title": "Remote-control stepper",
   "icon": "🎮",
   "level": 4,
   "time": "35 min",
   "blurb": "Press VOL+ or VOL- on the remote to turn a motor one way or the other.",
   "learn": [
    "Combining an input (remote) and an output (motor)",
    "Reading remote codes without a library",
    "Saving power by turning coils off"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "ir",
     1
    ],
    [
     "remote",
     1
    ],
    [
     "stepper",
     1
    ],
    [
     "uln2003",
     1
    ],
    [
     "powermod",
     1
    ],
    [
     "adapter",
     1
    ],
    [
     "dupont",
     9
    ],
    [
     "jumper",
     1
    ]
   ],
   "serial": true,
   "codenote": "We combined the no-library remote reader from project 2.13 with the motor code, so you don't need the old IRremote library. The remote and motor work the same way.",
   "steps": [
    {
     "kind": "place",
     "text": "Push the power supply module onto one end of the breadboard so its pins go into both sets of rails. Make sure its + lines up with the red rails."
    },
    {
     "kind": "place",
     "text": "Set both yellow jumpers on the module to 5V."
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → breadboard − rail (blue). This lets the UNO and the module share the same ground.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "IR receiver S → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "IR receiver middle pin (+) → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "IR receiver − → UNO GND (use the second GND pin).",
     "pin": "GND2",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Plug the stepper motor into the driver board."
    },
    {
     "kind": "wire",
     "color": "orange",
     "text": "Driver IN1 → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Driver IN2 → UNO pin 10.",
     "pin": "D10",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "blue",
     "text": "Driver IN3 → UNO pin 9.",
     "pin": "D9",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "purple",
     "text": "Driver IN4 → UNO pin 8.",
     "pin": "D8",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Driver + → breadboard + rail. Driver − → − rail (black wire).",
     "pin": null,
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Plug in the 9V adapter and press the power module's button."
    }
   ],
   "expect": "Press VOL+: the motor turns one full turn clockwise. Press VOL-: it turns back. The Serial Monitor says which button it saw.",
   "clues": [
    [
     "unsigned long code = readRemote();",
     "Listens for a button press from the remote and gives back its code (or 0 if none)."
    ],
    [
     "if (code == 0xFF629D)",
     "0xFF629D is the code for VOL+."
    ],
    [
     "motorOff();",
     "Turns off all 4 coils after moving so the motor doesn't get warm."
    ]
   ],
   "tryit": [
    "Make buttons 1 to 4 turn the motor 1 to 4 quarter turns (hint: codes are in project 2.13).",
    "Make FAST FORWARD spin faster with myStepper.setSpeed(15)."
   ],
   "fix": [
    "Motor doesn't move? Is the power module on? Check UNO GND goes to the − rail.",
    "Remote does nothing? Check the IR S wire is on pin 12 and point the remote straight at it."
   ],
   "quiz": {
    "q": "Why do we turn the motor coils off after moving?",
    "options": [
     "To save power and keep the motor cool",
     "To make it spin faster",
     "To reset the UNO"
    ],
    "answer": 0,
    "why": "Coils left on keep using power and get warm, even when the motor isn't moving."
   },
   "code": "// Project 3.6: Remote-control stepper\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// Stepper motor + IR remote: press VOL+ or VOL- to spin the motor\n// No IR library needed! The UNO reads the remote's light flashes itself.\n\n#include <Stepper.h>\n\nconst int IR_PIN = 12;          // IR receiver S pin\nconst int STEPS_PER_TURN = 2048; // the kit's stepper needs 2048 steps for one full turn\n\n// ULN2003 board: IN1=11, IN2=10, IN3=9, IN4=8 (the order 11, 9, 10, 8 is on purpose!)\nStepper myStepper(STEPS_PER_TURN, 11, 9, 10, 8);\n\n// How long does the IR pin stay at this level? (0 = waited too long)\nunsigned long readPulse(int level, unsigned long timeout = 20000) {\n  unsigned long start = micros();\n  while (digitalRead(IR_PIN) == level) {\n    if (micros() - start > timeout) return 0;\n  }\n  return micros() - start;\n}\n\n// Read one button press from the remote. Returns 0 if nothing was read.\nunsigned long readRemote() {\n  if (digitalRead(IR_PIN) != LOW) return 0;          // no signal yet\n  unsigned long t = readPulse(LOW);\n  if (t < 8000 || t > 10000) return 0;               // not the start signal\n  t = readPulse(HIGH);\n  if (t < 4000 || t > 5000) return 0;\n  unsigned long code = 0;\n  for (int i = 0; i < 32; i++) {                     // read 32 bits\n    t = readPulse(LOW);\n    if (t < 400 || t > 700) return 0;\n    t = readPulse(HIGH);\n    if (t == 0) return 0;\n    code <<= 1;\n    if (t > 1000) code |= 1;                         // long = 1, short = 0\n  }\n  return code;\n}\n\n// Turn off all 4 motor coils so the motor rests and stays cool\nvoid motorOff() {\n  digitalWrite(8, LOW);\n  digitalWrite(9, LOW);\n  digitalWrite(10, LOW);\n  digitalWrite(11, LOW);\n}\n\nvoid setup() {\n  pinMode(IR_PIN, INPUT);\n  myStepper.setSpeed(10);   // 10 turns per minute (gentle and strong)\n  Serial.begin(9600);\n  Serial.println(\"Press VOL+ or VOL- on the remote\");\n}\n\nvoid loop() {\n  unsigned long code = readRemote();\n  if (code == 0xFF629D) {            // VOL+ button\n    Serial.println(\"VOL+ : one turn clockwise\");\n    myStepper.step(STEPS_PER_TURN);\n    motorOff();\n  } else if (code == 0xFFA857) {     // VOL- button\n    Serial.println(\"VOL- : one turn counter-clockwise\");\n    myStepper.step(-STEPS_PER_TURN);\n    motorOff();\n  }\n}\n"
  },
  {
   "id": "D.1",
   "title": "Meet the multimeter",
   "icon": "📟",
   "level": 5,
   "time": "40 min",
   "blurb": "Measure batteries, resistors and a real circuit, then check whether the UNO measures voltage as well as your multimeter does.",
   "learn": [
    "How to set the dial for volts, ohms and the beep test",
    "Why the voltages around a loop add up",
    "How to find a bad wire without guessing"
   ],
   "parts": [
    [
     "multimeter",
     1
    ],
    [
     "uno",
     1
    ],
    [
     "breadboard",
     1
    ],
    [
     "battery",
     1
    ],
    [
     "led",
     1
    ],
    [
     "resistor",
     "220Ω, 1kΩ and 10kΩ"
    ],
    [
     "pot",
     1
    ],
    [
     "jumper",
     6
    ]
   ],
   "serial": true,
   "intro": "This one has three parts. Part A: measure things that aren't plugged in. Part B: measure a working LED circuit. Part C: race the UNO against your multimeter. Black probe goes in COM, red probe goes in the V Ω hole, and they stay there the whole time.",
   "safety": "Never plug a probe into the 10A or mA hole, and never measure a wall outlet. Everything in this kit is safe to touch with the probes.",
   "steps": [
    {
     "kind": "place",
     "text": "Part A. Turn the dial to V with a straight line (DC volts). If your meter has ranges, pick 20V. Touch red to the 9V battery's + and black to −. Write the number down."
    },
    {
     "kind": "place",
     "text": "Swap the probes around on the battery. The number gets a − sign in front. That tells you which side is +!"
    },
    {
     "kind": "place",
     "text": "Turn the dial to Ω. If it has ranges, pick 2k. Hold the 220Ω resistor's legs on the probes (don't touch the metal with your fingers). Write down the number, then try the 1kΩ and the 10kΩ (pick 20k for that one)."
    },
    {
     "kind": "place",
     "text": "Turn the dial to the beep symbol (it looks like a sound wave). Touch both probes together: beep! Now push two wires into the same breadboard row of 5 and touch one probe to each wire end. Beep means connected."
    },
    {
     "kind": "place",
     "text": "Part B. Build the LED circuit from project 2.1: the 220Ω resistor in a row with the LED's long leg, and the LED's short leg in its own row."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → the resistor's empty row.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → the row with the LED's short leg.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Plug in the USB. Dial on DC volts. Measure across the resistor (one probe on each leg), then across the LED. Add the two numbers together. Then measure from the red wire's row to the black wire's row."
    },
    {
     "kind": "place",
     "text": "Part C. Unplug the USB. Take out the LED circuit. Push the potentiometer into the breadboard so each of its 3 legs has its own row."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "UNO 5V → the potentiometer's left leg.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "UNO GND → the potentiometer's right leg.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "UNO A0 → the potentiometer's middle leg.",
     "pin": "A0",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Upload the code and open the Serial Monitor. Put the black probe in the GND row and the red probe on the middle leg's row. Turn the knob and compare the two screens."
    }
   ],
   "expect": "The battery shows a bit more than 9V when it's new (like 9.4) and less when it's old. Resistors read very close to their label, like 218 instead of 220. In Part B, the LED takes about 2V and the resistor takes about 3V, and together they make about 5V, which matches the measurement from red wire to black wire. In Part C, the UNO's number and your meter's number match within a few hundredths of a volt.",
   "clues": [
    [
     "analogRead(KNOB_PIN);",
     "The UNO chops 0 to 5 volts into 1024 tiny steps and tells you which step it's on. Your multimeter does the same thing inside, just with more steps."
    ],
    [
     "reading * 5.0 / 1023.0",
     "Turns the step number back into volts. 1023 steps means 5 volts, so half way (about 512) means about 2.5 volts."
    ],
    [
     "Voltages add up around a loop",
     "The 5 volts from the UNO gets shared by every part in the loop. That's why the resistor's volts plus the LED's volts equal the total."
    ]
   ],
   "tryit": [
    "Swap the 220Ω resistor in Part B for the 1kΩ. Does the LED get more or fewer volts? Does the resistor? Do they still add up?",
    "Be a math detective: divide the resistor's volts by 220. That's how much electricity is flowing, in amps. Multiply by 1000 to get milliamps (mA). You just used Ohm's law!",
    "Measure the UNO's 3.3V pin. Then check the 5V pin when the UNO runs from the 9V battery instead of USB. Which is closer to exactly 5?",
    "Use the beep test to find out which legs of a push button are joined inside, with no pressing and then while pressing."
   ],
   "fix": [
    "The screen shows 1 or OL? The number is too big for the range you picked. Turn to a bigger range.",
    "Reading is 0 when it shouldn't be? Make sure the probes are in COM and V Ω, and that the dial is on V with the straight line, not the wavy line.",
    "Resistor reading wanders around? Your fingers are part of the circuit. Only touch the plastic parts of the probes.",
    "UNO and meter don't match? Check that the black probe is on GND, not just any row."
   ],
   "quiz": {
    "q": "An LED gets 2 volts and its resistor gets 3 volts. How many volts is the battery or UNO giving the loop?",
    "options": [
     "2 volts",
     "3 volts",
     "5 volts",
     "6 volts"
    ],
    "answer": 2,
    "why": "The voltages around a loop add up to the total: 2 + 3 = 5 volts."
   },
   "code": "// Project D.1: Meet the multimeter\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// The UNO can measure voltage too! It reads pin A0 as a number\n// from 0 (0 volts) to 1023 (5 volts). Compare it with your multimeter.\n\n#define KNOB_PIN A0\n\nvoid setup() {\n  Serial.begin(9600);   // start talking to the computer\n  Serial.println(\"Turn the knob, then check with your multimeter!\");\n}\n\nvoid loop() {\n  int reading = analogRead(KNOB_PIN);      // a number from 0 to 1023\n  float volts = reading * 5.0 / 1023.0;    // turn it into volts\n\n  Serial.print(\"UNO reading: \");\n  Serial.print(reading);\n  Serial.print(\"   =   \");\n  Serial.print(volts, 2);                  // 2 numbers after the dot\n  Serial.println(\" V\");\n  delay(500);\n}\n"
  },
  {
   "id": "D.2",
   "title": "Read a datasheet",
   "icon": "📑",
   "level": 5,
   "time": "40 min",
   "blurb": "Every part has an instruction sheet written by the people who made it. Find the one for the ultrasonic sensor and test whether its promises are true.",
   "learn": [
    "What a datasheet is and where to find one",
    "How to read a pinout, a features list and a timing diagram",
    "The difference between 'normal' and 'maximum' numbers"
   ],
   "parts": [
    [
     "uno",
     1
    ],
    [
     "ultrasonic",
     1
    ],
    [
     "dupont",
     4
    ],
    [
     "multimeter",
     "for one step"
    ]
   ],
   "serial": true,
   "intro": "A datasheet is a part's instruction sheet, usually a PDF. With a grown-up, search for 'HC-SR04 datasheet' (that's the ultrasonic sensor's real name, printed on the back of it). Most datasheets have the same sections: a list of features on page 1, a pinout drawing that names each pin, a table of numbers (look for MIN, TYP and MAX columns), and sometimes a timing diagram that shows when signals go HIGH and LOW. Your job: find the numbers, then test them like a scientist.",
   "safety": "Some datasheets have an 'Absolute Maximum Ratings' table. Those numbers are not goals, they're the line where the part breaks. Stay well under them.",
   "steps": [
    {
     "kind": "place",
     "text": "Datasheet hunt! Open the HC-SR04 datasheet and find these, then write each one down: Working Voltage, Working Current, Max Range, Min Range, Measuring Angle, and Trigger Input Signal."
    },
    {
     "kind": "place",
     "text": "Find the pinout. It names 4 pins: VCC, Trig, Echo and GND. Check that the same names are printed on your sensor."
    },
    {
     "kind": "place",
     "text": "Find the timing diagram. It shows a short pulse on Trig, then 8 sound bursts, then a pulse on Echo. The longer the Echo pulse, the farther away the object."
    },
    {
     "kind": "place",
     "text": "Find the formula that turns the Echo time into distance. One version says: microseconds / 58 = centimeters. That's the one in the code."
    },
    {
     "kind": "wire",
     "color": "red",
     "text": "Sensor VCC → UNO 5V.",
     "pin": "5V",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "yellow",
     "text": "Sensor Trig → UNO pin 12.",
     "pin": "D12",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "green",
     "text": "Sensor Echo → UNO pin 11.",
     "pin": "D11",
     "pin2": null
    },
    {
     "kind": "wire",
     "color": "black",
     "text": "Sensor GND → UNO GND.",
     "pin": "GND1",
     "pin2": null
    },
    {
     "kind": "place",
     "text": "Upload the code and open the Serial Monitor. Then use your multimeter on DC volts to measure between the sensor's VCC and GND pins. Does it match the datasheet's Working Voltage?"
    },
    {
     "kind": "place",
     "text": "Test the range: hold a book closer and closer until the numbers go weird. That's the real minimum. Then aim at a far wall and back away. That's the real maximum."
    },
    {
     "kind": "place",
     "text": "Test the angle: put a book about 50 cm away straight ahead. Slide it sideways slowly until the sensor stops seeing it. Is the cone narrow, like the datasheet says?"
    }
   ],
   "expect": "Your meter shows about 5V on VCC, which matches the datasheet's 5V. The sensor reads well from a few centimeters out to a few meters. Very close up, the numbers get stuck or jump. Past its range, you see 'No echo'. The sensor only sees things in a fairly narrow cone straight ahead, which is what the 15° Measuring Angle means.",
   "clues": [
    [
     "delayMicroseconds(10);",
     "The datasheet says the Trig pulse must be at least 10 microseconds long. The code does exactly what the datasheet asks."
    ],
    [
     "pulseIn(ECHO_PIN, HIGH, 30000UL);",
     "Times the Echo pulse from the timing diagram. If no echo comes back within 30,000 microseconds, it gives up and returns 0."
    ],
    [
     "echoTime / 58.0",
     "The datasheet's formula. Sound goes about 1 cm every 29 microseconds, and it travels there AND back, so 29 × 2 = 58."
    ]
   ],
   "tryit": [
    "Move the sensor: put Trig on pin 7 and Echo on pin 8, then change the two #define lines to match. It works the same, because the datasheet only asked for digital pins!",
    "Change delayMicroseconds(10) to delayMicroseconds(2). Does it still work? The datasheet only promises it works at 10 or more. 'Sometimes works' isn't the same as 'promised to work'!",
    "Try a soft target, like a pillow or a sweater. Does the range get shorter? Datasheets test with flat, hard targets.",
    "Datasheet hunt #2: look up the SG90 servo's datasheet. What voltage does it want? How much current can it pull? Can a single UNO pin give that much? (Hint: one UNO pin gives about 20 mA.)",
    "Datasheet hunt #3: look up the 74HC595 chip from project 2.17. Find its pinout and match each pin to the wires you used."
   ],
   "fix": [
    "Can't find the datasheet? Search for the name printed on the part plus the word 'datasheet', and look for a PDF.",
    "Always 'No echo'? Trig and Echo might be swapped. Check the pinout again.",
    "Different datasheets give slightly different numbers? That's normal for cheap parts made by many factories. Your tests tell you the truth about YOUR sensor."
   ],
   "quiz": {
    "q": "A datasheet's 'Absolute Maximum Ratings' table says 7 volts. What does that mean?",
    "options": [
     "Run it at 7 volts for best results",
     "Above 7 volts the part can break",
     "It needs at least 7 volts to work"
    ],
    "answer": 1,
    "why": "Absolute maximum means the danger line, not the goal. Use the normal (TYP) numbers, like 5 volts, and stay well under the maximum."
   },
   "code": "// Project D.2: Read a datasheet\n// From the UNO Workshop guide for the ELEGOO UNO R3 kit\n\n// Test the HC-SR04 datasheet's promises:\n//   range 2 cm to 400 cm, a 15 degree \"cone\",\n//   a trigger pulse of 10 microseconds,\n//   and the formula: microseconds / 58 = centimeters\n\n#define TRIG_PIN 12\n#define ECHO_PIN 11\n\nvoid setup() {\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // The datasheet says: send a HIGH pulse of at least 10 microseconds\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  // Wait up to 30,000 microseconds for the echo (about 5 meters)\n  long echoTime = pulseIn(ECHO_PIN, HIGH, 30000UL);\n\n  if (echoTime == 0) {\n    Serial.println(\"No echo. Out of range?\");\n  } else {\n    float cm = echoTime / 58.0;   // the datasheet's formula\n    Serial.print(\"Echo: \");\n    Serial.print(echoTime);\n    Serial.print(\" microseconds   =   \");\n    Serial.print(cm, 1);\n    Serial.println(\" cm\");\n  }\n  delay(300);\n}\n",
   "pinguide": {
    "title": "Which UNO pin do I use?",
    "lead": "Power and ground are easy. For every other pin, the datasheet tells you what job the pin does. Then you pick an UNO pin that can do that job. Often lots of UNO pins would work, and you just choose one.",
    "ask": [
     "Which way does the signal go? Datasheets describe pins from the PART's point of view. 'Input' means the part listens, so the UNO pin must be an OUTPUT. 'Output' means the part talks, so the UNO pin must be an INPUT.",
     "What kind of signal is it? Just on and off (digital), a voltage that slides up and down (analog), or a special 'language' like I2C or SPI?",
     "What voltage does it use? If the datasheet says 3.3V, don't connect it to 5V. Some parts get damaged by the UNO's 5V signals too.",
     "Make the code match! Whatever pin you choose, the code's #define or pin number must use the same one."
    ],
    "words": [
     [
      "Input or Output",
      "The direction, from the part's point of view.",
      "Input → set the UNO pin as OUTPUT. Output → set it as INPUT."
     ],
     [
      "Digital, TTL, logic level, HIGH/LOW",
      "Just ON or OFF.",
      "Any digital pin, 2 to 13."
     ],
     [
      "Analog, voltage output, VRx, AO",
      "A voltage that can be anywhere from 0 to 5V.",
      "A0 to A5."
     ],
     [
      "PWM",
      "Very fast on-off flashing, used for dimming and motor speed.",
      "Only the ~ pins: 3, 5, 6, 9, 10, 11."
     ],
     [
      "SDA and SCL, I2C, TWI, 2-wire",
      "A 2-wire language that lots of parts can share.",
      "Always A4 (SDA) and A5 (SCL)."
     ],
     [
      "MOSI, MISO, SCK, plus SS, CS or SDA",
      "SPI, a fast 4-wire language.",
      "Always 11 (MOSI), 12 (MISO), 13 (SCK). The select pin is usually 10."
     ],
     [
      "TX and RX, UART, serial",
      "Talk (TX) and listen (RX).",
      "Cross them: the part's TX goes to an UNO RX pin. Stay off pins 0 and 1, which the USB cable uses."
     ],
     [
      "INT, IRQ, interrupt",
      "The part taps the UNO on the shoulder the instant something happens.",
      "Pin 2 or 3."
     ],
     [
      "A bar over the name, or / ~ # or _N on it (like /RST or CS_N)",
      "'Active low': the pin does its job when it's LOW, not HIGH.",
      "Any digital pin. Just remember LOW means 'go'."
     ]
    ],
    "examples": [
     [
      "HC-SR04 ultrasonic sensor (this lesson)",
      "Trig is called a trigger INPUT that takes a 10 µs TTL pulse. Echo is called an OUTPUT.",
      "Trig: any digital pin set as OUTPUT. Echo: any digital pin set as INPUT. We used 12 and 11, but 7 and 8 work just as well."
     ],
     [
      "Joystick module (project 2.12)",
      "VRx and VRy give a voltage that changes as you push the stick. SW is a switch that connects to GND when you press it.",
      "VRx and VRy: analog pins A0 and A1. SW: any digital pin, using INPUT_PULLUP."
     ],
     [
      "DS1307 real time clock (project 2.23)",
      "The pins are named SDA and SCL, and the datasheet says it talks using an I2C bus.",
      "SDA to A4 and SCL to A5. No choice here!"
     ],
     [
      "MPU-6050 motion sensor (project 2.14)",
      "SDA and SCL again (I2C), plus an INT pin, an interrupt output.",
      "SDA to A4, SCL to A5. If you use INT, put it on pin 2 or 3."
     ],
     [
      "RC522 RFID reader (project 2.16)",
      "SPI pins: MOSI, MISO, SCK, and SDA (here SDA means 'select', not I2C!). Its supply voltage is 3.3V.",
      "MOSI 11, MISO 12, SCK 13, SDA 10. RST can be any digital pin. Power it from 3.3V, NOT 5V."
     ],
     [
      "DHT11 temperature sensor (project 2.11)",
      "One data pin that uses a 'single-bus' digital signal.",
      "Any digital pin. We used pin 2."
     ]
    ]
   }
  }
 ],
 "libs": {
  "keypad": {
   "name": "Keypad",
   "by": "Mark Stanley, Alexander Brevig"
  },
  "dht": {
   "name": "DHT sensor library",
   "by": "Adafruit",
   "extra": "When it asks to install extra libraries (Adafruit Unified Sensor), click Install all."
  },
  "mfrc522": {
   "name": "MFRC522",
   "by": "GithubCommunity"
  },
  "ledcontrol": {
   "name": "LedControl",
   "by": "Eberhard Fahle"
  },
  "rtclib": {
   "name": "RTClib",
   "by": "Adafruit",
   "extra": "When it asks to install extra libraries (Adafruit BusIO), click Install all."
  }
 }
};
