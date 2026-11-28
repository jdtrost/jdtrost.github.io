// Project 2.21: Water level detector
// From the UNO Workshop guide for the ELEGOO UNO R3 kit

// Water Level Sensor - rebuilt from the Elegoo 2.21 lesson
// (Elegoo's download link for this file is broken.)
// Sensor S pin -> A0, + -> 5V, - -> GND

int adc_id = 0;          // read from analog pin A0
int HistoryValue = 0;    // last value we printed
char printBuffer[128];   // space to build the message

void setup()
{
  Serial.begin(9600);
}

void loop()
{
  int value = analogRead(adc_id); // get adc value

  // only print when the value changed by more than 10
  if (((HistoryValue >= value) && ((HistoryValue - value) > 10)) ||
      ((HistoryValue < value) && ((value - HistoryValue) > 10)))
  {
    sprintf(printBuffer, "ADC%d level is %d\n", adc_id, value);
    Serial.print(printBuffer);
    HistoryValue = value;
  }
}
