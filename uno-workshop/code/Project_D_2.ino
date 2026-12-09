// Project D.2: Read a datasheet
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// Test the HC-SR04 datasheet's promises:
//   range 2 cm to 400 cm, a 15 degree "cone",
//   a trigger pulse of 10 microseconds,
//   and the formula: microseconds / 58 = centimeters

#define TRIG_PIN 12
#define ECHO_PIN 11

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  Serial.begin(9600);
}

void loop() {
  // The datasheet says: send a HIGH pulse of at least 10 microseconds
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  // Wait up to 30,000 microseconds for the echo (about 5 meters)
  long echoTime = pulseIn(ECHO_PIN, HIGH, 30000UL);

  if (echoTime == 0) {
    Serial.println("No echo. Out of range?");
  } else {
    float cm = echoTime / 58.0;   // the datasheet's formula
    Serial.print("Echo: ");
    Serial.print(echoTime);
    Serial.print(" microseconds   =   ");
    Serial.print(cm, 1);
    Serial.println(" cm");
  }
  delay(300);
}
