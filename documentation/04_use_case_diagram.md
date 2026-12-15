
# 04. Use Case Diagram

## 1. Introduction

The use case diagram illustrates how the three main actors interact with the Ethiopia Astonomical Observing Site Assessment System.

The actors are:
- General User
- Researcher
- Administrator

## 2. Use Case Diagram

```plantuml
@startuml
left to right direction

actor "General User" as User
actor Researcher
actor Administrator as Admin

rectangle "Ethiopia Astronomical Observing Site Assessment System" {

    usecase "Select Observing Location" as UC1
    usecase "View Environmental Conditions" as UC2
    usecase "View Sky Quality Assessment" as UC3
    usecase "View Suitability Score" as UC4
    usecase "Compare Locations" as UC5
    usecase "View Location Recommendations" as UC6

    usecase "Log In" as UC7
    usecase "View Historical Information" as UC8
    usecase "Explore Historical Trends" as UC9

    usecase "Manage Datasets" as UC10
    usecase "Manage Observing Locations" as UC11
    usecase "Manage Researcher Accounts" as UC12
    usecase "Monitor System" as UC13
}

User --> UC1
User --> UC2
User --> UC3
User --> UC4
User --> UC5
User --> UC6

Researcher --> UC7
Researcher --> UC1
Researcher --> UC2
Researcher --> UC3
Researcher --> UC4
Researcher --> UC5
Researcher --> UC6
Researcher --> UC8
Researcher --> UC9

Admin --> UC7
Admin --> UC10
Admin --> UC11
Admin --> UC12
Admin --> UC13

@enduml
```
## 3. Diagram Preview

![Use Case Diagram](04_use_case_diagram.png)
