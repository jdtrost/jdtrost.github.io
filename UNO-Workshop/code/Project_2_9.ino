// Project 2.9: Bat-sense distance meter
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// Ultrasonic distance sensor (HC-SR04)
// No extra library needed - everything is in this one file!

#define TRIG_PIN 12   // Trig pin on the sensor
#define ECHO_PIN 11   // Echo pin on the sensor

long a;   // the distance we measure, in centimeters

// Send out a "ping" and time how long the echo takes to come back
long readDistanceCm() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);   // shout!
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long duration = pulseIn(ECHO_PIN, HIGH, 30000UL);  // listen for the echo
  // Sound moves about 1 cm every 29 microseconds, and it goes there AND back
  return duration / 29 / 2;
}

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  Serial.begin(9600);   // start talking to the computer
  delay(1000);
}

void loop() {
  a = readDistanceCm();
  Serial.print(a);
  Serial.println("cm");
  delay(1000);
}
