import type { Platform } from './types';

export const spotify: Platform = {
  id: 'spotify',
  name: 'Spotify',
  logo: '🎵',
  tagline: '600M+ users, 100M songs, the world\'s leading music streaming platform',
  category: 'Music',
  scale: '600M users, 100M songs, 5B+ playlists',
  difficulty: 'Advanced',
  mainTechnologies: ['Java', 'Python', 'Go', 'Cassandra', 'PostgreSQL', 'Kafka', 'Google Cloud', 'Luigi', 'TensorFlow', 'gRPC'],
  overview: 'Spotify serves 600M+ users with personalized music recommendations (Discover Weekly, Daily Mixes), streams 100M+ tracks, and runs one of the most advanced music recommendation systems in the world.',
  color: '#1DB954',
  gradientFrom: '#1DB954',
  gradientTo: '#158a3e',
  hld: {
    businessRequirements: [
      { id: 'br1', description: 'Stream audio content with minimal buffering globally' },
      { id: 'br2', description: 'Generate hyper-personalized playlists (Discover Weekly, Wrapped)' },
      { id: 'br3', description: 'Support 600M users with free (ad-supported) and premium tiers' },
    ],
    functionalRequirements: [
      { id: 'fr1', description: 'Stream audio in multiple quality levels (96 to 320kbps)' },
      { id: 'fr2', description: 'Create and share playlists; collaborate on playlists' },
      { id: 'fr3', description: 'Personalized recommendations: Discover Weekly, Daily Mix' },
      { id: 'fr4', description: 'Search across songs, artists, albums, podcasts' },
      { id: 'fr5', description: 'Social features: see friends\' activity, share to social media' },
      { id: 'fr6', description: 'Offline listening (downloaded content)' },
      { id: 'fr7', description: 'Podcast hosting and streaming' },
    ],
    nonFunctionalRequirements: [
      { id: 'nfr1', description: 'Audio start latency: < 250ms' },
      { id: 'nfr2', description: 'Availability: 99.9%' },
      { id: 'nfr3', description: 'Scale: 600M users, 40M DAU' },
    ],
    capacityEstimation: {
      dau: '40 million',
      mau: '600 million',
      requestsPerSecond: '200,000 RPS',
      storagePerDay: '50 TB audio files total catalog',
      bandwidthPerDay: '40 Gbps audio streaming',
      peakRPS: '800,000 RPS',
    },
    architectureComponents: [
      {
        id: 'streaming',
        name: 'Audio Streaming Service',
        type: 'service',
        description: 'Delivers encrypted audio chunks to clients via CDN',
        responsibilities: ['Serve encrypted audio chunks', 'Adaptive quality based on network', 'Gapless playback between tracks', 'Crossfade support'],
        whyItExists: 'Audio streaming needs different optimization than video — smaller files, gapless playback critical',
        alternatives: ['Download-before-play (unacceptable latency)'],
        tradeoffs: ['Ogg Vorbis vs MP3 vs AAC quality/compatibility'],
        technology: ['Go', 'Google Cloud CDN', 'Ogg Vorbis / AAC'],
      },
      {
        id: 'recommendations',
        name: 'Music Recommendation Engine (BaRT + Word2Vec)',
        type: 'service',
        description: 'Generates personalized playlists using music NLP and collaborative filtering',
        responsibilities: ['Track2Vec: embed songs in semantic space', 'Collaborative filtering on listening history', 'NLP on lyrics and music metadata', 'Curate Discover Weekly every Monday', 'Generate Daily Mixes continuously'],
        whyItExists: 'Discover Weekly has 2.4B streams/week — single highest-engagement feature',
        alternatives: ['Manual curation (doesn\'t scale)', 'Simple popularity charts'],
        tradeoffs: ['Weekly batch (Discover Weekly) vs real-time (Radio)'],
        technology: ['TensorFlow', 'Apache Spark', 'Luigi', 'Python', 'Word2Vec'],
      },
    ],
    scalingStrategies: [
      { type: 'horizontal', title: 'Microservice per Domain', description: 'Separate services for streaming, search, recommendations, playlists', implementation: 'Each scales independently; streaming needs bandwidth, recommendations need GPU' },
      { type: 'geo-distribution', title: 'Google Cloud Multi-Region', description: 'Audio content cached in all major Google Cloud regions', implementation: 'CDN serves audio; core services in us-central1, eu-west1, asia-east1' },
    ],
    databaseDesign: [
      { type: 'NoSQL', name: 'Apache Cassandra', useCase: 'User play history, playlists, social activity', indexing: ['Partition: user_id', 'Cluster: play_timestamp DESC'], queryOptimization: ['Denormalized play history for fast reads', 'Time-window compaction for recent plays'] },
      { type: 'SQL', name: 'PostgreSQL', useCase: 'User accounts, subscriptions, billing', indexing: ['B-tree on user_id, email', 'Index on subscription_status'], queryOptimization: ['Read replicas', 'PgBouncer connection pooling'] },
    ],
    cachingStrategy: [
      { layer: 'CDN', description: 'Audio tracks served entirely from CDN edge', ttl: 'Permanent (tracks don\'t change)', evictionPolicy: 'LFU for popular tracks', invalidationStrategy: 'Only on track takedowns' },
    ],
    communicationPatterns: [
      { type: 'Event-Driven', description: 'Kafka for play events fueling recommendation models', useCases: ['Every play event → Kafka → ML training pipeline'] },
      { type: 'Synchronous', description: 'gRPC for service-to-service', useCases: ['Playlist fetch', 'Audio URL generation', 'Search'] },
    ],
    reliability: [
      { pattern: 'Graceful Degradation', description: 'If recommendation service down, serve cached Discover Weekly', implementation: 'Cache last generated playlist; serve stale rather than empty' },
    ],
    security: [
      { aspect: 'DRM', implementation: 'Widevine + Apple FairPlay for premium content; encrypted audio chunks' },
      { aspect: 'Authentication', implementation: 'OAuth 2.0 with Spotify Connect token flow' },
    ],
    architectureDiagram: `graph TB
    App[📱 Spotify App] --> CDN[🌐 Google CDN]
    App --> APIGW[🔀 API Gateway]

    APIGW --> Stream[🎵 Streaming Service]
    APIGW --> Playlist[📋 Playlist Service]
    APIGW --> Search[🔍 Search Service]
    APIGW --> Rec[🤖 Recommendation Engine]

    Stream --> CDN
    Stream --> AudioStore[(🎵 GCS Audio)]
    AudioStore --> CDN

    Rec --> Spark[⚡ Apache Spark]
    Spark --> MLModel[🧠 TensorFlow Model]
    Spark --> Cassandra[(🗄️ Cassandra History)]

    App --> Kafka[📨 Kafka Play Events]
    Kafka --> Spark`,
  },
  lld: {
    designPatterns: [
      {
        name: 'Factory Method',
        category: 'Creational',
        problem: 'Creating different types of players (audio, video, podcast) based on content type',
        solution: 'PlayerFactory creates the appropriate player implementation',
        whyUsed: 'New content types (audiobooks, live radio) can be added with new factory methods',
        alternatives: ['Switch statement in client code (violates Open/Closed)', 'Abstract factory'],
        javaCode: `public abstract class MediaPlayerFactory {
    public abstract MediaPlayer createPlayer(ContentType type);

    public void play(String contentId, ContentType type) {
        MediaPlayer player = createPlayer(type);
        player.load(contentId);
        player.play();
    }
}

public class SpotifyPlayerFactory extends MediaPlayerFactory {
    public MediaPlayer createPlayer(ContentType type) {
        return switch (type) {
            case SONG -> new AudioPlayer(AudioCodec.OGG_VORBIS);
            case PODCAST -> new PodcastPlayer(speeds: List.of(0.5, 1.0, 1.5, 2.0));
            case VIDEO_PODCAST -> new VideoPlayer();
            default -> throw new UnsupportedContentTypeException(type);
        };
    }
}`,
      },
    ],
    classDiagrams: [
      {
        title: 'Music Streaming Core Classes',
        description: 'Domain model for Spotify\'s music streaming system',
        mermaidCode: `classDiagram
    class Track {
        +String trackId
        +String title
        +Artist artist
        +Album album
        +int durationMs
        +String audioUrl
        +Map~AudioQuality, String~ qualityUrls
        +stream(quality) AudioStream
    }

    class Playlist {
        +String playlistId
        +String ownerId
        +String name
        +List~Track~ tracks
        +boolean isPublic
        +addTrack(trackId)
        +removeTrack(trackId)
        +reorder(fromIdx, toIdx)
    }

    class RecommendationEngine {
        +getDiscoverWeekly(userId) Playlist
        +getDailyMix(userId, seedTrack) Playlist
        +getRadio(seedTrack) List~Track~
        -track2Vec(trackId) float[]
        -collaborativeFilter(userId) List~Track~
    }

    class PlaybackQueue {
        +List~Track~ queue
        +int currentIndex
        +ShuffleMode shuffle
        +RepeatMode repeat
        +addToQueue(track)
        +next() Track
        +previous() Track
    }

    Playlist "1" --> "*" Track
    PlaybackQueue --> "*" Track
    RecommendationEngine ..> Playlist : generates`,
      },
    ],
    erDiagram: {
      title: 'Spotify Core Schema',
      description: 'Database schema for music streaming',
      mermaidCode: `erDiagram
    USERS {
        uuid user_id PK
        string email UK
        string display_name
        string subscription_tier
        string country_code
        timestamp premium_until
    }

    TRACKS {
        uuid track_id PK
        string title
        uuid artist_id FK
        uuid album_id FK
        int duration_ms
        string audio_url
        string isrc UK
        int popularity_score
    }

    ARTISTS {
        uuid artist_id PK
        string name
        int monthly_listeners
        string[] genres
        float[] embedding
    }

    PLAYLISTS {
        uuid playlist_id PK
        uuid owner_id FK
        string name
        boolean is_public
        int follower_count
        timestamp updated_at
    }

    PLAY_HISTORY {
        uuid user_id FK
        uuid track_id FK
        timestamp played_at
        int ms_played
        string context_type
        string platform
    }

    USERS ||--o{ PLAYLISTS : creates
    USERS ||--o{ PLAY_HISTORY : generates
    TRACKS ||--o{ PLAY_HISTORY : recorded_in`,
    },
    apiDesign: [
      {
        method: 'GET',
        path: '/api/v1/recommendations/discover-weekly',
        description: 'Get this week\'s Discover Weekly playlist',
        responseBody: '{"playlistId": "discover-weekly-{userId}", "tracks": [...], "generatedAt": "2024-01-01T00:00:00Z"}',
        statusCodes: [{ code: 200, description: 'Playlist returned' }],
        rateLimitPerMinute: 60,
      },
    ],
    sequenceDiagrams: [
      {
        title: 'Discover Weekly Generation',
        description: 'Weekly batch process generating personalized playlists for 600M users',
        mermaidCode: `sequenceDiagram
    participant S as Spark Job (Monday)
    participant Cassandra as Play History
    participant Model as TF Recommendation Model
    participant Cache as Redis
    participant App as Spotify App

    S->>Cassandra: Fetch last 3 months play history for all users
    S->>S: Compute Track2Vec embeddings
    S->>S: Collaborative filtering matrix factorization
    S->>Model: Predict novel tracks user hasn't heard
    S->>S: Score by: novelty + relevance + audio features
    S->>S: Select top 30 tracks per user
    S->>Cache: Store 600M Discover Weekly playlists
    Note over Cache: Takes ~8 hours to compute for all users

    App->>App: User opens Spotify Monday morning
    App->>Cache: GET discover-weekly:{userId}
    Cache-->>App: Pre-computed 30-track playlist
    App-->>App: Show "Your Discover Weekly is ready!"`,
      },
    ],
    domainModel: '// Spotify Domain: Track is core entity\n// Playlist is aggregate containing tracks\n// Recommendation is ML service domain\n// PlayHistory is event log (append-only)',
    dataFlow: [
      { step: 1, description: 'Every play event written to Kafka', component: 'Kafka' },
      { step: 2, description: 'Kafka → Cassandra play history (hot path)', component: 'Cassandra' },
      { step: 3, description: 'Weekly Spark batch reads 3 months play history', component: 'Apache Spark' },
      { step: 4, description: 'Track2Vec embeddings computed, recommendations generated', component: 'TensorFlow' },
      { step: 5, description: 'Discover Weekly playlists written to Redis for all users', component: 'Redis' },
      { step: 6, description: 'Users see playlists Monday morning', component: 'App' },
    ],
  },
  algorithms: [
    {
      name: 'Track2Vec (Music Word2Vec)',
      category: 'Recommendation',
      description: 'Treats playlists as sentences and songs as words — learns song embeddings from co-occurrence in playlists',
      useCase: 'Songs with similar embeddings are musically similar — powers Discover Weekly, Radio, and Daily Mix',
      timeComplexity: 'O(V * E) for training where V = vocab (tracks) and E = embedding dims',
      spaceComplexity: 'O(V * E) for embedding matrix',
      pseudocode: `# Treat playlists as sentences, tracks as words
corpus = [list(playlist.track_ids) for playlist in all_playlists]

# Skip-gram model: predict context tracks from center track
model = Word2Vec(
    sentences=corpus,
    vector_size=100,  # embedding dimensions
    window=5,         # context window
    min_count=5,      # min playlist appearances
    workers=16,
    sg=1              # skip-gram
)

# Now find similar tracks
def findSimilarTracks(track_id, n=10):
    return model.wv.most_similar(track_id, topn=n)

# Result: ["Bohemian Rhapsody" → "Don't Stop Me Now", "We Will Rock You", ...]`,
    },
  ],
  interviewQuestions: [
    {
      level: 'Senior',
      category: 'HLD',
      question: 'How does Spotify generate Discover Weekly for 600M users efficiently?',
      keyPoints: ['Batch processing (not real-time)', 'Spark for distributed computation', 'Track2Vec + collaborative filtering', 'Pre-compute and cache results'],
      expectedAnswer: 'Weekly Spark batch job reads play history, computes Track2Vec embeddings and collaborative filtering, generates 30-track playlists for all users, stores in Redis for instant retrieval Monday morning',
    },
  ],
};
