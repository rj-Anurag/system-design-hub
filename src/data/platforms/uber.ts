import type { Platform } from './types';

export const uber: Platform = {
  id: 'uber',
  name: 'Uber',
  logo: '🚗',
  tagline: 'Ride-sharing at planetary scale — real-time geo-matching for millions',
  category: 'Ride-Sharing',
  scale: '28M+ trips/day, 6M+ active drivers',
  difficulty: 'Expert',
  mainTechnologies: ['Go', 'Python', 'Node.js', 'MySQL', 'Cassandra', 'Kafka', 'Redis', 'Elasticsearch', 'Ringpop', 'H3'],
  overview: 'Uber operates in 70+ countries, matches riders and drivers in real-time using geospatial algorithms, with a payments platform processing millions of transactions daily.',
  color: '#000000',
  gradientFrom: '#1a1a1a',
  gradientTo: '#333333',
  hld: {
    businessRequirements: [
      { id: 'br1', description: 'Match riders with nearby drivers in under 2 minutes' },
      { id: 'br2', description: 'Accurate ETA predictions and route optimization' },
      { id: 'br3', description: 'Reliable payment processing with fraud detection' },
      { id: 'br4', description: 'Real-time GPS tracking of trips' },
      { id: 'br5', description: 'Surge pricing based on supply/demand' },
    ],
    functionalRequirements: [
      { id: 'fr1', description: 'Rider requests a trip with pickup/dropoff location' },
      { id: 'fr2', description: 'System finds nearby available drivers (within 5-10km)' },
      { id: 'fr3', description: 'Driver accepts/rejects trip request' },
      { id: 'fr4', description: 'Real-time location tracking during trip' },
      { id: 'fr5', description: 'Fare calculation based on distance, time, surge multiplier' },
      { id: 'fr6', description: 'Driver and rider rating after trip completion' },
    ],
    nonFunctionalRequirements: [
      { id: 'nfr1', description: 'Availability: 99.99% — downtime directly loses revenue' },
      { id: 'nfr2', description: 'Matching latency: < 500ms for driver matching' },
      { id: 'nfr3', description: 'Location update throughput: 6M+ GPS pings/second' },
      { id: 'nfr4', description: 'Geo-queries: find drivers within radius in < 100ms' },
    ],
    capacityEstimation: {
      dau: '28 million trips/day',
      mau: '131 million users',
      requestsPerSecond: '50,000 RPS average',
      storagePerDay: '50 TB trip data/day',
      bandwidthPerDay: '5 Gbps location updates',
      peakRPS: '200,000 RPS peak (weekends)',
    },
    architectureComponents: [
      {
        id: 'dispatch',
        name: 'Dispatch System',
        type: 'service',
        description: 'Core matching engine that matches riders to drivers using geospatial queries',
        responsibilities: ['Real-time driver matching', 'Supply/demand calculation', 'Surge pricing computation', 'ETA prediction'],
        whyItExists: 'The entire Uber business depends on accurate, fast matching of supply and demand',
        alternatives: ['Simple proximity matching (naive)', 'Broadcast to all drivers (inefficient)'],
        tradeoffs: ['H3 geohashing balances precision vs. query speed'],
        technology: ['Go', 'H3 (Uber geospatial library)', 'Redis', 'gRPC'],
      },
      {
        id: 'location',
        name: 'Real-time Location Service',
        type: 'service',
        description: 'Ingests GPS pings from millions of driver apps and maintains current positions',
        responsibilities: ['Ingest 6M+ GPS pings/second', 'Store driver positions in Redis Geo', 'Broadcast location to active riders', 'Filter noise in GPS data'],
        whyItExists: 'Location accuracy directly impacts match quality, ETA accuracy, and user trust',
        alternatives: ['Polling model (too much battery/bandwidth)', 'Websockets only (state management issues)'],
        tradeoffs: ['Eventual consistency for location vs. strong consistency cost'],
        technology: ['Go', 'Redis GEO', 'Kafka', 'Websockets'],
      },
      {
        id: 'payment',
        name: 'Payment Service',
        type: 'service',
        description: 'Processes payments for trips with idempotency and fraud detection',
        responsibilities: ['Charge rider after trip', 'Pay driver weekly/daily', 'Handle payment failures/retries', 'Fraud detection', 'Multi-currency support'],
        whyItExists: 'Core revenue function; requires ACID guarantees unlike other services',
        alternatives: ['Third-party payment processor only (less control)'],
        tradeoffs: ['Strong consistency (2PC) for payments despite latency cost'],
        technology: ['Java', 'MySQL', 'Stripe/Braintree', 'Kafka'],
      },
    ],
    scalingStrategies: [
      { type: 'geo-distribution', title: 'City-based Sharding', description: 'Data and services sharded by city/region', implementation: 'Each city cluster handles its own matching; cross-city trips use inter-cluster communication' },
      { type: 'horizontal', title: 'Stateless Dispatch Servers', description: 'Dispatch servers are stateless; state stored in Redis', implementation: 'Horizontal scaling of dispatch fleet; Redis GEO handles spatial state' },
    ],
    databaseDesign: [
      { type: 'SQL', name: 'MySQL (Schemaless)', useCase: 'Trip records, driver profiles, user accounts', indexing: ['Geospatial index on pickup/dropoff', 'B-tree on trip_id, driver_id, rider_id'], queryOptimization: ['Vitess for MySQL sharding', 'Read replicas for analytics'] },
      { type: 'NoSQL', name: 'Redis GEO', useCase: 'Real-time driver positions', indexing: ['Geohash-based spatial index'], queryOptimization: ['GEORADIUS for nearby driver queries', 'TTL for stale driver positions'] },
    ],
    cachingStrategy: [
      { layer: 'Redis', description: 'Driver locations stored as Redis GEO sets', ttl: '30 seconds (driver considered offline after)', evictionPolicy: 'allkeys-lru', invalidationStrategy: 'Automatic TTL expiry' },
    ],
    communicationPatterns: [
      { type: 'Asynchronous', description: 'Kafka for trip events and driver updates', useCases: ['Trip completion events', 'Payment processing', 'Analytics'] },
      { type: 'Synchronous', description: 'gRPC for real-time dispatch', useCases: ['Driver matching', 'ETA calculation'] },
      { type: 'Event-Driven', description: 'WebSockets for location streaming', useCases: ['Real-time map updates to rider', 'Driver heading updates'] },
    ],
    reliability: [
      { pattern: 'Idempotency Keys', description: 'Payment retries use idempotency keys to prevent double-charges', implementation: 'UUID per payment attempt; check before processing' },
      { pattern: 'SAGA Pattern', description: 'Distributed transaction across dispatch, payment, driver payout services', implementation: 'Choreography-based SAGA with compensating transactions' },
    ],
    security: [
      { aspect: 'Driver Verification', implementation: 'Background checks, document verification via AI' },
      { aspect: 'Payment Security', implementation: 'PCI-DSS compliance; tokenized card storage' },
    ],
    architectureDiagram: `graph TB
    RiderApp[📱 Rider App] --> APIGW[API Gateway]
    DriverApp[🚗 Driver App] --> APIGW

    APIGW --> Dispatch[⚡ Dispatch Service]
    APIGW --> Location[📍 Location Service]
    APIGW --> Trip[🗺️ Trip Service]
    APIGW --> Payment[💳 Payment Service]

    Location --> Redis[(⚡ Redis GEO)]
    Dispatch --> Redis
    Dispatch --> ETA[🕒 ETA Service]

    Trip --> MySQL[(🗄️ MySQL/Vitess)]
    Payment --> MySQL

    Location --> Kafka[📨 Kafka]
    Trip --> Kafka
    Kafka --> Analytics[📊 Analytics]
    Kafka --> ML[🤖 ML Platform]`,
  },
  lld: {
    designPatterns: [
      {
        name: 'Strategy',
        category: 'Behavioral',
        problem: 'Different pricing strategies for different service types (UberX, UberPool, UberBlack)',
        solution: 'PricingStrategy interface with implementations per service type',
        whyUsed: 'New service types can be added without changing core pricing logic',
        alternatives: ['Complex switch statement', 'Inheritance hierarchy'],
        javaCode: `public interface PricingStrategy {
    Money calculateFare(TripDetails trip, SurgePricing surge);
}

public class UberXPricing implements PricingStrategy {
    public Money calculateFare(TripDetails trip, SurgePricing surge) {
        Money base = Money.of(2.00, trip.getCurrency());
        Money perMile = Money.of(1.25 * trip.getDistanceMiles(), trip.getCurrency());
        Money perMinute = Money.of(0.20 * trip.getDurationMinutes(), trip.getCurrency());
        return base.plus(perMile).plus(perMinute).times(surge.getMultiplier());
    }
}

public class UberPoolPricing implements PricingStrategy {
    public Money calculateFare(TripDetails trip, SurgePricing surge) {
        return new UberXPricing().calculateFare(trip, surge)
            .times(0.65); // Pool discount
    }
}`,
      },
    ],
    classDiagrams: [
      {
        title: 'Ride Matching Domain Model',
        description: 'Core classes for the ride dispatch and matching system',
        mermaidCode: `classDiagram
    class Trip {
        +String tripId
        +Rider rider
        +Driver driver
        +Location pickup
        +Location dropoff
        +TripStatus status
        +Money fare
        +requestTrip()
        +startTrip()
        +completeTrip()
    }

    class Driver {
        +String driverId
        +Location currentLocation
        +DriverStatus status
        +Vehicle vehicle
        +float rating
        +acceptTrip()
        +rejectTrip()
        +updateLocation()
    }

    class DispatchService {
        +findNearbyDrivers(location, radius) List~Driver~
        +matchBestDriver(trip) Driver
        +calculateSurge(area) float
        -scoreDriver(driver, trip) float
    }

    class Location {
        +double latitude
        +double longitude
        +String geohash
        +double distanceTo(Location)
    }

    Trip --> "1" Driver
    Trip --> "2" Location
    DispatchService ..> Driver : queries
    DispatchService ..> Trip : creates`,
      },
    ],
    erDiagram: {
      title: 'Uber Core Data Model',
      description: 'Database schema for Uber\'s trip management system',
      mermaidCode: `erDiagram
    USERS {
        uuid user_id PK
        string phone UK
        string name
        string email
        float rating
        string user_type
    }

    TRIPS {
        uuid trip_id PK
        uuid rider_id FK
        uuid driver_id FK
        float pickup_lat
        float pickup_lng
        float dropoff_lat
        float dropoff_lng
        decimal fare
        float surge_multiplier
        string status
        timestamp start_time
        timestamp end_time
    }

    VEHICLES {
        uuid vehicle_id PK
        uuid driver_id FK
        string make
        string model
        string license_plate
        string vehicle_type
    }

    PAYMENTS {
        uuid payment_id PK
        uuid trip_id FK
        decimal amount
        string currency
        string status
        string idempotency_key UK
        timestamp processed_at
    }

    USERS ||--o{ TRIPS : takes
    USERS ||--o{ VEHICLES : owns
    TRIPS ||--|| PAYMENTS : has
    VEHICLES ||--o{ TRIPS : used_in`,
    },
    apiDesign: [
      {
        method: 'POST',
        path: '/api/v1/trips/request',
        description: 'Request a new trip',
        requestBody: '{"pickupLat": 37.7749, "pickupLng": -122.4194, "dropoffLat": 37.3861, "dropoffLng": -122.0839, "serviceType": "UBER_X"}',
        responseBody: '{"tripId": "uuid", "estimatedPickupTime": 240, "estimatedFare": {"min": 18.50, "max": 22.00}, "driverInfo": {...}}',
        statusCodes: [{ code: 201, description: 'Trip requested' }, { code: 404, description: 'No drivers available' }],
        rateLimitPerMinute: 5,
      },
    ],
    sequenceDiagrams: [
      {
        title: 'Ride Matching Flow',
        description: 'How Uber matches a rider with the best available driver',
        mermaidCode: `sequenceDiagram
    participant R as Rider App
    participant AG as API Gateway
    participant DS as Dispatch Service
    participant LS as Location Service
    participant DA as Driver App
    participant PS as Payment Service

    R->>AG: POST /trips/request {pickup, dropoff, type}
    AG->>DS: Find best driver
    DS->>LS: Query drivers within 5km radius
    LS-->>DS: [driver1, driver2, driver3] with positions
    DS->>DS: Score drivers (distance, rating, acceptance rate)
    DS-->>AG: Matched driver (estimated 4 min away)
    AG-->>R: {driverInfo, ETA: 4min, fareEstimate}

    AG->>DA: Push notification: New trip request
    DA->>AG: Accept trip
    AG->>DS: Lock driver assignment
    AG-->>R: Driver accepted, live tracking URL

    loop Every 5 seconds
        DA->>LS: Update GPS location
        LS->>R: Push location update via WebSocket
    end

    DA->>AG: Trip completed {distance, duration}
    AG->>PS: Process payment
    PS-->>R: Receipt sent
    R->>AG: Rate driver (4 stars)`,
      },
    ],
    domainModel: '// Uber Domain: Location is the central value object\n// Trip is the aggregate root\n// Surge pricing is a domain service',
    dataFlow: [
      { step: 1, description: 'Rider opens app, location sent to server', component: 'Location Service' },
      { step: 2, description: 'Rider taps "Request Ride"', component: 'Trip Service' },
      { step: 3, description: 'Dispatch engine queries Redis GEO for nearby drivers', component: 'Dispatch Service' },
      { step: 4, description: 'Best driver scored and notified', component: 'Driver App' },
      { step: 5, description: 'Driver accepts, trip locked in MySQL', component: 'MySQL' },
      { step: 6, description: 'Real-time location updates via WebSocket', component: 'Location Service' },
      { step: 7, description: 'Trip completes, fare calculated', component: 'Pricing Service' },
      { step: 8, description: 'Payment processed with idempotency key', component: 'Payment Service' },
    ],
  },
  algorithms: [
    {
      name: 'H3 Geospatial Indexing',
      category: 'Geo Matching',
      description: 'Hierarchical hexagonal geospatial indexing system for efficient driver/demand querying',
      useCase: 'Grouping drivers into hexagonal cells for surge pricing and matching optimization',
      timeComplexity: 'O(1) for cell lookup, O(k) for k-ring neighbor search',
      spaceComplexity: 'O(n) where n is number of cells',
      pseudocode: `function findNearbyDrivers(riderLat, riderLng, radius):
    // Convert to H3 cell at resolution 9 (~174m hexagons)
    riderCell = h3.geoToH3(riderLat, riderLng, resolution=9)

    // Get all cells within radius
    searchRadius = metersToRings(radius)
    cells = h3.kRing(riderCell, searchRadius)

    // Query Redis for drivers in each cell
    drivers = []
    for cell in cells:
        drivers.extend(redis.smembers("drivers:" + cell))

    return rankByScore(drivers, riderCell)`,
    },
  ],
  interviewQuestions: [
    {
      level: 'Senior',
      category: 'HLD',
      question: 'Design Uber\'s real-time ride matching system. How do you efficiently find drivers near a rider?',
      keyPoints: ['Geohashing/H3 indexing', 'Redis GEO commands', 'Scoring algorithm', 'WebSocket for live updates'],
      expectedAnswer: 'Use Redis GEO for O(log n) radius queries, H3 for supply/demand bucketing, scoring based on distance+rating+ETA, WebSocket for live tracking',
    },
    {
      level: 'Staff',
      category: 'Tradeoff',
      question: 'How does Uber handle the SAGA pattern for distributed transactions across ride, payment, and driver services?',
      keyPoints: ['Choreography vs orchestration SAGA', 'Compensating transactions', 'Idempotency keys', 'Event sourcing'],
      expectedAnswer: 'Choreography SAGA where each service listens for events and emits own events; compensating transactions (refund) on failure; idempotency prevents double-charge',
    },
  ],
};
