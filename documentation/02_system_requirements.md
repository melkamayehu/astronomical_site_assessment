# 02. System Requirements

## 1. Introduction

The Ethiopia Astronomical Observing Site Assessment System is a web-based application designed to evaluate, compare, and identify suitable astronomical observing locations across Ethiopia.

The system will analyze environmental conditions and astronomical sky-quality parameters to assess the suitability of different observing sites.

## 2. Functional Requirements

### FR-01: Location Selection
- Users shall select observing locations using an interactive map.
- Users shall select locations from a dropdown list.
- Users shall search for available observing locations.
- The system shall display information about the selected location.

### FR-02: Environmental Assessment
- The system shall analyze available environmental parameters.
- The system shall display environmental assessment results.
- The system shall present relevant information using charts and visualizations.

### FR-03: Sky Quality Assessment
- The system shall assess astronomical sky-quality parameters.
- The system shall display relevant sky-quality indicators.
- The system shall present an overall sky-quality assessment.

### FR-04: Observing Suitability Assessment
- The system shall estimate the suitability of selected locations for astronomical observations.
- The system shall calculate a suitability score based on available parameters.
- The system shall classify observing suitability into understandable categories.

### FR-05: Location Comparison
- Users shall be able to select multiple observing locations.
- The system shall compare environmental and sky-quality conditions.
- The system shall display comparison results using charts and tables.

### FR-06: Location Recommendations
- The system shall automatically recommend favorable observing locations.
- Users shall be able to manually select locations for comparison.
- The system shall provide explanations for its recommendations based on assessment results.

### FR-07: Historical Data Analysis
- The system shall provide historical information exclusively to authorized researchers.
- Researchers shall be able to explore historical trends.
- General users shall not have access to historical analysis.

### FR-08: Data Visualization
- The system shall display assessment results through interactive charts, graphs, maps, and tables.
- Users shall be able to explore available assessment information.

### FR-09: Dataset Management
- Administrators shall be able to add and update datasets.
- Administrators shall be able to manage available data.
- Researchers shall have view-only access to datasets.
- Researchers shall not be able to download datasets.

## 3. Non-Functional Requirements

### NFR-01: Usability
The application shall provide a simple, clear, and user-friendly interface.

### NFR-02: Performance
The system shall process available data efficiently and display results within a reasonable time.

### NFR-03: Security
The system shall restrict access to historical information and administrative functions according to user roles.

### NFR-04: Reliability
The system shall handle missing or unavailable data appropriately and provide meaningful error messages.

### NFR-05: Maintainability
The system shall use a modular architecture that supports future modifications.

### NFR-06: Scalability
The system shall support additional observing locations, datasets, and assessment parameters.

## 4. User Access Restrictions

| Functionality | General User | Researcher | Administrator |
|---|---|---|---|
| Select locations | Yes | Yes | Yes |
| View current assessment | Yes | Yes | Yes |
| Compare locations | Yes | Yes | Yes |
| View recommendations | Yes | Yes | Yes |
| Historical analysis | No | Yes | Yes |
| View datasets | No direct access | Yes | Yes |
| Download datasets | No | No | As authorized |
| Manage datasets | No | No | Yes |
| Manage user access | No | No | Yes |

## 5. System Constraints

- Assessment results depend on the availability and quality of datasets.
- The initial system focuses on selected observing locations in Ethiopia.
- Historical analysis depends on historical data availability.
- The system provides decision-support information and does not guarantee actual observing conditions.

## 6. Expected Outcome

The system will provide an interactive platform for assessing and comparing astronomical observing locations in Ethiopia.

It will help users understand observing conditions, compare locations, and identify potentially favorable sites while providing researchers with additional historical analysis capabilities.