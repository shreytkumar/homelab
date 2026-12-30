#include <DHT.h>
DHT dht(4, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  float t = dht.readTemperature();
  if (isnan(t)) {
    Serial.println("no reading");
  } else {
    Serial.println(t);
  }
  delay(5000);
}
