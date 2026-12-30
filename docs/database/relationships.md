# Database relationship design

```mermaid
erDiagram
  Category ||--o{ Category : parent
  Category ||--o{ Product : contains
  Product ||--|{ ProductVariant : sells
  Product ||--o{ ProductTranslation : has
  Product ||--o{ ProductMedia : shows
  Product }o--o{ Collection : grouped
  ProductVariant ||--o{ Inventory : stocked
  Warehouse ||--o{ Inventory : holds
  Inventory ||--o{ InventoryMovement : ledger
  User ||--o| Customer : is
  User }o--o{ Role : granted
  Role }o--o{ Permission : allows
  Customer ||--o{ Address : owns
  Customer ||--o{ Order : places
  Order ||--|{ OrderItem : snapshots
  Order ||--o{ Payment : paid_by
  Payment ||--o{ PaymentEvent : records
  Order ||--o{ Shipment : ships
  Order ||--o{ ReturnRequest : returns
```

Rules: money columns are `BigInt` Rial; `OrderItem` copies name, SKU and prices; inventory
changes only through movements; products are soft-deleted; financial rows are never updated
after finalisation.
