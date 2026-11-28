// Project 3.6: Remote-control stepper
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// Stepper motor + IR remote: press VOL+ or VOL- to spin the motor
// No IR library needed! The UNO reads the remote's light flashes itself.

#include <Stepper.h>

const int IR_PIN = 12;          // IR receiver S pin
const int STEPS_PER_TURN = 2048; // the kit's stepper needs 2048 steps for one full turn

// ULN2003 board: IN1=11, IN2=10, IN3=9, IN4=8 (the order 11, 9, 10, 8 is on purpose!)
Stepper myStepper(STEPS_PER_TURN, 11, 9, 10, 8);

// How long does the IR pin stay at this level? (0 = waited too long)
unsigned long readPulse(int level, unsigned long timeout = 20000) {
  unsigned long start = micros();
  while (digitalRead(IR_PIN) == level) {
    if (micros() - start > timeout) return 0;
  }
  return micros() - start;
}

// Read one button press from the remote. Returns 0 if nothing was read.
unsigned long readRemote() {
  if (digitalRead(IR_PIN) != LOW) return 0;          // no signal yet
  unsigned long t = readPulse(LOW);
  if (t < 8000 || t > 10000) return 0;               // not the start signal
  t = readPulse(HIGH);
  if (t < 4000 || t > 5000) return 0;
  unsigned long code = 0;
  for (int i = 0; i < 32; i++) {                     // read 32 bits
    t = readPulse(LOW);
    if (t < 400 || t > 700) return 0;
    t = readPulse(HIGH);
    if (t == 0) return 0;
    code <<= 1;
    if (t > 1000) code |= 1;                         // long = 1, short = 0
  }
  return code;
}

// Turn off all 4 motor coils so the motor rests and stays cool
void motorOff() {
  digitalWrite(8, LOW);
  digitalWrite(9, LOW);
  digitalWrite(10, LOW);
  digitalWrite(11, LOW);
}

void setup() {
  pinMode(IR_PIN, INPUT);
  myStepper.setSpeed(10);   // 10 turns per minute (gentle and strong)
  Serial.begin(9600);
  Serial.println("Press VOL+ or VOL- on the remote");
}

void loop() {
  unsigned long code = readRemote();
  if (code == 0xFF629D) {            // VOL+ button
    Serial.println("VOL+ : one turn clockwise");
    myStepper.step(STEPS_PER_TURN);
    motorOff();
  } else if (code == 0xFFA857) {     // VOL- button
    Serial.println("VOL- : one turn counter-clockwise");
    myStepper.step(-STEPS_PER_TURN);
    motorOff();
  }
}
