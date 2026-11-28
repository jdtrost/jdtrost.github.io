// Project 2.11: Weather station
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// DHT11 temperature and humidity sensor
// Needs the "DHT sensor library" by Adafruit (see the library box above)

#include <DHT.h>

#define DHTPIN 2        // the sensor's S pin goes to pin 2
#define DHTTYPE DHT11   // our sensor is the blue DHT11

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();
  Serial.println("Reading temperature and humidity...");
}

void loop() {
  delay(2000);   // the DHT11 likes a 2 second rest between readings

  float humidity = dht.readHumidity();
  float tempC = dht.readTemperature();       // Celsius
  float tempF = dht.readTemperature(true);   // Fahrenheit

  if (isnan(humidity) || isnan(tempC)) {     // isnan = "is not a number"
    Serial.println("Can't read the sensor. Check the wires!");
    return;
  }

  Serial.print("Temperature: ");
  Serial.print(tempF, 1);
  Serial.print(" F (");
  Serial.print(tempC, 1);
  Serial.print(" C)   Humidity: ");
  Serial.print(humidity, 0);
  Serial.println(" %");
}
