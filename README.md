# Home server lab with live sensor monitoring

A small server rack I built over winter break to learn Linux, networking, containers and basic embedded work. An Arduino temperature sensor feeds a database and a live graph, and the lab watches, backs up and reports on itself.

**Status:** in progress (started December 2026). I built it by following a step by step guide, and the code here is adapted from that guide.

<img src="rack.jpg" alt="The rack: small console screen, network switch, patch panel, two mini PCs, Arduino with the temperature sensor, and a touchscreen showing the status page" width="420">

## What it does

```
Arduino UNO + DHT11 --USB--> Python service --> PostgreSQL --> Grafana graph
                                   |
                                   +--> MQTT (Mosquitto)
```

- Logs a temperature reading every 5 seconds and plots it live
- Checks 8 services every 60 seconds and shows them on a touchscreen in the rack
- Sends one status message to Discord every morning
- Backs up the main server every night

## Hardware

| Part | Role |
|---|---|
| 2 used Lenovo mini PCs (i5-8500T, 16 GB) | Run Proxmox |
| 10 inch, 12U rack | Holds both PCs, switch, Arduino and screens |
| TP-Link TL-SG108E switch | Connects both PCs to the network |
| UPS | Keeps both PCs on in a power cut |
| 9 inch touchscreen | Shows the live status page |
| Arduino UNO, DHT11 sensor | Temperature readings |

## Software

| Area | Tools |
|---|---|
| Virtual machines | Proxmox, Ubuntu Server |
| Containers | Docker, Portainer, Coolify |
| Data and graphs | PostgreSQL, Grafana |
| Monitoring and automation | Uptime Kuma, n8n |
| Networking and security | Tailscale, AdGuard Home, CrowdSec, Cloudflare Tunnel |
| Infrastructure as code | Terraform (test VM only) |
| PLC | OpenPLC, ladder logic |

## What I tested

- **Backup:** restored a full VM from its backup in under 2 minutes, and both disks came back
- **Power cut:** pulled the UPS plug, and both PCs stayed on
- **Security:** blocked a test address with CrowdSec
- **Terraform:** created a VM from a file, changed it, then deleted it
- **PLC:** a ladder logic timer keeps an LED on for 5 seconds after a button is released

Not tested yet: the automatic shutdown when the UPS battery runs low.

## Problems I ran into

- **The sensor read too warm.** It sat behind a PC fan and measured exhaust air. Moving it fixed the readings.
- **The sensor gave no readings at first.** Two wires were swapped.
- **One server cuts out by itself (open).** It has stopped at least 6 times with no error in the log. The processor was at 40 °C and an 11 minute backup ran fine, so I swapped the two power adapters to see if the problem follows the adapter or stays with the PC.

## Files

- `sensor/temperature_sensor.ino`: reads the DHT11 and prints a value every 5 seconds
- `sensor/bridge.py`: reads the board over USB and saves each value
- `sensor/lab-bridge.service`: keeps the bridge running after a restart
- `terraform/main.tf`: the test VM
- `automation/daily_status.js`: builds the morning status message

Passwords, tokens and addresses are left out.

## Next

- Measure how much faster a warm sensor cools with a fan than in still air
- Send the PLC button and lamp status to Grafana
- Set a heat alert
