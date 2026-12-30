import os

import paho.mqtt.publish as publish
import psycopg2
import serial

# DB_HOST and PGPASSWORD come from a private env file that is not in this repo.
ser = serial.Serial("/dev/ttyACM0", 9600, timeout=10)
db = psycopg2.connect(host=os.environ["DB_HOST"], dbname="postgres", user="postgres")
db.autocommit = True

while True:
    line = ser.readline().decode(errors="ignore").strip()
    try:
        temp = float(line)
    except ValueError:
        continue
    publish.single("lab/temperature", str(temp), hostname="localhost")
    db.cursor().execute(
        "INSERT INTO readings (sensor, value) VALUES ('dht11', %s)", (temp,)
    )
    print(temp, flush=True)
