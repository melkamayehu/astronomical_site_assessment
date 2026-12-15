# 07. Technology Stack Selection

## 1. Introduction

The Ethiopia Astronomical Observing Site Assessment System will use technologies suitable for web application development, scientific data processing, geographical visualization, and data management.

The selected technologies should support the analysis of astronomical and environmental datasets, interactive location selection, observing-site comparisons, and visualization of assessment results.

## 2. Proposed Technology Stack

### 2.1 Programming Language: Python

Python will be the primary programming language for the system.

Reasons for selection:
- Supports scientific and numerical computing.
- Provides libraries for environmental and astronomical data analysis.
- Supports data visualization and machine learning.
- Integrates with web application frameworks.

### 2.2 Frontend: Streamlit

Streamlit is proposed for developing the application's user interface.

Responsibilities:
- Display the application dashboard.
- Provide interactive location selection.
- Display environmental conditions.
- Present sky-quality assessment results.
- Support location comparisons.
- Display observing-site recommendations.

### 2.3 Data Processing: Pandas and NumPy

Pandas and NumPy will support data preparation and numerical analysis.

Pandas:
- Load and organize datasets.
- Clean and preprocess data.
- Handle missing values.
- Filter information by observing location.
- Analyze historical observations.

NumPy:
- Perform numerical calculations.
- Support statistical operations.
- Calculate numerical assessment indicators.

### 2.4 Data Visualization: Plotly

Plotly will be used to create interactive visualizations.

Responsibilities:
- Display environmental trends.
- Visualize sky-quality indicators.
- Compare observing locations.
- Present historical assessment trends.
- Display observing suitability scores.

### 2.5 Interactive Maps: Folium

Folium is proposed for geographical visualization.

Responsibilities:
- Display observing locations on an interactive map.
- Show location markers.
- Allow users to explore geographical locations.
- Support the visualization of selected observing sites.

### 2.6 Database: SQLite / PostgreSQL

SQLite may be used during initial development and prototyping.

PostgreSQL may be adopted for a more complete deployed application requiring multiple users and centralized data management.

The final database choice will depend on the system's deployment requirements.

### 2.7 Development Environment: Visual Studio Code

Visual Studio Code will be used as the primary development environment.

It will support:
- Writing and organizing source code.
- Managing project files.
- Installing development extensions.
- Debugging application components.
- Managing version control.

### 2.8 Version Control: Git and GitHub

Git and GitHub will support source-code management and project collaboration.

Responsibilities:
- Track development changes.
- Maintain project versions.
- Organize source code.
- Support backup and collaboration.

## 3. Summary of Proposed Technologies

| Component | Proposed Technology |
|---|---|
| Programming Language | Python |
| User Interface | Streamlit |
| Data Processing | Pandas, NumPy |
| Data Visualization | Plotly |
| Interactive Maps | Folium |
| Initial Database | SQLite |
| Potential Production Database | PostgreSQL |
| Development Environment | VS Code |
| Version Control | Git and GitHub |

## 4. Technology Selection Considerations

The technologies are selected based on:

- Ease of development and maintenance.
- Compatibility with scientific datasets.
- Support for interactive visualization.
- Ability to process environmental and astronomical information.
- Integration between application components.
- Potential for future expansion.

## 5. Future Considerations

Additional technologies may be introduced depending on the available datasets and application requirements.

These may include:

- Astropy for astronomical calculations and data processing.
- Scikit-learn for machine learning and predictive analysis, if justified by the available data.
- FastAPI for a separate backend API if the application requires a more complex architecture.
- PostgreSQL for centralized data storage and multi-user deployment.

## 6. Summary

The proposed technology stack uses Python and its scientific computing ecosystem to support astronomical observing-site assessment.

Streamlit will provide the initial web interface, while Pandas, NumPy, Plotly, and Folium will support data processing and visualization.

The final technology choices will be reviewed after examining the actual datasets and confirming the application's deployment and authentication requirements.