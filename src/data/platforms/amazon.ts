import type { Platform } from './types';

export const amazon: Platform = {
  id: 'amazon',
  name: 'Amazon',
  logo: '🛒',
  tagline: 'The world\'s largest e-commerce platform powering $500B+ in GMV',
  category: 'E-Commerce',
  scale: '300M+ customers, 350M+ products, $500B+ GMV/year',
  difficulty: 'Expert',
  mainTechnologies: ['Java', 'AWS', 'DynamoDB', 'Aurora', 'Elasticsearch', 'Kafka', 'SQS', 'Redis', 'Lambda', 'Kinesis'],
  overview: 'Amazon\'s e-commerce platform originated microservices architecture. Processes 66,000 orders/hour on Prime Day, with a recommendation engine driving 35% of total revenue.',
  color: '#FF9900',
  gradientFrom: '#FF9900',
  gradientTo: '#e67e00',
  hld: {
    businessRequirements: [
      { id: 'br1', description: 'Serve 300M+ customers browsing and purchasing products globally' },
      { id: 'br2', description: 'Handle massive traffic spikes during Prime Day (10x normal)' },
      { id: 'br3', description: 'Provide personalized product recommendations driving 35% of revenue' },
      { id: 'br4', description: 'Process payments securely with fraud detection' },
      { id: 'br5', description: 'Manage inventory across 175+ fulfillment centers worldwide' },
    ],
    functionalRequirements: [
      { id: 'fr1', description: 'Product catalog browse, search, and filtering' },
      { id: 'fr2', description: 'Shopping cart and checkout with multiple payment methods' },
      { id: 'fr3', description: 'Order management: placement, tracking, cancellation, returns' },
      { id: 'fr4', description: 'Personalized recommendations based on browse/purchase history' },
      { id: 'fr5', description: 'Seller marketplace: list products, manage inventory, fulfill orders' },
      { id: 'fr6', description: 'Reviews and ratings for products' },
      { id: 'fr7', description: 'Prime membership benefits: free shipping, early access' },
    ],
    nonFunctionalRequirements: [
      { id: 'nfr1', description: 'Availability: 99.99% — 1 hour downtime = $34M lost revenue' },
      { id: 'nfr2', description: 'Search latency: < 100ms for product search results' },
      { id: 'nfr3', description: 'Checkout: < 500ms to prevent cart abandonment' },
      { id: 'nfr4', description: 'Scale: Handle 66,000 orders/hour on Prime Day' },
      { id: 'nfr5', description: 'Consistency: Strong for inventory/payments, eventual for catalog' },
    ],
    capacityEstimation: {
      dau: '50 million',
      mau: '300 million',
      requestsPerSecond: '100,000 RPS average',
      storagePerDay: '5 PB product catalog data',
      bandwidthPerDay: '50 Gbps',
      peakRPS: '1,000,000 RPS (Prime Day)',
    },
    architectureComponents: [
      {
        id: 'product-service',
        name: 'Product Catalog Service',
        type: 'service',
        description: 'Manages 350M+ product listings with rich metadata',
        responsibilities: ['Store product details, images, attributes', 'Index products for search', 'Handle seller product uploads', 'Maintain price history'],
        whyItExists: 'Central product data store enabling consistent product display across web, mobile, Alexa',
        alternatives: ['Monolithic product database (doesn\'t scale to 350M products)'],
        tradeoffs: ['Denormalized for read performance vs. update complexity'],
        technology: ['DynamoDB', 'Elasticsearch', 'S3 for images', 'CloudFront CDN'],
      },
      {
        id: 'order-service',
        name: 'Order Management Service',
        type: 'service',
        description: 'Orchestrates the complete order lifecycle from placement to delivery',
        responsibilities: ['Place orders with inventory reservation', 'Process payments via Payment Service', 'Route to fulfillment center', 'Track order status', 'Handle returns/refunds'],
        whyItExists: 'Orders require distributed transaction coordination across inventory, payment, fulfillment services',
        alternatives: ['Single monolithic checkout (can\'t scale independently)'],
        tradeoffs: ['SAGA pattern for distributed transactions vs. 2PC simplicity'],
        technology: ['Java', 'Aurora PostgreSQL', 'SQS', 'Step Functions'],
      },
      {
        id: 'search',
        name: 'Product Search Service',
        type: 'search',
        description: 'Full-text search across 350M+ products with faceted filtering and ranking',
        responsibilities: ['Index product catalog changes in real-time', 'Full-text search with typo tolerance', 'Faceted filtering (price, brand, rating)', 'Personalized ranking per user', 'Sponsored product injection'],
        whyItExists: '75% of Amazon purchases begin with search — it\'s the primary revenue driver',
        alternatives: ['Database LIKE queries (can\'t scale)', 'Solr'],
        tradeoffs: ['Search index eventual consistency vs. near-real-time indexing'],
        technology: ['Elasticsearch', 'OpenSearch', 'A9 (Amazon search)'],
      },
      {
        id: 'recommendation',
        name: 'Recommendation Service (A9)',
        type: 'service',
        description: 'ML-powered recommendations driving 35% of Amazon\'s revenue',
        responsibilities: ['Item-to-item collaborative filtering', '"Customers who bought X also bought Y"', 'Personalized homepage for each user', 'Email recommendations', 'Related products on product pages'],
        whyItExists: '$500B+ revenue, 35% ($175B) comes from recommendations — highest ROI system',
        alternatives: ['Manual curation (doesn\'t scale to 350M products)', 'Simple popularity ranking'],
        tradeoffs: ['ML training cost vs. $175B revenue contribution'],
        technology: ['SageMaker', 'Apache Spark', 'Python', 'TensorFlow'],
      },
      {
        id: 'inventory',
        name: 'Inventory Management Service',
        type: 'service',
        description: 'Real-time inventory tracking across 175+ fulfillment centers',
        responsibilities: ['Reserve inventory on order placement', 'Track stock levels per warehouse', 'Route to nearest fulfillment center', 'Trigger replenishment', 'Prevent overselling'],
        whyItExists: 'Incorrect inventory = customer dissatisfaction + wasted fulfillment costs',
        alternatives: ['Eventual consistency (risks overselling)'],
        tradeoffs: ['Strong consistency with locking vs. scalability — solved with optimistic locking + CRDT'],
        technology: ['DynamoDB with strong consistency', 'Aurora for ACID guarantees'],
      },
    ],
    scalingStrategies: [
      { type: 'horizontal', title: 'Microservices with Independent Scaling', description: 'Each service scales independently based on its bottleneck', implementation: 'Checkout scales 100x on Prime Day; search scales 50x; recommendation scales 20x' },
      { type: 'sharding', title: 'DynamoDB Partition Key Sharding', description: 'Product catalog sharded by product_id across DynamoDB partitions', implementation: 'Hash sharding on product_id; hot partition mitigation with random suffix + scatter-gather' },
      { type: 'geo-distribution', title: 'Multi-Region AWS Deployment', description: 'US-East, EU-West, AP-Southeast regions with Route53 geolocation routing', implementation: 'DynamoDB Global Tables for multi-region replication' },
    ],
    databaseDesign: [
      { type: 'NoSQL', name: 'Amazon DynamoDB', useCase: 'Product catalog, shopping cart, session data', indexing: ['Partition key: product_id', 'GSI on category, seller_id', 'LSI on price'], queryOptimization: ['DAX cache layer', 'Avoid hot partitions with write sharding'] },
      { type: 'SQL', name: 'Aurora PostgreSQL', useCase: 'Orders, payments, seller accounts', indexing: ['B-tree on order_id', 'Composite index on customer_id + created_at'], queryOptimization: ['Read replicas for order history', 'Partitioning by year for old orders'] },
      { type: 'Search', name: 'Amazon OpenSearch', useCase: 'Product search with facets, full-text', indexing: ['Inverted index on title, description', 'BM25 ranking', 'Dense vector index for semantic search'], queryOptimization: ['Shard routing by category', 'Index aliases for zero-downtime updates'] },
    ],
    cachingStrategy: [
      { layer: 'CDN', description: 'Product images and static assets on CloudFront', ttl: '7 days for product images, 1 hour for prices', evictionPolicy: 'Origin-controlled via Cache-Control headers', invalidationStrategy: 'Tag-based invalidation on product updates' },
      { layer: 'Redis', description: 'DAX for DynamoDB, Redis for cart and sessions', ttl: 'Cart: 7 days, Sessions: 30 days, Catalog: 5 min', evictionPolicy: 'allkeys-lru', invalidationStrategy: 'Write-through on cart updates' },
    ],
    communicationPatterns: [
      { type: 'Asynchronous', description: 'SQS for order processing pipeline', useCases: ['Order placed → inventory reserved → payment charged → fulfillment triggered'] },
      { type: 'Event-Driven', description: 'Kinesis for real-time analytics', useCases: ['Clickstream analytics', 'Real-time recommendation updates', 'Fraud detection signals'] },
      { type: 'Synchronous', description: 'REST/gRPC for checkout flow', useCases: ['Add to cart', 'Price check', 'Inventory check'] },
    ],
    reliability: [
      { pattern: 'SAGA Orchestration', description: 'AWS Step Functions orchestrates the checkout SAGA', implementation: 'Reserve inventory → Charge payment → Fulfill order; compensate on any failure' },
      { pattern: 'Idempotency', description: 'Every order operation uses idempotency keys', implementation: 'Idempotency token in header; DynamoDB conditional writes prevent duplicates' },
      { pattern: 'Bulkhead', description: 'Separate thread pools for critical paths', implementation: 'Checkout thread pool isolated from recommendation/search' },
    ],
    security: [
      { aspect: 'Payment', implementation: 'PCI-DSS Level 1; tokenized cards via Braintree/Amazon Pay' },
      { aspect: 'Fraud Detection', implementation: 'ML models on order patterns; velocity checks; device fingerprinting' },
      { aspect: 'Authorization', implementation: 'IAM for service-to-service; Cognito for user sessions' },
    ],
    architectureDiagram: `graph TB
    User[👤 Customer] --> CDN[☁️ CloudFront CDN]
    User --> APIGW[🔀 API Gateway]

    APIGW --> Search[🔍 Search Service]
    APIGW --> Cart[🛒 Cart Service]
    APIGW --> Order[📦 Order Service]
    APIGW --> Product[📄 Product Service]
    APIGW --> Rec[🤖 Recommendation]

    Search --> OpenSearch[(🔍 OpenSearch)]
    Cart --> Redis[(⚡ Redis)]
    Product --> DynamoDB[(🗄️ DynamoDB)]
    Order --> Aurora[(🗄️ Aurora PG)]
    Rec --> SageMaker[🧠 SageMaker]

    Order --> SQS[📨 SQS Queue]
    SQS --> Inventory[📊 Inventory Svc]
    SQS --> Payment[💳 Payment Svc]
    SQS --> Fulfill[🏭 Fulfillment Svc]

    User --> Kinesis[📡 Kinesis]
    Kinesis --> Analytics[📊 Analytics]
    Kinesis --> FraudML[🛡️ Fraud Detection]`,
  },
  lld: {
    designPatterns: [
      {
        name: 'Builder',
        category: 'Creational',
        problem: 'Constructing complex Order objects with many optional fields (items, address, payment, promotions)',
        solution: 'Builder pattern constructs Order step-by-step with a fluent API',
        whyUsed: 'Orders have 20+ optional fields; constructor telescoping becomes unmaintainable',
        alternatives: ['Telescoping constructor (unreadable)', 'JavaBeans with setters (mutable, not thread-safe)'],
        javaCode: `public class Order {
    private final String orderId;
    private final String customerId;
    private final List<OrderItem> items;
    private final Address shippingAddress;
    private final PaymentMethod paymentMethod;
    private final String promoCode;
    private final boolean isPrimeOrder;

    private Order(Builder builder) {
        this.orderId = UUID.randomUUID().toString();
        this.customerId = builder.customerId;
        this.items = Collections.unmodifiableList(builder.items);
        this.shippingAddress = builder.shippingAddress;
        this.paymentMethod = builder.paymentMethod;
        this.promoCode = builder.promoCode;
        this.isPrimeOrder = builder.isPrimeOrder;
    }

    public static class Builder {
        private String customerId;
        private List<OrderItem> items = new ArrayList<>();
        private Address shippingAddress;
        private PaymentMethod paymentMethod;
        private String promoCode;
        private boolean isPrimeOrder = false;

        public Builder customerId(String id) { this.customerId = id; return this; }
        public Builder addItem(OrderItem item) { this.items.add(item); return this; }
        public Builder shippingAddress(Address address) { this.shippingAddress = address; return this; }
        public Builder paymentMethod(PaymentMethod pm) { this.paymentMethod = pm; return this; }
        public Builder promoCode(String code) { this.promoCode = code; return this; }
        public Builder prime() { this.isPrimeOrder = true; return this; }
        public Order build() {
            Objects.requireNonNull(customerId, "Customer ID required");
            if (items.isEmpty()) throw new IllegalStateException("Order must have items");
            return new Order(this);
        }
    }
}

// Usage
Order order = new Order.Builder()
    .customerId("C123")
    .addItem(new OrderItem("ASIN123", 2, 29.99))
    .shippingAddress(defaultAddress)
    .paymentMethod(creditCard)
    .prime()
    .build();`,
      },
    ],
    classDiagrams: [
      {
        title: 'E-Commerce Order Domain',
        description: 'Core classes for Amazon\'s order management system',
        mermaidCode: `classDiagram
    class Order {
        +String orderId
        +String customerId
        +List~OrderItem~ items
        +OrderStatus status
        +Money totalAmount
        +Address shippingAddress
        +placeOrder()
        +cancelOrder()
        +calculateTotal()
    }

    class OrderItem {
        +String productId
        +int quantity
        +Money unitPrice
        +String sellerId
        +getSubtotal() Money
    }

    class Product {
        +String productId
        +String title
        +Money price
        +int stockCount
        +String category
        +List~Review~ reviews
        +decrementStock()
    }

    class Inventory {
        +String productId
        +String warehouseId
        +int quantity
        +reserveStock(qty) boolean
        +releaseReservation()
    }

    class PaymentService {
        +charge(order, paymentMethod) PaymentResult
        +refund(orderId) RefundResult
        -validateCard()
        -detectFraud()
    }

    Order "1" --> "1..*" OrderItem
    OrderItem --> "1" Product
    Product --> "1..*" Inventory
    Order ..> PaymentService : uses`,
      },
    ],
    erDiagram: {
      title: 'Amazon Core Schema',
      description: 'Database schema for the order and product system',
      mermaidCode: `erDiagram
    CUSTOMERS {
        uuid customer_id PK
        string email UK
        string name
        boolean is_prime
        timestamp prime_expires
        string default_address_id FK
    }

    PRODUCTS {
        string asin PK
        string title
        text description
        string category
        decimal price
        float avg_rating
        int review_count
        string seller_id FK
    }

    ORDERS {
        uuid order_id PK
        uuid customer_id FK
        string status
        decimal total_amount
        string promo_code
        timestamp placed_at
        timestamp estimated_delivery
    }

    ORDER_ITEMS {
        uuid item_id PK
        uuid order_id FK
        string asin FK
        int quantity
        decimal unit_price
        string seller_id FK
    }

    INVENTORY {
        uuid inv_id PK
        string asin FK
        string warehouse_id
        int quantity
        int reserved_quantity
    }

    PAYMENTS {
        uuid payment_id PK
        uuid order_id FK
        decimal amount
        string status
        string method_type
        string idempotency_key UK
    }

    CUSTOMERS ||--o{ ORDERS : places
    ORDERS ||--o{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : included_in
    PRODUCTS ||--o{ INVENTORY : tracked_in
    ORDERS ||--|| PAYMENTS : paid_by`,
    },
    apiDesign: [
      {
        method: 'GET',
        path: '/api/v1/products/search',
        description: 'Search products with filters and pagination',
        responseBody: '{"products": [...], "totalResults": 1500, "facets": {"brand": [...], "price": {...}}, "nextPage": "token"}',
        statusCodes: [{ code: 200, description: 'Results returned' }],
        rateLimitPerMinute: 120,
      },
      {
        method: 'POST',
        path: '/api/v1/orders',
        description: 'Place a new order',
        requestBody: '{"cartId": "uuid", "shippingAddressId": "uuid", "paymentMethodId": "uuid", "idempotencyKey": "uuid"}',
        responseBody: '{"orderId": "uuid", "status": "CONFIRMED", "estimatedDelivery": "2024-01-05", "total": 49.99}',
        statusCodes: [{ code: 201, description: 'Order placed' }, { code: 409, description: 'Inventory conflict' }, { code: 402, description: 'Payment failed' }],
        rateLimitPerMinute: 10,
      },
    ],
    sequenceDiagrams: [
      {
        title: 'Checkout Flow with SAGA',
        description: 'Amazon\'s distributed checkout process using the SAGA pattern',
        mermaidCode: `sequenceDiagram
    participant U as User
    participant OS as Order Service
    participant IS as Inventory Service
    participant PS as Payment Service
    participant FS as Fulfillment Service
    participant SQS as SQS Queue

    U->>OS: POST /orders {cartId, addressId, paymentId}
    OS->>OS: Create order (PENDING)
    OS->>IS: Reserve inventory for all items
    IS-->>OS: Inventory reserved ✓
    OS->>PS: Charge payment (idempotency key)
    PS-->>OS: Payment successful ✓
    OS->>OS: Update order status: CONFIRMED
    OS->>SQS: Publish OrderConfirmed event
    OS-->>U: 201 {orderId, estimatedDelivery}

    SQS->>FS: OrderConfirmed event
    FS->>FS: Assign to nearest warehouse
    FS->>IS: Deduct inventory
    FS-->>SQS: OrderFulfilled event

    Note over OS,FS: Compensation flow if payment fails
    alt Payment fails
        OS->>IS: Release inventory reservation
        OS->>OS: Update order status: FAILED
        OS-->>U: 402 Payment failed
    end`,
      },
    ],
    domainModel: '// Amazon Domain: Order is aggregate root\n// Product is separate aggregate\n// Inventory is consistency boundary\n// Payment uses strong consistency',
    dataFlow: [
      { step: 1, description: 'User searches products via Elasticsearch', component: 'Search Service' },
      { step: 2, description: 'Product detail page loads from DynamoDB + CDN', component: 'Product Service' },
      { step: 3, description: 'Add to cart stored in Redis', component: 'Cart Service' },
      { step: 4, description: 'Checkout: inventory reserved, payment charged', component: 'Order Service' },
      { step: 5, description: 'SAGA orchestration via SQS + Step Functions', component: 'Step Functions' },
      { step: 6, description: 'Order routed to fulfillment center', component: 'Fulfillment Service' },
      { step: 7, description: 'Tracking updates streamed via Kinesis', component: 'Tracking Service' },
    ],
  },
  algorithms: [
    {
      name: 'Item-to-Item Collaborative Filtering',
      category: 'Recommendation',
      description: 'Amazon\'s patented algorithm: for each product, find the N most similar products based on co-purchase patterns',
      useCase: '"Customers who bought X also bought Y" — drives 35% of Amazon\'s revenue',
      timeComplexity: 'O(n²) preprocessing, O(1) at query time with precomputed table',
      spaceComplexity: 'O(n²) for similarity matrix (manageable at item-level not user-level)',
      pseudocode: `// Offline: Build item similarity table
function buildSimilarityTable(purchaseHistory):
    for each item_i in catalog:
        for each item_j in catalog:
            coOccurrences = count(users who bought both i and j)
            similarity[i][j] = cosineSimilarity(i, j, coOccurrences)

// Online: Get recommendations for item
function getSimilarItems(itemId, n):
    return topN(similarity[itemId], n)`,
    },
  ],
  interviewQuestions: [
    {
      level: 'Senior',
      category: 'HLD',
      question: 'Design Amazon\'s shopping cart. How do you handle concurrent modifications and cart merging when a user logs in?',
      keyPoints: ['Redis for anonymous cart', 'Merge strategy on login', 'Optimistic locking for concurrent updates', 'Cart persistence across sessions'],
      expectedAnswer: 'Anonymous cart in Redis by session ID; user cart in DynamoDB; on login merge carts (prefer logged-in cart) with conflict resolution',
    },
    {
      level: 'Staff',
      category: 'Tradeoff',
      question: 'How does Amazon prevent overselling during Prime Day flash sales while maintaining performance?',
      keyPoints: ['Optimistic locking', 'Redis atomic DECR', 'Queue-based reservation', 'Eventual consistency acceptable for display vs. strong for purchase'],
      expectedAnswer: 'Redis DECR for atomic stock decrement; DynamoDB conditional writes as final check; queue excess requests; show "limited" warning at threshold',
    },
  ],
};
