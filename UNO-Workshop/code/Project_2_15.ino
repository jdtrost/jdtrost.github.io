// Project 2.15: Motion detector
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// PIR motion sensor (HC-SR501)
// When it sees movement, the "L" light on the UNO turns on.

int ledPin = 13;   // the little "L" light on the UNO
int pirPin = 6;    // the sensor's OUT pin
int pirValue;      // a place to keep what the sensor says

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(pirPin, INPUT);
  digitalWrite(ledPin, LOW);
}

void loop() {
  pirValue = digitalRead(pirPin);   // HIGH = motion, LOW = no motion
  digitalWrite(ledPin, pirValue);   // copy it to the light
}
