import type { Platform } from './types';

export const instagram: Platform = {
  id: 'instagram',
  name: 'Instagram',
  logo: '📸',
  tagline: '2B+ users sharing 100M+ photos & videos daily',
  category: 'Social Media',
  scale: '2B users, 100M posts/day, 500M Stories/day',
  difficulty: 'Expert',
  mainTechnologies: ['Python', 'Django', 'PostgreSQL', 'Cassandra', 'Redis', 'Kafka', 'Celery', 'RabbitMQ', 'AWS S3', 'CDN'],
  overview: 'Instagram serves 2B+ users with photo/video sharing, Stories, Reels, and a ML-powered feed. Originally 13 engineers at $1B acquisition, now one of the most complex social platforms.',
  color: '#E1306C',
  gradientFrom: '#833ab4',
  gradientTo: '#E1306C',
  hld: {
    businessRequirements: [
      { id: 'br1', description: 'Enable users to share photos, videos, Stories, and Reels globally' },
      { id: 'br2', description: 'Deliver personalized feed ranked by ML models' },
      { id: 'br3', description: 'Support real-time notifications and direct messaging' },
      { id: 'br4', description: 'Enable content discovery through hashtags and Explore' },
    ],
    functionalRequirements: [
      { id: 'fr1', description: 'Upload and view photos/videos with filters' },
      { id: 'fr2', description: 'Follow/unfollow users; view follower/following lists' },
      { id: 'fr3', description: 'Like, comment, share, save posts' },
      { id: 'fr4', description: 'Personalized home feed (ranked, not chronological)' },
      { id: 'fr5', description: 'Stories: 24-hour ephemeral content with view tracking' },
      { id: 'fr6', description: 'Explore page: content discovery for non-followed accounts' },
      { id: 'fr7', description: 'Direct messaging between users' },
    ],
    nonFunctionalRequirements: [
      { id: 'nfr1', description: 'Feed load: < 200ms for ranked feed' },
      { id: 'nfr2', description: 'Photo upload: < 3 seconds for processing and CDN delivery' },
      { id: 'nfr3', description: 'Availability: 99.99%' },
      { id: 'nfr4', description: 'Scale: 100M new posts/day = 1,157 writes/second' },
    ],
    capacityEstimation: {
      dau: '500 million',
      mau: '2 billion',
      requestsPerSecond: '500,000 RPS peak',
      storagePerDay: '50 TB media/day',
      bandwidthPerDay: '100 Gbps',
      peakRPS: '2,000,000 RPS',
    },
    architectureComponents: [
      {
        id: 'feed-service',
        name: 'Feed Generation Service',
        type: 'service',
        description: 'Generates personalized ranked feeds for each user',
        responsibilities: ['Fanout writes to follower feeds on post', 'Pull-on-read for celebrity accounts (>1M followers)', 'ML ranking via Instagram\'s IGSF ranking model', 'Cursor-based pagination'],
        whyItExists: 'Simple chronological feed doesn\'t maximize engagement — ML ranking increased time-on-app 70%',
        alternatives: ['Pure push model (too expensive for celebrities)', 'Pure pull model (too slow)'],
        tradeoffs: ['Hybrid push/pull: push for normal users, pull for celebrities with >1M followers'],
        technology: ['Python', 'Celery', 'Redis sorted sets', 'Kafka'],
      },
      {
        id: 'media-processing',
        name: 'Media Processing Pipeline',
        type: 'service',
        description: 'Transcodes, resizes, and optimizes uploaded photos and videos',
        responsibilities: ['Accept raw uploads to S3', 'Resize to multiple dimensions (thumbnail, preview, full)', 'Transcode videos to multiple formats/bitrates', 'Apply CDN distribution', 'Generate ML embeddings for content understanding'],
        whyItExists: 'Raw user uploads vary wildly in size/format — need standardization for consistent delivery',
        alternatives: ['On-demand processing (too slow for UX)'],
        tradeoffs: ['Storage cost of multiple sizes vs. CDN efficiency gains'],
        technology: ['AWS S3', 'Lambda', 'FFmpeg', 'CloudFront', 'PyTorch for embeddings'],
      },
      {
        id: 'social-graph',
        name: 'Social Graph Service',
        type: 'service',
        description: 'Manages follower/following relationships for 2B users',
        responsibilities: ['Store follow relationships', 'Compute mutual friends', 'Suggest who to follow', 'Detect follow spam'],
        whyItExists: 'Follow graph is queried for every feed load — must be extremely fast',
        alternatives: ['SQL joins (O(n²) at scale)'],
        tradeoffs: ['Graph DB for relationship queries vs. simpler SQL with denormalization'],
        technology: ['Apache Cassandra', 'Redis (hot follows cached)', 'Graph traversal algorithms'],
      },
    ],
    scalingStrategies: [
      { type: 'sharding', title: 'User ID-based Sharding in PostgreSQL', description: 'All user data sharded by user_id across thousands of PostgreSQL shards', implementation: 'Django sharding library routes queries; consistent hashing for shard assignment' },
      { type: 'horizontal', title: 'Stateless Django Workers', description: 'Stateless web tier scales horizontally; all state in PostgreSQL/Cassandra/Redis', implementation: 'Thousands of Django workers behind load balancer' },
    ],
    databaseDesign: [
      { type: 'SQL', name: 'PostgreSQL (Sharded)', useCase: 'User accounts, posts metadata, comments', indexing: ['Sharded by user_id', 'B-tree on post_id, user_id, created_at'], queryOptimization: ['Denormalize like counts', 'Partial indexes on active content'] },
      { type: 'NoSQL', name: 'Cassandra', useCase: 'Feed storage (user_id → sorted post list), activity events', indexing: ['Partition: user_id', 'Cluster: timestamp DESC'], queryOptimization: ['Denormalized feed per user', 'TTL for story events'] },
    ],
    cachingStrategy: [
      { layer: 'Redis', description: 'Feed cache, session tokens, follow graph hot paths', ttl: 'Feed: 5 min, Sessions: 24h, Follow cache: 1h', evictionPolicy: 'allkeys-lru', invalidationStrategy: 'Event-driven via Kafka on new posts' },
      { layer: 'CDN', description: 'All media (photos/videos) served via CDN', ttl: 'Permanent (content-addressable URLs)', evictionPolicy: 'None (immutable content)', invalidationStrategy: 'Not needed (content-addressed)' },
    ],
    communicationPatterns: [
      { type: 'Asynchronous', description: 'Kafka for feed fanout and notifications', useCases: ['New post → fanout to follower feeds', 'Like/comment → push notification'] },
      { type: 'Synchronous', description: 'REST for user-facing APIs', useCases: ['Feed fetch', 'Post upload', 'Profile views'] },
      { type: 'Event-Driven', description: 'Activity events for analytics and ML', useCases: ['Interaction tracking for ranking model training'] },
    ],
    reliability: [
      { pattern: 'Circuit Breaker', description: 'Feed service falls back to simple reverse-chron feed if ML ranking is slow', implementation: 'Hystrix with 200ms timeout; fallback to cached chronological feed' },
      { pattern: 'Rate Limiting', description: 'API rate limiting to prevent spam and abuse', implementation: 'Redis token bucket: 200 req/hr per user; stricter on write endpoints' },
    ],
    security: [
      { aspect: 'Authentication', implementation: 'OAuth 2.0 with device-specific tokens; 2FA' },
      { aspect: 'Privacy', implementation: 'Private accounts; Stories viewer lists; block/restrict mechanisms' },
      { aspect: 'Content Safety', implementation: 'ML-based NSFW detection on all uploads; hash-matching for CSAM' },
    ],
    architectureDiagram: `graph TB
    App[📱 Instagram App] --> CDN[🌐 CDN]
    App --> LB[⚖️ Load Balancer]

    LB --> API[🐍 Django API Servers]
    API --> Feed[📰 Feed Service]
    API --> Media[🖼️ Media Service]
    API --> Social[👥 Social Graph]
    API --> Notify[🔔 Notification Service]

    Feed --> Redis[(⚡ Redis Feed Cache)]
    Feed --> Cassandra[(🗄️ Cassandra Feeds)]
    Feed --> RankML[🤖 ML Ranking]

    Media --> S3[(☁️ S3 Storage)]
    S3 --> CDN
    Social --> PG[(🗄️ PostgreSQL)]

    API --> Kafka[📨 Kafka]
    Kafka --> FeedFanout[📤 Feed Fanout Workers]
    Kafka --> PushNotif[📲 Push Notifications]`,
  },
  lld: {
    designPatterns: [
      {
        name: 'Decorator',
        category: 'Structural',
        problem: 'Adding Instagram filters to photos without modifying the base image class',
        solution: 'Decorator wraps the image with filter transformations at runtime',
        whyUsed: 'New filters can be added without changing existing code; filters can be stacked (Clarendon + Fade)',
        alternatives: ['Subclass per filter (explosion of classes)', 'Strategy pattern'],
        javaCode: `public interface Image {
    BufferedImage apply();
}

public class RawImage implements Image {
    private final BufferedImage data;
    public RawImage(BufferedImage data) { this.data = data; }
    public BufferedImage apply() { return data; }
}

public abstract class FilterDecorator implements Image {
    protected final Image wrapped;
    public FilterDecorator(Image image) { this.wrapped = image; }
}

public class ClarendonFilter extends FilterDecorator {
    public ClarendonFilter(Image image) { super(image); }
    public BufferedImage apply() {
        BufferedImage base = wrapped.apply();
        return applyClarendon(base); // increase contrast + saturation
    }
}

// Usage: stack filters
Image result = new FadeFilter(new ClarendonFilter(new RawImage(upload)));
BufferedImage final = result.apply();`,
      },
    ],
    classDiagrams: [
      {
        title: 'Instagram Feed Domain',
        description: 'Core classes for post creation and feed generation',
        mermaidCode: `classDiagram
    class Post {
        +String postId
        +String userId
        +String mediaUrl
        +String caption
        +List~String~ hashtags
        +int likeCount
        +int commentCount
        +Instant createdAt
        +like()
        +comment()
    }

    class FeedService {
        +getFeed(userId, cursor) List~Post~
        +fanoutToFollowers(post)
        -rankPosts(posts, userId) List~Post~
        -hybridFanout(post)
    }

    class Story {
        +String storyId
        +String userId
        +String mediaUrl
        +Instant expiresAt
        +List~String~ viewerIds
        +boolean isExpired()
        +recordView(viewerId)
    }

    class SocialGraph {
        +follow(followerId, followeeId)
        +unfollow(followerId, followeeId)
        +getFollowers(userId) List~String~
        +getFollowing(userId) List~String~
        +isFollowing(a, b) boolean
    }

    FeedService ..> Post : serves
    FeedService --> SocialGraph : queries
    Post --> "*" Story : user posts`,
      },
    ],
    erDiagram: {
      title: 'Instagram Core Schema',
      description: 'Database schema for the social media platform',
      mermaidCode: `erDiagram
    USERS {
        uuid user_id PK
        string username UK
        string email UK
        string bio
        string profile_picture_url
        boolean is_private
        boolean is_verified
        int follower_count
        int following_count
    }

    POSTS {
        uuid post_id PK
        uuid user_id FK
        string media_url
        string caption
        string[] hashtags
        float[] location
        int like_count
        int comment_count
        timestamp created_at
    }

    FOLLOWS {
        uuid follower_id FK
        uuid followee_id FK
        timestamp followed_at
        string status
    }

    LIKES {
        uuid post_id FK
        uuid user_id FK
        timestamp liked_at
    }

    STORIES {
        uuid story_id PK
        uuid user_id FK
        string media_url
        timestamp created_at
        timestamp expires_at
        int view_count
    }

    USERS ||--o{ POSTS : creates
    USERS ||--o{ FOLLOWS : has
    POSTS ||--o{ LIKES : receives
    USERS ||--o{ STORIES : publishes`,
    },
    apiDesign: [
      {
        method: 'GET',
        path: '/api/v1/feed',
        description: 'Get ranked home feed for authenticated user',
        responseBody: '{"posts": [...], "cursor": "token", "hasMore": true}',
        statusCodes: [{ code: 200, description: 'Feed returned' }],
        rateLimitPerMinute: 60,
      },
      {
        method: 'POST',
        path: '/api/v1/posts',
        description: 'Create a new post with media',
        requestBody: 'multipart/form-data: {media: File, caption: string, hashtags: string[]}',
        responseBody: '{"postId": "uuid", "mediaUrl": "https://cdn.instagram.com/...", "status": "PUBLISHED"}',
        statusCodes: [{ code: 201, description: 'Post created' }, { code: 413, description: 'Media too large' }],
        rateLimitPerMinute: 10,
      },
    ],
    sequenceDiagrams: [
      {
        title: 'Post Creation & Feed Fanout',
        description: 'How a new Instagram post propagates to follower feeds',
        mermaidCode: `sequenceDiagram
    participant U as User
    participant API as Django API
    participant S3 as S3 Storage
    participant CDN as CloudFront CDN
    participant Kafka as Kafka
    participant Worker as Fanout Workers
    participant Redis as Redis

    U->>API: POST /posts {photo, caption}
    API->>S3: Upload original photo
    API->>API: Resize to 3 sizes async
    API->>CDN: Invalidate + warm CDN
    API->>DB: INSERT post record
    API->>Kafka: Publish PostCreated event
    API-->>U: 201 {postId, mediaUrl}

    Kafka->>Worker: PostCreated event (async)
    Worker->>DB: Get user's followers (up to 1M)
    loop For each follower (push model for < 1M followers)
        Worker->>Redis: ZADD feed:{followerId} score={timestamp} postId
    end
    Note over Worker: For celebrities (>1M followers): pull model
    Note over Worker: Follower fetches feed → includes celebrity posts on-demand`,
      },
    ],
    domainModel: '// Instagram Domain: User, Post, Story are aggregates\n// Feed is a projection/read model\n// SocialGraph is separate bounded context',
    dataFlow: [
      { step: 1, description: 'User uploads photo to S3 presigned URL', component: 'S3' },
      { step: 2, description: 'Post metadata saved to PostgreSQL', component: 'PostgreSQL' },
      { step: 3, description: 'Media transcoded/resized asynchronously', component: 'Media Processing' },
      { step: 4, description: 'Kafka event triggers feed fanout to followers', component: 'Kafka + Workers' },
      { step: 5, description: 'Each follower\'s Redis feed updated with post ID', component: 'Redis' },
      { step: 6, description: 'ML ranking applied when follower opens app', component: 'ML Ranking Service' },
    ],
  },
  algorithms: [
    {
      name: 'Feed Ranking (EdgeRank / ML)',
      category: 'Feed Generation',
      description: 'ML model scoring posts by predicted engagement probability for each user',
      useCase: 'Instagram feed shows posts most likely to get a like/comment from that specific user first',
      timeComplexity: 'O(k log k) where k is candidate posts (~500)',
      spaceComplexity: 'O(k) for candidate set',
      pseudocode: `function rankFeed(userId, candidatePosts):
    userFeatures = getUserEmbedding(userId)

    scoredPosts = []
    for post in candidatePosts:
        postFeatures = getPostFeatures(post)
        authorFeatures = getAuthorFeatures(post.authorId)
        interactionFeatures = getInteractionHistory(userId, post.authorId)

        score = mlModel.predict(userFeatures + postFeatures + authorFeatures + interactionFeatures)
        scoredPosts.append((post, score))

    return sorted(scoredPosts, key=lambda x: x[1], reverse=True)`,
    },
  ],
  interviewQuestions: [
    {
      level: 'Senior',
      category: 'HLD',
      question: 'Design Instagram\'s feed generation. How do you handle celebrities with 100M followers vs regular users?',
      keyPoints: ['Push model for regular users (fanout on write)', 'Pull model for celebrities (fanout on read)', 'Hybrid threshold (~1M followers)', 'Redis sorted sets for feed storage'],
      expectedAnswer: 'Hybrid fanout: push new posts to follower Redis feeds for normal users; for celebrities pull their posts on-demand when loading feed. Merge the two lists.',
    },
    {
      level: 'Staff',
      category: 'Tradeoff',
      question: 'Instagram moved from chronological to ML-ranked feed. What are the engineering tradeoffs?',
      keyPoints: ['Compute cost of ranking', 'Freshness vs relevance', 'Training data requirements', 'A/B testing infrastructure'],
      expectedAnswer: 'Ranking requires ~10ms ML inference per feed load; mitigated by pre-computed embeddings; A/B tested showing 70% engagement increase vs chronological',
    },
  ],
};
