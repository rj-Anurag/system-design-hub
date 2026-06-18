import type { Platform } from './types';

export const netflix: Platform = {
  id: 'netflix',
  name: 'Netflix',
  logo: '🎬',
  tagline: 'The world\'s leading streaming entertainment service',
  category: 'Streaming',
  scale: '238M+ subscribers, 2.5B+ hours watched/month',
  difficulty: 'Expert',
  mainTechnologies: ['Java', 'Spring Boot', 'Cassandra', 'Kafka', 'AWS', 'Redis', 'Elasticsearch', 'Zuul', 'Hystrix'],
  overview: 'Netflix streams 15% of global internet traffic, serves 238M+ subscribers across 190+ countries, with a microservices architecture running 1,000+ services on AWS.',
  color: '#E50914',
  gradientFrom: '#E50914',
  gradientTo: '#831010',
  hld: {
    businessRequirements: [
      { id: 'br1', description: 'Stream video content to 238M+ subscribers globally with minimal buffering' },
      { id: 'br2', description: 'Provide personalized content recommendations to maximize engagement' },
      { id: 'br3', description: 'Support multiple device types: mobile, TV, web, tablets' },
      { id: 'br4', description: 'Handle peak traffic (e.g., new show releases) without degradation' },
      { id: 'br5', description: 'Protect content with DRM and prevent unauthorized access' },
    ],
    functionalRequirements: [
      { id: 'fr1', description: 'User registration, authentication, and profile management (up to 5 profiles per account)' },
      { id: 'fr2', description: 'Browse and search catalog of 15,000+ titles' },
      { id: 'fr3', description: 'Stream video in adaptive bitrates (240p to 4K HDR)' },
      { id: 'fr4', description: 'Continue watching from last position across devices' },
      { id: 'fr5', description: 'Download content for offline viewing' },
      { id: 'fr6', description: 'Personalized home screen with ML recommendations' },
      { id: 'fr7', description: 'Subtitle and audio track selection' },
      { id: 'fr8', description: 'Parental controls and content ratings' },
    ],
    nonFunctionalRequirements: [
      { id: 'nfr1', description: 'Availability: 99.99% uptime (< 52 minutes downtime/year)' },
      { id: 'nfr2', description: 'Latency: Video starts within 2 seconds on good network' },
      { id: 'nfr3', description: 'Scalability: Handle 10x traffic spikes on new releases' },
      { id: 'nfr4', description: 'Consistency: Eventually consistent for recommendations, strong for billing' },
      { id: 'nfr5', description: 'Durability: 99.999999% content durability in storage' },
      { id: 'nfr6', description: 'Security: HTTPS, DRM (Widevine, FairPlay), token-based auth' },
    ],
    capacityEstimation: {
      dau: '150 million',
      mau: '238 million',
      requestsPerSecond: '800,000 RPS peak',
      storagePerDay: '15 PB new content/year',
      bandwidthPerDay: '150 Tbps peak bandwidth',
      peakRPS: '3.2 million RPS (new show drop)',
    },
    architectureComponents: [
      {
        id: 'api-gateway',
        name: 'Zuul API Gateway',
        type: 'gateway',
        description: 'Edge routing layer that handles all incoming API traffic',
        responsibilities: ['Request routing to microservices', 'Authentication validation', 'Rate limiting', 'A/B testing traffic splits', 'SSL termination'],
        whyItExists: 'Single entry point for 1000+ microservices; abstracts backend complexity from clients',
        alternatives: ['Kong Gateway', 'AWS API Gateway', 'Envoy Proxy'],
        tradeoffs: ['Single point of failure mitigated by multi-region deployment', 'Added latency (~5ms) worth the routing benefits'],
        technology: ['Netflix Zuul', 'Spring Cloud Gateway'],
      },
      {
        id: 'cdn',
        name: 'Open Connect CDN',
        type: 'cdn',
        description: 'Netflix\'s proprietary CDN with 6,000+ servers in 1,000+ locations globally',
        responsibilities: ['Cache and serve video chunks from edge locations', 'Adaptive bitrate selection', 'BGP peering with ISPs', 'Reduce origin bandwidth costs by 95%'],
        whyItExists: 'Placing content near users reduces latency from seconds to milliseconds; ISP partnerships reduce transit costs',
        alternatives: ['Akamai CDN', 'CloudFront', 'Fastly'],
        tradeoffs: ['Massive operational overhead vs. massive cost savings', 'Content freshness vs. cache hit rate'],
        technology: ['Custom nginx', 'FreeBSD', 'BGP routing'],
      },
      {
        id: 'playback-service',
        name: 'Playback Service',
        type: 'service',
        description: 'Core service determining what CDN server to stream from and at what quality',
        responsibilities: ['Select optimal CDN server', 'Determine supported codecs', 'Enforce DRM licenses', 'ABR algorithm selection', 'ISP steering'],
        whyItExists: 'Intelligent routing of video requests to the best CDN node based on network conditions',
        alternatives: ['Simple DNS-based load balancing'],
        tradeoffs: ['Complexity vs. 99.9% buffer-free playback improvement'],
        technology: ['Java', 'Spring Boot', 'gRPC'],
      },
      {
        id: 'recommendation-engine',
        name: 'Recommendation Engine',
        type: 'service',
        description: 'ML-powered personalization service processing billions of events',
        responsibilities: ['Collaborative filtering', 'Content-based filtering', 'Real-time personalization', 'A/B test result analysis', 'Artwork personalization'],
        whyItExists: '80% of content watched comes from recommendations; drives retention',
        alternatives: ['Rule-based recommendation', 'Popularity-based ranking'],
        tradeoffs: ['Computational cost of ML vs. 80% engagement increase'],
        technology: ['Python', 'TensorFlow', 'Apache Spark', 'Metaflow'],
      },
      {
        id: 'encoding',
        name: 'Video Encoding Pipeline (Archer)',
        type: 'service',
        description: 'Distributed video transcoding at massive scale',
        responsibilities: ['Encode at 120+ quality levels per title', 'VP9/H.264/H.265/AV1 codecs', 'Per-shot encoding optimization', 'Thumbnail generation', 'Chapter detection'],
        whyItExists: 'Different devices need different codecs; different scenes need different bitrates',
        alternatives: ['Single bitrate encoding', 'Cloud transcoding services'],
        tradeoffs: ['Storage cost of multiple encodings vs. quality/bandwidth savings'],
        technology: ['FFmpeg', 'AWS EC2', 'Apache Mesos', 'Python'],
      },
      {
        id: 'eventing',
        name: 'Apache Kafka',
        type: 'stream',
        description: 'Backbone for real-time event streaming across all services',
        responsibilities: ['User activity events', 'Video playback events', 'Billing events', 'A/B test tracking', 'Error reporting'],
        whyItExists: 'Decouples producers from consumers; enables real-time analytics and ML feature pipeline',
        alternatives: ['RabbitMQ', 'AWS Kinesis', 'Google Pub/Sub'],
        tradeoffs: ['Operational complexity vs. 700B+ events/day throughput'],
        technology: ['Apache Kafka', 'Kafka Streams', 'Apache Flink'],
      },
      {
        id: 'user-db',
        name: 'Apache Cassandra',
        type: 'database',
        description: 'Distributed NoSQL database for user data, viewing history, and metadata',
        responsibilities: ['User profile storage', 'Watch history (billions of records)', 'Resume watching positions', 'Billing info', 'Device registry'],
        whyItExists: 'Needs linear horizontal scalability; high write throughput; multi-datacenter replication',
        alternatives: ['MySQL (too slow at scale)', 'DynamoDB', 'MongoDB'],
        tradeoffs: ['Eventual consistency vs. linear scalability across 3+ DCs'],
        technology: ['Apache Cassandra 4.0', 'Netflix Aegisthus'],
      },
      {
        id: 'redis-cache',
        name: 'Redis Cache Layer',
        type: 'cache',
        description: 'Distributed caching for sessions, recommendations, and metadata',
        responsibilities: ['Session tokens', 'User preferences', 'Recommendation results', 'API response caching', 'Rate limiting counters'],
        whyItExists: 'Reduces Cassandra load by 80%; sub-millisecond response for hot data',
        alternatives: ['Memcached', 'Hazelcast', 'DynamoDB DAX'],
        tradeoffs: ['Memory cost vs. dramatic latency improvement'],
        technology: ['Redis 7', 'EVCache (Netflix\'s Redis wrapper)'],
      },
    ],
    scalingStrategies: [
      {
        type: 'horizontal',
        title: 'Horizontal Scaling via Auto-Scaling Groups',
        description: 'Every microservice runs in auto-scaling groups on AWS EC2',
        implementation: 'Spinnaker CI/CD deploys to hundreds of instances; chaos engineering validates scaling',
      },
      {
        type: 'sharding',
        title: 'Cassandra Consistent Hashing Sharding',
        description: 'User data partitioned by user_id using consistent hashing across 100+ nodes',
        implementation: 'Virtual nodes (vnodes) distribute data evenly; replication factor 3 for durability',
      },
      {
        type: 'geo-distribution',
        title: 'Multi-Region AWS Deployment',
        description: 'Active-active across AWS us-east-1, eu-west-1, ap-southeast-1',
        implementation: 'Global Traffic Manager routes users to nearest region; Cassandra cross-DC replication',
      },
      {
        type: 'partitioning',
        title: 'Video Chunk Partitioning',
        description: 'Videos split into 4-second chunks, each independently cacheable',
        implementation: 'MPEG-DASH/HLS chunking; each chunk cached on edge servers independently',
      },
    ],
    databaseDesign: [
      {
        type: 'NoSQL',
        name: 'Apache Cassandra',
        useCase: 'User data, viewing history, watch positions',
        indexing: ['Partition key: user_id', 'Clustering key: timestamp', 'Secondary index on content_id'],
        queryOptimization: ['Denormalize for read patterns', 'Avoid ALLOW FILTERING', 'Batch writes for efficiency'],
      },
      {
        type: 'NoSQL',
        name: 'Apache CouchBase',
        useCase: 'Studio metadata, content catalog',
        indexing: ['Full-text search index', 'N1QL query indexes'],
        queryOptimization: ['Memory-first architecture', 'Sub-millisecond reads from memory'],
      },
      {
        type: 'SQL',
        name: 'MySQL (Aurora)',
        useCase: 'Billing, subscriptions, financial data',
        indexing: ['B-tree on subscription_id', 'Composite index on user_id + billing_date'],
        queryOptimization: ['Read replicas for reports', 'Connection pooling via ProxySQL'],
      },
    ],
    cachingStrategy: [
      {
        layer: 'CDN',
        description: 'Video chunks cached on Open Connect appliances near users',
        ttl: '24 hours for popular content, 1 hour for new releases',
        evictionPolicy: 'LRU with frequency bias toward popular content',
        invalidationStrategy: 'Push-based invalidation on content updates',
      },
      {
        layer: 'Redis',
        description: 'EVCache for user sessions, recommendations, API responses',
        ttl: 'Sessions: 30 days, Recommendations: 1 hour, API responses: 5 minutes',
        evictionPolicy: 'allkeys-lru',
        invalidationStrategy: 'Event-driven invalidation via Kafka',
      },
    ],
    communicationPatterns: [
      {
        type: 'Synchronous',
        description: 'gRPC for internal service communication',
        useCases: ['Playback requests', 'User authentication', 'License validation'],
      },
      {
        type: 'Asynchronous',
        description: 'Kafka for event streaming between services',
        useCases: ['User activity tracking', 'Recommendation updates', 'Analytics pipeline'],
      },
      {
        type: 'Event-Driven',
        description: 'Event sourcing for user behavior and watch history',
        useCases: ['Resume watching', 'Recommendation updates', 'Billing events'],
      },
    ],
    reliability: [
      { pattern: 'Circuit Breaker', description: 'Hystrix prevents cascade failures', implementation: 'Fallback to cached/degraded responses when service is unhealthy' },
      { pattern: 'Retry with Exponential Backoff', description: 'Resilience4j for smart retries', implementation: 'Max 3 retries with jitter to prevent thundering herd' },
      { pattern: 'Rate Limiting', description: 'Zuul-level rate limiting per user/IP', implementation: 'Token bucket algorithm; 1000 req/min per user' },
      { pattern: 'Chaos Engineering', description: 'Chaos Monkey randomly kills production instances', implementation: 'Validates system resilience; runs daily in production' },
    ],
    security: [
      { aspect: 'Authentication', implementation: 'OAuth 2.0 + JWT; tokens rotate every 24h' },
      { aspect: 'Authorization', implementation: 'RBAC for admin/user/child profiles; content DRM' },
      { aspect: 'DRM', implementation: 'Widevine (Android/Chrome), FairPlay (Apple), PlayReady (Windows)' },
      { aspect: 'Encryption', implementation: 'TLS 1.3 in transit; AES-256 at rest for content keys' },
    ],
    architectureDiagram: `graph TB
    User[👤 User Device] --> CDN[🌐 Open Connect CDN]
    User --> APIGW[🔀 Zuul API Gateway]
    CDN --> OC[Open Connect Appliance]

    APIGW --> Auth[🔐 Auth Service]
    APIGW --> Playback[▶️ Playback Service]
    APIGW --> Browse[📱 Browse Service]
    APIGW --> Search[🔍 Search Service]

    Playback --> DRM[🔑 DRM Service]
    Playback --> CDN

    Browse --> Rec[🤖 Recommendation Engine]
    Browse --> CatalogDB[(📚 Content Catalog)]

    Rec --> Kafka[📨 Kafka Stream]
    Auth --> Cassandra[(🗄️ Cassandra)]
    Auth --> Redis[(⚡ Redis Cache)]

    Kafka --> Analytics[📊 Analytics Service]
    Kafka --> RecTrainer[🧠 ML Training]

    subgraph AWS Cloud
        APIGW
        Auth
        Playback
        Browse
        Search
        Rec
        DRM
        Kafka
        Analytics
        RecTrainer
        Cassandra
        Redis
        CatalogDB
    end`,
  },
  lld: {
    designPatterns: [
      {
        name: 'Singleton',
        category: 'Creational',
        problem: 'Managing a single shared connection pool to Cassandra across the application',
        solution: 'Thread-safe singleton ensures only one database connection pool instance exists',
        whyUsed: 'Creating multiple connection pools would exhaust database connections and waste resources',
        alternatives: ['Dependency Injection', 'Service Locator', 'Spring @Bean singleton scope'],
        javaCode: `public class DatabaseConnectionPool {
    private static volatile DatabaseConnectionPool instance;
    private final CqlSession session;

    private DatabaseConnectionPool() {
        this.session = CqlSession.builder()
            .withKeyspace("netflix")
            .build();
    }

    public static DatabaseConnectionPool getInstance() {
        if (instance == null) {
            synchronized (DatabaseConnectionPool.class) {
                if (instance == null) {
                    instance = new DatabaseConnectionPool();
                }
            }
        }
        return instance;
    }

    public CqlSession getSession() {
        return session;
    }
}`,
      },
      {
        name: 'Observer',
        category: 'Behavioral',
        problem: 'Notifying multiple services (recommendations, analytics, billing) when user watches a video',
        solution: 'Event-driven observer pattern where watch events trigger multiple downstream handlers',
        whyUsed: 'Decouples producers from consumers; new consumers can be added without changing the event source',
        alternatives: ['Direct method calls (tight coupling)', 'Synchronous callbacks'],
        javaCode: `public interface WatchEventObserver {
    void onWatchEvent(WatchEvent event);
}

public class WatchEventPublisher {
    private final List<WatchEventObserver> observers = new CopyOnWriteArrayList<>();

    public void subscribe(WatchEventObserver observer) {
        observers.add(observer);
    }

    public void publishWatchEvent(String userId, String contentId, long position) {
        WatchEvent event = new WatchEvent(userId, contentId, position, Instant.now());
        observers.forEach(observer ->
            CompletableFuture.runAsync(() -> observer.onWatchEvent(event))
        );
    }
}

// Usage
publisher.subscribe(new RecommendationUpdater());
publisher.subscribe(new AnalyticsTracker());
publisher.subscribe(new WatchHistoryPersister());`,
      },
      {
        name: 'Strategy',
        category: 'Behavioral',
        problem: 'Selecting the right video encoding algorithm based on content type (animation vs. live action)',
        solution: 'Strategy pattern allows swapping encoding algorithms at runtime',
        whyUsed: 'Animation benefits from different codec settings than live action; content-aware encoding saves 30% bandwidth',
        alternatives: ['Switch statement (violates Open/Closed)', 'Factory pattern'],
        javaCode: `public interface EncodingStrategy {
    EncodingResult encode(VideoFile video, EncodingConfig config);
}

public class AnimationEncodingStrategy implements EncodingStrategy {
    public EncodingResult encode(VideoFile video, EncodingConfig config) {
        // High compression, flat color optimization for animation
        return encode(video, config.withProfile("animation").withCrf(18));
    }
}

public class LiveActionEncodingStrategy implements EncodingStrategy {
    public EncodingResult encode(VideoFile video, EncodingConfig config) {
        // Balanced compression for live action
        return encode(video, config.withProfile("main").withCrf(23));
    }
}

public class VideoEncoder {
    private EncodingStrategy strategy;

    public VideoEncoder(ContentType type) {
        this.strategy = switch(type) {
            case ANIMATION -> new AnimationEncodingStrategy();
            case LIVE_ACTION -> new LiveActionEncodingStrategy();
            default -> new DefaultEncodingStrategy();
        };
    }

    public EncodingResult encode(VideoFile video) {
        return strategy.encode(video, EncodingConfig.defaults());
    }
}`,
      },
      {
        name: 'Circuit Breaker',
        category: 'Architectural',
        problem: 'Preventing cascade failures when the recommendation service is overloaded',
        solution: 'Circuit breaker pattern stops calling a failing service and returns cached/default responses',
        whyUsed: 'Without circuit breakers, a single service failure can cascade and bring down the entire system',
        alternatives: ['Timeout only (still causes cascades)', 'Retry without backoff (thundering herd)'],
        javaCode: `@Component
public class RecommendationService {

    @HystrixCommand(
        fallbackMethod = "getPopularContentFallback",
        commandProperties = {
            @HystrixProperty(name = "circuitBreaker.requestVolumeThreshold", value = "10"),
            @HystrixProperty(name = "circuitBreaker.errorThresholdPercentage", value = "50"),
            @HystrixProperty(name = "circuitBreaker.sleepWindowInMilliseconds", value = "5000")
        }
    )
    public List<Content> getPersonalizedRecommendations(String userId) {
        return recommendationEngine.getForUser(userId);
    }

    public List<Content> getPopularContentFallback(String userId) {
        // Fallback: return cached popular content
        return redisCache.getPopularContent();
    }
}`,
      },
    ],
    classDiagrams: [
      {
        title: 'Video Streaming Core Classes',
        description: 'Core domain model for video streaming and content management',
        mermaidCode: `classDiagram
    class User {
        +String userId
        +String email
        +SubscriptionPlan plan
        +List~Profile~ profiles
        +login()
        +updateProfile()
        +getWatchHistory()
    }

    class Profile {
        +String profileId
        +String name
        +boolean isKids
        +List~Content~ watchHistory
        +Map~String,Float~ preferences
        +addToWatchHistory()
    }

    class Content {
        +String contentId
        +String title
        +ContentType type
        +int durationSeconds
        +List~VideoTrack~ tracks
        +List~SubtitleTrack~ subtitles
        +ContentRating rating
        +getStreamUrl()
    }

    class VideoTrack {
        +String trackId
        +int bitratekbps
        +int width
        +int height
        +Codec codec
        +List~Chunk~ chunks
    }

    class PlaybackSession {
        +String sessionId
        +User user
        +Content content
        +long currentPosition
        +VideoTrack selectedTrack
        +DRMLicense license
        +start()
        +pause()
        +seek()
        +end()
    }

    class RecommendationEngine {
        +getPersonalized(userId) List~Content~
        +getSimilar(contentId) List~Content~
        +getTrending() List~Content~
        -collaborativeFilter()
        -contentBasedFilter()
    }

    User "1" --> "1..*" Profile
    Profile --> "*" Content : watches
    Content "1" --> "1..*" VideoTrack
    PlaybackSession --> "1" User
    PlaybackSession --> "1" Content
    PlaybackSession --> "1" VideoTrack
    RecommendationEngine ..> Content : recommends`,
      },
    ],
    erDiagram: {
      title: 'Netflix Database Schema',
      description: 'Core entities and relationships in Netflix\'s data model',
      mermaidCode: `erDiagram
    USERS {
        uuid user_id PK
        string email UK
        string password_hash
        timestamp created_at
        string country_code
        string subscription_plan
        timestamp plan_expires_at
    }

    PROFILES {
        uuid profile_id PK
        uuid user_id FK
        string name
        boolean is_kids
        string avatar_url
        string language
        string maturity_level
    }

    CONTENT {
        uuid content_id PK
        string title
        string type
        int duration_seconds
        string description
        string[] genres
        string rating
        timestamp released_at
        string[] languages
    }

    VIDEO_TRACKS {
        uuid track_id PK
        uuid content_id FK
        int bitrate_kbps
        int width
        int height
        string codec
        string cdn_path
    }

    WATCH_HISTORY {
        uuid history_id PK
        uuid profile_id FK
        uuid content_id FK
        bigint position_seconds
        timestamp watched_at
        boolean completed
        float rating
    }

    SUBSCRIPTIONS {
        uuid subscription_id PK
        uuid user_id FK
        string plan_name
        decimal monthly_price
        timestamp start_date
        timestamp end_date
        string status
        string payment_method_id
    }

    USERS ||--o{ PROFILES : has
    PROFILES ||--o{ WATCH_HISTORY : generates
    CONTENT ||--o{ WATCH_HISTORY : appears_in
    CONTENT ||--o{ VIDEO_TRACKS : has
    USERS ||--o{ SUBSCRIPTIONS : purchases`,
    },
    apiDesign: [
      {
        method: 'POST',
        path: '/api/v1/auth/login',
        description: 'Authenticate user and return JWT tokens',
        requestBody: '{"email": "user@example.com", "password": "...", "deviceId": "abc123"}',
        responseBody: '{"accessToken": "eyJ...", "refreshToken": "eyJ...", "expiresIn": 3600, "userId": "uuid"}',
        statusCodes: [{ code: 200, description: 'Login successful' }, { code: 401, description: 'Invalid credentials' }, { code: 429, description: 'Too many attempts' }],
        rateLimitPerMinute: 10,
      },
      {
        method: 'GET',
        path: '/api/v1/content/recommendations',
        description: 'Get personalized content recommendations for authenticated user',
        responseBody: '{"items": [{"contentId": "uuid", "title": "...", "matchScore": 0.95, "reason": "Because you watched Stranger Things"}], "nextPage": "token"}',
        statusCodes: [{ code: 200, description: 'Recommendations returned' }, { code: 401, description: 'Unauthorized' }],
        rateLimitPerMinute: 60,
      },
      {
        method: 'POST',
        path: '/api/v1/playback/start',
        description: 'Initialize playback session and get streaming manifest',
        requestBody: '{"contentId": "uuid", "profileId": "uuid", "deviceCapabilities": {"maxResolution": "4K", "supportedCodecs": ["h265", "vp9"]}}',
        responseBody: '{"sessionId": "uuid", "manifestUrl": "https://cdn.netflix.com/...", "drmLicense": {...}, "startPosition": 1234}',
        statusCodes: [{ code: 200, description: 'Playback session created' }, { code: 403, description: 'Content not available in region' }, { code: 402, description: 'Subscription required' }],
        rateLimitPerMinute: 30,
      },
      {
        method: 'PUT',
        path: '/api/v1/playback/{sessionId}/position',
        description: 'Update playback position for resume watching',
        requestBody: '{"position": 1234, "totalDuration": 5400, "completed": false}',
        responseBody: '{"saved": true, "nextEpisode": {"contentId": "uuid", "title": "Episode 2"}}',
        statusCodes: [{ code: 200, description: 'Position saved' }, { code: 404, description: 'Session not found' }],
        rateLimitPerMinute: 120,
      },
    ],
    sequenceDiagrams: [
      {
        title: 'Video Playback Flow',
        description: 'Complete flow from user clicking play to video streaming',
        mermaidCode: `sequenceDiagram
    participant U as User
    participant AG as API Gateway
    participant Auth as Auth Service
    participant PS as Playback Service
    participant DRM as DRM Service
    participant OC as Open Connect CDN

    U->>AG: POST /playback/start {contentId, deviceInfo}
    AG->>Auth: Validate JWT Token
    Auth-->>AG: Token Valid, userId
    AG->>PS: Initialize Playback Session
    PS->>DRM: Request DRM License for content
    DRM-->>PS: License + Key URL
    PS->>OC: Get best CDN node for user location
    OC-->>PS: Edge Server URL + Manifest URL
    PS-->>AG: {sessionId, manifestUrl, drmLicense}
    AG-->>U: 200 OK {sessionId, manifestUrl, drmLicense}

    U->>OC: GET manifest.mpd (MPEG-DASH)
    OC-->>U: Adaptive Bitrate Manifest (all quality levels)

    loop Every 4 seconds
        U->>OC: GET video_chunk_480p.ts
        OC-->>U: Video Chunk (from cache or origin)
        U->>U: Decode + Buffer Chunk
        Note over U: ABR algorithm adjusts quality
    end

    U->>AG: PUT /playback/{sessionId}/position
    AG-->>U: Position saved`,
      },
      {
        title: 'User Registration Flow',
        description: 'New user registration with email verification',
        mermaidCode: `sequenceDiagram
    participant U as User
    participant AG as API Gateway
    participant Auth as Auth Service
    participant Email as Email Service
    participant DB as Cassandra

    U->>AG: POST /auth/register {email, password, plan}
    AG->>Auth: Create User
    Auth->>DB: Check email uniqueness
    DB-->>Auth: Email available
    Auth->>DB: INSERT user record
    Auth->>Email: Send verification email
    Email-->>U: Verification link (async)
    Auth-->>AG: {userId, requiresVerification: true}
    AG-->>U: 201 Created {message: "Check your email"}

    U->>AG: GET /auth/verify?token=abc123
    AG->>Auth: Verify email token
    Auth->>DB: UPDATE user SET verified=true
    Auth-->>AG: {accessToken, refreshToken}
    AG-->>U: 200 OK {accessToken, refreshToken}`,
      },
    ],
    domainModel: `// Domain Model: Netflix Core Entities

// Aggregate Root: User
// - Manages profiles, subscription, billing
// - Invariant: max 5 profiles per account

// Entity: Content
// - Immutable after publication
// - ValueObject: ContentRating, Genre, Language

// Entity: PlaybackSession
// - Short-lived, tracks active streaming
// - Contains DRM license and position

// Domain Events:
// - UserRegistered
// - SubscriptionPurchased
// - VideoWatched
// - RecommendationGenerated
// - ContentPublished`,
    dataFlow: [
      { step: 1, description: 'User requests to play content on Netflix app', component: 'Client App' },
      { step: 2, description: 'JWT token validated at API Gateway (Zuul)', component: 'Zuul API Gateway' },
      { step: 3, description: 'Playback Service determines best streaming server', component: 'Playback Service' },
      { step: 4, description: 'DRM license fetched and validated', component: 'DRM Service' },
      { step: 5, description: 'MPEG-DASH manifest URL returned to client', component: 'Open Connect CDN' },
      { step: 6, description: 'Client fetches video chunks from nearest edge server', component: 'Edge Server' },
      { step: 7, description: 'ABR algorithm adapts quality based on bandwidth', component: 'Client ABR' },
      { step: 8, description: 'Watch events streamed to Kafka', component: 'Kafka' },
      { step: 9, description: 'Analytics and recommendation models updated async', component: 'ML Pipeline' },
    ],
  },
  algorithms: [
    {
      name: 'Collaborative Filtering',
      category: 'Recommendation',
      description: 'Recommends content based on similarity between users who watched similar content',
      useCase: 'Netflix "Because you watched..." feature; 80% of watch time comes from recommendations',
      timeComplexity: 'O(n*k) with matrix factorization where k is embedding dimensions',
      spaceComplexity: 'O(users * items) for similarity matrix',
      pseudocode: `// Matrix Factorization (SVD-based)
function getRecommendations(userId, n):
    userVector = embeddingMatrix[userId]  // latent factors
    similarities = []

    for each content in catalog:
        contentVector = contentEmbeddings[content.id]
        score = dotProduct(userVector, contentVector)
        similarities.append((content, score))

    return topN(similarities, n)

// Neural Collaborative Filtering
function ncfScore(userId, itemId):
    userEmbed = userEmbeddingLayer(userId)
    itemEmbed = itemEmbeddingLayer(itemId)
    concat = concatenate([userEmbed, itemEmbed])
    return sigmoid(mlpLayers(concat))`,
    },
    {
      name: 'Adaptive Bitrate Streaming (ABR)',
      category: 'Streaming',
      description: 'Dynamically selects video quality based on available bandwidth and buffer health',
      useCase: 'Ensures smooth playback by switching quality levels based on network conditions',
      timeComplexity: 'O(1) per chunk decision',
      spaceComplexity: 'O(1) for buffer monitoring',
      pseudocode: `function selectBitrate(bufferHealth, bandwidth, availableLevels):
    if bufferHealth < MIN_BUFFER:
        return lowestBitrate()

    maxAffordableBitrate = bandwidth * 0.8  // 20% safety margin

    bestLevel = availableLevels
        .filter(level => level.bitrate <= maxAffordableBitrate)
        .sort(desc)
        .first()

    return bestLevel ?? lowestBitrate()`,
    },
  ],
  interviewQuestions: [
    {
      level: 'Senior',
      category: 'HLD',
      question: 'Design Netflix\'s video streaming architecture. How would you handle 200M+ concurrent users?',
      keyPoints: ['CDN for video delivery', 'Adaptive bitrate streaming', 'Microservices for different concerns', 'Kafka for event streaming'],
      expectedAnswer: 'Focus on CDN architecture (Open Connect), ABR streaming, Cassandra for scale, circuit breakers, and global distribution. Discuss CAP theorem tradeoffs.',
    },
    {
      level: 'Staff',
      category: 'Tradeoff',
      question: 'Netflix needs to support both live streaming and on-demand. How do the architectures differ?',
      keyPoints: ['Live: no CDN pre-warming', 'Live: real-time encoding pipeline', 'On-demand: pre-encoded multi-bitrate', 'Live: lower latency requirements'],
      expectedAnswer: 'Discuss latency constraints (live: <30s), CDN cache invalidation differences, encoding pipeline timing, and ABR segment duration differences.',
    },
    {
      level: 'Staff',
      category: 'LLD',
      question: 'Design the class structure for Netflix\'s recommendation engine',
      keyPoints: ['Strategy pattern for different algorithms', 'Observer for real-time updates', 'Factory for model selection', 'Interface segregation'],
      expectedAnswer: 'RecommendationStrategy interface, CollaborativeFilteringStrategy, ContentBasedStrategy, HybridStrategy; event-driven updates via Kafka',
    },
  ],
};
