# המסלול: טלפון, אתר, מטבח וחזרה

```mermaid
sequenceDiagram
    participant Phone as Phone (browser)
    participant Pages as Pages (site/index.html)
    participant Worker as Worker (chef)
    Phone->>Pages: GET /
    Pages-->>Phone: index.html
    Phone->>Worker: GET /?dish=1
    Worker-->>Phone: JSON { dish, nuts, answer }
    Note over Phone: The answer appears next to the dish
```
