// Project 2.4: Chat with the Serial Monitor
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// Serial Monitor: chat with your UNO!
// Open Tools > Serial Monitor, choose 9600 baud,
// then type on, off or status and press Enter.

String command = "";

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);   // the little "L" light on the board
  Serial.begin(9600);             // start talking to the computer
  Serial.println("Hi! I'm your UNO.");
  Serial.println("Type: on, off or status");
}

void loop() {
  if (Serial.available() > 0) {               // did you type something?
    command = Serial.readStringUntil('\n');   // read it
    command.trim();                           // remove extra spaces
    command.toLowerCase();                    // ON and on mean the same

    if (command == "on") {
      digitalWrite(LED_BUILTIN, HIGH);
      Serial.println("Light is ON");
    } else if (command == "off") {
      digitalWrite(LED_BUILTIN, LOW);
      Serial.println("Light is OFF");
    } else if (command == "status") {
      if (digitalRead(LED_BUILTIN) == HIGH) {
        Serial.println("The light is on");
      } else {
        Serial.println("The light is off");
      }
    } else {
      Serial.print("I don't know \"");
      Serial.print(command);
      Serial.println("\". Try on, off or status.");
    }
  }
}
