# Angular Weather App

A simple Angular web app that displays current weather information for a user-specified location.

## 🌐 Public API Used
**Open-Meteo**
- Free, public, no API key
- Includes geocoding and weather endpoints

## 📌 Assumptions
- City-based search only
- Current weather only
- English language responses

## 🚀 Build & Run with Docker

```bash
docker build -t weather-app .
docker run -p 8080:80 weather-app

