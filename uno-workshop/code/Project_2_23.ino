// Project 2.23: Real time clock
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// DS1307 Real Time Clock: a clock that keeps time even when unplugged
// Needs the "RTClib" library by Adafruit (see the library box above)

#include <Wire.h>
#include <RTClib.h>

RTC_DS1307 rtc;

// print a number with a 0 in front if it's less than 10 (so 7 shows as 07)
void print2(int n) {
  if (n < 10) Serial.print("0");
  Serial.print(n);
}

void setup() {
  Serial.begin(9600);

  if (!rtc.begin()) {
    Serial.println("Can't find the clock. Check the SDA and SCL wires!");
    while (1);   // stop here
  }

  if (!rtc.isrunning()) {
    Serial.println("Clock wasn't running. Setting it to the time you uploaded this sketch.");
    rtc.adjust(DateTime(F(__DATE__), F(__TIME__)));
  }

  Serial.println("To change the time, type it like this: 2026-11-28 08:30:00");
}

void loop() {
  // Did you type a new time?
  if (Serial.available() >= 19) {
    String input = Serial.readStringUntil('\n');
    input.trim();
    if (input.length() >= 19) {
      int year   = input.substring(0, 4).toInt();
      int month  = input.substring(5, 7).toInt();
      int day    = input.substring(8, 10).toInt();
      int hour   = input.substring(11, 13).toInt();
      int minute = input.substring(14, 16).toInt();
      int second = input.substring(17, 19).toInt();
      rtc.adjust(DateTime(year, month, day, hour, minute, second));
      Serial.println("Time set!");
    }
  }

  DateTime now = rtc.now();
  Serial.print(now.year());  Serial.print("-");
  print2(now.month());       Serial.print("-");
  print2(now.day());         Serial.print("  ");
  print2(now.hour());        Serial.print(":");
  print2(now.minute());      Serial.print(":");
  print2(now.second());
  Serial.println();

  delay(1000);
}
