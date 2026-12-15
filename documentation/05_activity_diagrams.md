# Location Assessment Activity Diagram

```mermaid
flowchart TD
    A([Start]) --> B[Open application]
    B --> C[Select location]
    C --> D[Retrieve available data]
    D --> E{Data available?}
    E -->|Yes| F[Process data]
    E -->|No| G[Display unavailable message]
    F --> H[Assess suitability]
    H --> I[Display results]
    G --> J([End])
    I --> J
```
![alt text](mermaid-diagram.png)