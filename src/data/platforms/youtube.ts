import type { Platform } from './types';

export const youtube: Platform = {
  id: 'youtube',
  name: 'YouTube',
  logo: '▶️',
  tagline: '2B+ users, 500 hours of video uploaded every minute',
  category: 'Streaming',
  scale: '2B users, 500 hours uploaded/min, 1B hours watched/day',
  difficulty: 'Expert',
  mainTechnologies: ['Go', 'Python', 'Java', 'Bigtable', 'Spanner', 'Pub/Sub', 'GCS', 'Kubernetes', 'TensorFlow', 'Vitess'],
  overview: 'YouTube processes 500 hours of video per minute, serves 1 billion hours of video per day, and uses ML for recommendations that drive 70% of watch time.',
  color: '#FF0000',
  gradientFrom: '#FF0000',
  gradientTo: '#cc0000',
  hld: {
    businessRequirements: [
      { id: 'br1', description: 'Store and serve video content at petabyte scale' },
      { id: 'br2', description: 'Recommend relevant videos to maximize watch time' },
      { id: 'br3', description: 'Support content creators with analytics and monetization' },
      { id: 'br4', description: 'Process 500 hours of video per minute reliably' },
    ],
    functionalRequirements: [
      { id: 'fr1', description: 'Upload video: accept raw video, transcode, publish' },
      { id: 'fr2', description: 'Stream video with adaptive bitrate (360p to 8K)' },
      { id: 'fr3', description: 'Search videos by title, tags, transcript' },
      { id: 'fr4', description: 'Recommended video feed (home and sidebar)' },
      { id: 'fr5', description: 'Like, dislike, comment, share, subscribe' },
      { id: 'fr6', description: 'Creator Studio: analytics, revenue, community posts' },
      { id: 'fr7', description: 'Live streaming' },
    ],
    nonFunctionalRequirements: [
      { id: 'nfr1', description: 'Upload pipeline: video available within 10 minutes of upload' },
      { id: 'nfr2', description: 'Playback start: < 2 seconds on good network' },
      { id: 'nfr3', description: 'Search: < 500ms for query results' },
      { id: 'nfr4', description: 'Scale: 500 hours/min = 8.3 hours of video per second ingested' },
    ],
    capacityEstimation: {
      dau: '122 million',
      mau: '2 billion',
      requestsPerSecond: '500,000 RPS',
      storagePerDay: '4 PB new video/day (after encoding)',
      bandwidthPerDay: '500 Tbps egress',
      peakRPS: '2,000,000 RPS',
    },
    architectureComponents: [
      {
        id: 'transcoding',
        name: 'Video Transcoding Pipeline (Zencoder/Borg)',
        type: 'service',
        description: 'Distributed video transcoding to 12+ quality levels per upload',
        responsibilities: ['Accept raw video upload', 'Split into segments for parallel transcoding', 'Generate 12 quality variants (144p to 4K)', 'Generate thumbnail sprites', 'Extract audio track', 'Generate captions via speech-to-text'],
        whyItExists: 'Different devices need different quality levels; segmented transcoding is faster and cheaper',
        alternatives: ['Sequential transcoding (too slow — days for 4K)'],
        tradeoffs: ['Storage cost of 12 copies vs. streaming quality for all users'],
        technology: ['Borg (Google\'s container orchestration)', 'FFmpeg', 'Google Cloud Storage'],
      },
      {
        id: 'recommendation',
        name: 'Recommendation System (Deep Neural Network)',
        type: 'service',
        description: 'Two-stage DNN recommendation: candidate generation + ranking',
        responsibilities: ['Candidate generation: retrieve 100s from millions of videos', 'Ranking: score candidates using deep neural network', 'Predict watch time (not just click probability)', 'Handle both homepage and "Up Next" recommendations'],
        whyItExists: '70% of all watch time comes from recommendations — highest engagement driver',
        alternatives: ['Collaborative filtering only (doesn\'t handle cold start)', 'Simple popularity ranking'],
        tradeoffs: ['GPU compute cost vs. 70% watch time from recommendations'],
        technology: ['TensorFlow', 'TPUs', 'Python', 'Apache Beam'],
      },
    ],
    scalingStrategies: [
      { type: 'horizontal', title: 'Kubernetes + Borg Horizontal Scaling', description: 'Every service containerized and scaled independently on Borg/GKE', implementation: 'Auto-scaling based on CPU/request metrics; transcoding workers scale to thousands during peak' },
      { type: 'sharding', title: 'Vitess MySQL Sharding', description: 'Video metadata sharded across thousands of MySQL instances via Vitess', implementation: 'Shard by video_id; Vitess handles routing transparently' },
    ],
    databaseDesign: [
      { type: 'NoSQL', name: 'Bigtable', useCase: 'View counts, engagement metrics (billions of rows)', indexing: ['Row key: video_id#timestamp', 'Column families: stats, metadata'], queryOptimization: ['Time-series optimized row keys', 'HBase-compatible API'] },
      { type: 'SQL', name: 'Spanner', useCase: 'Creator accounts, subscriptions, monetization (globally consistent)', indexing: ['Globally unique IDs', 'Secondary indexes on channel_id'], queryOptimization: ['Global transactions with external consistency'] },
    ],
    cachingStrategy: [
      { layer: 'CDN', description: 'Video segments cached globally on Google\'s CDN edge nodes', ttl: 'Popular videos: permanent, new uploads: 24 hours', evictionPolicy: 'LFU biased toward popular content', invalidationStrategy: 'Rare — videos are immutable once transcoded' },
    ],
    communicationPatterns: [
      { type: 'Asynchronous', description: 'Google Pub/Sub for upload pipeline events', useCases: ['Video uploaded → transcode → process → publish pipeline'] },
      { type: 'Synchronous', description: 'gRPC for real-time playback and search APIs', useCases: ['Video playback manifest', 'Search queries'] },
    ],
    reliability: [
      { pattern: 'Graceful Degradation', description: 'If recommendation service is slow, show subscriptions feed instead', implementation: 'Timeout after 200ms; fall back to subscription-based feed' },
    ],
    security: [
      { aspect: 'DRM', implementation: 'Widevine for premium content protection' },
      { aspect: 'Content ID', implementation: 'Hash-based matching to detect copyrighted content' },
      { aspect: 'Abuse Prevention', implementation: 'ML classifiers for spam, inappropriate content at upload time' },
    ],
    architectureDiagram: `graph TB
    Creator[🎬 Creator] --> Upload[📤 Upload Service]
    Viewer[👤 Viewer] --> APIGW[🔀 API Gateway]

    Upload --> GCS[(☁️ GCS Raw Storage)]
    GCS --> Transcode[⚙️ Transcoding Pipeline]
    Transcode --> GCS2[(☁️ GCS Encoded)]
    GCS2 --> CDN[🌐 Google CDN]

    APIGW --> Search[🔍 Search Service]
    APIGW --> Playback[▶️ Playback Service]
    APIGW --> Rec[🤖 Recommendation DNN]

    Playback --> CDN
    Search --> SpannerSearch[(🗄️ Search Index)]
    Rec --> Bigtable[(📊 Bigtable)]

    Upload --> PubSub[📨 Pub/Sub]
    PubSub --> ContentID[🛡️ Content ID]
    PubSub --> Analytics[📊 Analytics]`,
  },
  lld: {
    designPatterns: [
      {
        name: 'Chain of Responsibility',
        category: 'Behavioral',
        problem: 'Processing a video upload through multiple stages: virus scan → content moderation → transcoding → thumbnailing → indexing',
        solution: 'Chain of handlers where each processes the video and passes to the next',
        whyUsed: 'Handlers can be added/removed/reordered without changing the pipeline structure',
        alternatives: ['Explicit method calls (tight coupling)', 'Switch statement per stage'],
        javaCode: `public abstract class VideoProcessor {
    protected VideoProcessor next;

    public VideoProcessor setNext(VideoProcessor next) {
        this.next = next;
        return next;
    }

    public abstract void process(VideoUpload video);
}

public class VirusScanProcessor extends VideoProcessor {
    public void process(VideoUpload video) {
        scanForViruses(video);
        if (next != null) next.process(video);
    }
}

public class ContentModerationProcessor extends VideoProcessor {
    public void process(VideoUpload video) {
        moderateContent(video);
        if (next != null) next.process(video);
    }
}

// Build the chain
VideoProcessor pipeline = new VirusScanProcessor();
pipeline.setNext(new ContentModerationProcessor())
        .setNext(new TranscodingProcessor())
        .setNext(new ThumbnailProcessor())
        .setNext(new SearchIndexProcessor());

pipeline.process(newUpload);`,
      },
    ],
    classDiagrams: [
      {
        title: 'YouTube Video Domain',
        description: 'Core classes for video upload and streaming',
        mermaidCode: `classDiagram
    class Video {
        +String videoId
        +String channelId
        +String title
        +VideoStatus status
        +List~VideoTrack~ tracks
        +long viewCount
        +int likeCount
        +Instant publishedAt
        +getStreamManifest()
    }

    class VideoTrack {
        +String trackId
        +int height
        +int bitrate
        +String codec
        +String storageUrl
        +List~Segment~ segments
    }

    class Channel {
        +String channelId
        +String name
        +long subscriberCount
        +List~Video~ videos
        +uploadVideo()
        +getAnalytics()
    }

    class RecommendationEngine {
        +getCandidates(userId) List~Video~
        +rankCandidates(candidates, userId) List~Video~
        -candidateGeneration()
        -rankingModel()
    }

    Channel "1" --> "*" Video
    Video "1" --> "*" VideoTrack
    RecommendationEngine ..> Video : recommends`,
      },
    ],
    erDiagram: {
      title: 'YouTube Core Schema',
      description: 'Database schema for YouTube platform',
      mermaidCode: `erDiagram
    CHANNELS {
        uuid channel_id PK
        uuid user_id FK
        string name
        string handle UK
        text description
        bigint subscriber_count
        timestamp created_at
    }

    VIDEOS {
        uuid video_id PK
        uuid channel_id FK
        string title
        text description
        bigint duration_seconds
        bigint view_count
        int like_count
        string status
        timestamp published_at
        string[] tags
    }

    VIDEO_TRACKS {
        uuid track_id PK
        uuid video_id FK
        int height
        int bitrate_kbps
        string codec
        string storage_path
    }

    SUBSCRIPTIONS {
        uuid subscriber_id FK
        uuid channel_id FK
        timestamp subscribed_at
        boolean notifications_enabled
    }

    COMMENTS {
        uuid comment_id PK
        uuid video_id FK
        uuid user_id FK
        text content
        int like_count
        uuid parent_comment_id
        timestamp created_at
    }

    CHANNELS ||--o{ VIDEOS : publishes
    VIDEOS ||--o{ VIDEO_TRACKS : has
    CHANNELS ||--o{ SUBSCRIPTIONS : receives
    VIDEOS ||--o{ COMMENTS : has`,
    },
    apiDesign: [
      {
        method: 'POST',
        path: '/api/v1/videos/upload',
        description: 'Initiate video upload and get presigned URL',
        requestBody: '{"title": "My Video", "description": "...", "tags": [], "fileSize": 1073741824, "mimeType": "video/mp4"}',
        responseBody: '{"videoId": "uuid", "uploadUrl": "https://storage.googleapis.com/...", "status": "PROCESSING"}',
        statusCodes: [{ code: 201, description: 'Upload initiated' }, { code: 413, description: 'File too large (max 256GB)' }],
        rateLimitPerMinute: 5,
      },
    ],
    sequenceDiagrams: [
      {
        title: 'Video Upload & Processing',
        description: 'Complete pipeline from video upload to availability',
        mermaidCode: `sequenceDiagram
    participant C as Creator
    participant API as Upload API
    participant GCS as GCS Raw
    participant TP as Transcoding Pipeline
    participant CDN as Google CDN
    participant PS as Pub/Sub

    C->>API: POST /videos/upload {metadata}
    API->>GCS: Generate presigned upload URL
    API-->>C: {videoId, uploadUrl}
    C->>GCS: PUT raw video (direct to GCS)
    GCS->>PS: Publish VideoUploaded event
    PS->>TP: Start transcoding job
    TP->>TP: Split into 10-second segments
    par Parallel Transcoding
        TP->>GCS: Encode 1080p segments
        TP->>GCS: Encode 720p segments
        TP->>GCS: Encode 480p segments
        TP->>GCS: Encode 360p segments
    end
    TP->>GCS: Write DASH/HLS manifest
    TP->>CDN: Warm CDN with first segments
    TP->>PS: Publish VideoReady event
    PS->>API: Update video status: PUBLISHED
    C-->>C: Notification: Video is live!`,
      },
    ],
    domainModel: '// YouTube Domain: Channel and Video are aggregates\n// Recommendation is separate ML-driven service\n// Content ID is cross-cutting concern',
    dataFlow: [
      { step: 1, description: 'Creator uploads raw video to GCS via presigned URL', component: 'GCS' },
      { step: 2, description: 'Pub/Sub event triggers distributed transcoding', component: 'Transcoding Pipeline' },
      { step: 3, description: 'Video encoded into 12 quality levels in parallel', component: 'Borg Workers' },
      { step: 4, description: 'Manifest files written to GCS', component: 'GCS' },
      { step: 5, description: 'Popular segments pre-warmed to CDN', component: 'CDN' },
      { step: 6, description: 'Video indexed for search', component: 'Search Indexer' },
      { step: 7, description: 'Recommendation model updated with new video', component: 'TensorFlow Serving' },
    ],
  },
  algorithms: [
    {
      name: 'Two-Tower DNN Recommendation',
      category: 'Recommendation',
      description: 'YouTube\'s candidate generation: two separate DNNs for users and videos in same embedding space',
      useCase: 'Retrieve 100-200 candidate videos from millions efficiently',
      timeComplexity: 'O(1) for embedding lookup, O(n) for ANN search over video corpus',
      spaceComplexity: 'O(n) for video embedding store',
      pseudocode: `// Training: two towers learn to produce compatible embeddings
userEmbedding = userTower(userFeatures)  // watch history, demographics
videoEmbedding = videoTower(videoFeatures)  // title, tags, description

// Loss: maximize dot product for watched videos
loss = contrastiveLoss(userEmbedding, videoEmbedding)

// Inference: retrieve candidates
function getCandidates(userId, n=200):
    userVec = userTower.predict(userId)
    // ANN search in pre-indexed video embeddings
    return annIndex.search(userVec, n)

// Second stage: full ranking DNN
function rankCandidates(userId, candidates):
    return sorted(candidates, key=lambda v: rankingDNN(userId, v))`,
    },
  ],
  interviewQuestions: [
    {
      level: 'Senior',
      category: 'HLD',
      question: 'Design YouTube\'s video upload and transcoding pipeline. How do you process 500 hours of video per minute?',
      keyPoints: ['Parallel transcoding', 'Segment-based parallel processing', 'Pub/Sub pipeline', 'Distributed job queue'],
      expectedAnswer: 'Split video into segments, transcode each segment in parallel across worker pool, write manifest when all segments done; Pub/Sub event triggers each stage',
    },
  ],
};
