// Project D.1: Meet the multimeter
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// The UNO can measure voltage too! It reads pin A0 as a number
// from 0 (0 volts) to 1023 (5 volts). Compare it with your multimeter.

#define KNOB_PIN A0

void setup() {
  Serial.begin(9600);   // start talking to the computer
  Serial.println("Turn the knob, then check with your multimeter!");
}

void loop() {
  int reading = analogRead(KNOB_PIN);      // a number from 0 to 1023
  float volts = reading * 5.0 / 1023.0;    // turn it into volts

  Serial.print("UNO reading: ");
  Serial.print(reading);
  Serial.print("   =   ");
  Serial.print(volts, 2);                  // 2 numbers after the dot
  Serial.println(" V");
  delay(500);
}
