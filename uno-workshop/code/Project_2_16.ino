// Project 2.16: RFID card reader
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// RC522 RFID reader: read the secret ID inside a card or key tag
// Needs the "MFRC522" library (see the library box above)

#include <SPI.h>
#include <MFRC522.h>

#define RST_PIN 9    // RST pin on the reader
#define SS_PIN  10   // SDA pin on the reader

MFRC522 rfid(SS_PIN, RST_PIN);

void setup() {
  Serial.begin(9600);
  SPI.begin();          // start the SPI "phone line" to the reader
  rfid.PCD_Init();      // wake up the reader
  Serial.println("Hold a card or key tag near the reader...");
}

void loop() {
  // Is there a new card? If not, check again in a moment.
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) {
    delay(50);
    return;
  }

  // Print the card's ID number
  Serial.print("Card ID:");
  for (byte i = 0; i < rfid.uid.size; i++) {
    Serial.print(rfid.uid.uidByte[i] < 0x10 ? " 0" : " ");
    Serial.print(rfid.uid.uidByte[i], HEX);
  }
  Serial.println();

  rfid.PICC_HaltA();   // tell the card we're done
  delay(1000);
}
