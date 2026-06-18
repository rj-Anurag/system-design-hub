import type { Platform } from './types';

export const whatsapp: Platform = {
  id: 'whatsapp',
  name: 'WhatsApp',
  logo: '💬',
  tagline: '2B+ users, 100B+ messages per day — at near-zero marginal cost',
  category: 'Messaging',
  scale: '2B users, 100B messages/day, 700M calls/day',
  difficulty: 'Expert',
  mainTechnologies: ['Erlang', 'FreeBSD', 'XMPP', 'Ejabberd', 'Mnesia', 'Kafka', 'PostgreSQL', 'WebRTC'],
  overview: 'WhatsApp was famously run by 50 engineers for 450M users. Built on Erlang/Ejabberd, it leverages BEAM VM for millions of concurrent lightweight processes — the most cost-efficient messaging system ever built.',
  color: '#25D366',
  gradientFrom: '#25D366',
  gradientTo: '#128C7E',
  hld: {
    businessRequirements: [
      { id: 'br1', description: 'Deliver messages reliably with end-to-end encryption' },
      { id: 'br2', description: 'Support 1-on-1 and group messaging (up to 1024 members)' },
      { id: 'br3', description: 'Deliver media (photos, videos, audio, documents)' },
      { id: 'br4', description: 'Support voice and video calls' },
      { id: 'br5', description: 'Status/Stories feature with 24-hour expiry' },
    ],
    functionalRequirements: [
      { id: 'fr1', description: 'Send text, media, voice messages to contacts' },
      { id: 'fr2', description: 'Message delivery status: sent → delivered → read (double ticks)' },
      { id: 'fr3', description: 'End-to-end encryption for all messages (Signal Protocol)' },
      { id: 'fr4', description: 'Online/offline presence indicators' },
      { id: 'fr5', description: 'Group creation and management' },
      { id: 'fr6', description: 'Voice/video calls via WebRTC' },
      { id: 'fr7', description: 'Message backup to iCloud/Google Drive' },
    ],
    nonFunctionalRequirements: [
      { id: 'nfr1', description: 'Message delivery: < 1 second on good network' },
      { id: 'nfr2', description: 'Availability: 99.9% — offline message queuing required' },
      { id: 'nfr3', description: 'E2E encryption: even WhatsApp cannot read messages' },
      { id: 'nfr4', description: 'Scale: 100B messages/day = 1.16M messages/second' },
    ],
    capacityEstimation: {
      dau: '500 million',
      mau: '2 billion',
      requestsPerSecond: '1.16 million messages/second',
      storagePerDay: '30 TB media/day',
      bandwidthPerDay: '8 Gbps',
      peakRPS: '5 million RPS (holidays)',
    },
    architectureComponents: [
      {
        id: 'ejabberd',
        name: 'Ejabberd Chat Server (Erlang/BEAM)',
        type: 'service',
        description: 'XMPP-based messaging backbone running on Erlang BEAM VM',
        responsibilities: ['Maintain persistent WebSocket connections', 'Route messages between users', 'Handle 2M+ concurrent connections per server', 'Message queuing for offline users'],
        whyItExists: 'Erlang BEAM VM supports millions of concurrent lightweight processes (actors) — perfect for chat connections',
        alternatives: ['Node.js (single-threaded limits)', 'Java (heavier per-connection memory)'],
        tradeoffs: ['Erlang has a smaller talent pool vs. perfect concurrency model for messaging'],
        technology: ['Erlang/OTP', 'Ejabberd', 'XMPP', 'FreeBSD'],
      },
      {
        id: 'media-service',
        name: 'Media Service',
        type: 'service',
        description: 'Handles upload, processing, and delivery of media files',
        responsibilities: ['Accept media uploads', 'Compress and transcode media', 'Store in distributed storage', 'Generate download URLs', 'Delete after 30 days if not downloaded'],
        whyItExists: 'Separating media from messages prevents large files from blocking the real-time messaging pipeline',
        alternatives: ['Inline media in messages (would crush chat servers)'],
        tradeoffs: ['Eventual consistency for media vs. strong consistency for messages'],
        technology: ['Blob storage (HDFS)', 'FFmpeg', 'CDN'],
      },
      {
        id: 'e2e-encryption',
        name: 'Signal Protocol E2E Encryption',
        type: 'service',
        description: 'End-to-end encryption ensuring only sender and receiver can read messages',
        responsibilities: ['Key exchange (X3DH)', 'Double Ratchet Algorithm for message encryption', 'Key generation and rotation', 'Group key management'],
        whyItExists: 'Legal and privacy requirements; user trust foundation',
        alternatives: ['Server-side encryption (WhatsApp can read messages)', 'No encryption'],
        tradeoffs: ['Cannot search message content, no server-side spam detection'],
        technology: ['Signal Protocol', 'Curve25519', 'AES-256-CBC'],
      },
    ],
    scalingStrategies: [
      { type: 'horizontal', title: 'Erlang Actor Model Horizontal Scaling', description: 'Each chat connection is a lightweight Erlang process (~2KB memory each)', implementation: 'One FreeBSD server runs 2M+ concurrent connections; add servers as user base grows' },
      { type: 'sharding', title: 'User ID Hash Sharding', description: 'Users sharded across chat server clusters by user_id hash', implementation: 'Consistent hashing ensures user always connects to same cluster unless cluster removed' },
    ],
    databaseDesign: [
      { type: 'NoSQL', name: 'Mnesia (Erlang)', useCase: 'In-memory session state, connection registry', indexing: ['Primary key: user_id', 'Index: device_id'], queryOptimization: ['In-memory first, persistent backup to disk'] },
      { type: 'SQL', name: 'PostgreSQL', useCase: 'User accounts, contacts, group metadata', indexing: ['B-tree on user_id', 'GIN index for phone number search'], queryOptimization: ['Read replicas', 'Connection pooling via PgBouncer'] },
    ],
    cachingStrategy: [
      { layer: 'Local', description: 'Per-process in-memory cache for active user sessions in Erlang', ttl: 'Session lifetime', evictionPolicy: 'LRU', invalidationStrategy: 'Erlang process termination' },
    ],
    communicationPatterns: [
      { type: 'Asynchronous', description: 'Message store-and-forward for offline users', useCases: ['Offline message queue', 'Media delivery'] },
      { type: 'Synchronous', description: 'WebSocket for real-time messaging', useCases: ['Online message delivery', 'Presence updates', 'Typing indicators'] },
      { type: 'Event-Driven', description: 'Kafka for message status updates and analytics', useCases: ['Message delivery receipts', 'User activity analytics'] },
    ],
    reliability: [
      { pattern: 'Store and Forward', description: 'Messages stored server-side until recipient device acknowledges receipt', implementation: 'Messages queued in Mnesia; delivered when user comes online; deleted on ACK' },
      { pattern: 'Message Ordering', description: 'Lamport timestamps for message ordering', implementation: 'Server assigns monotonic IDs to messages per conversation' },
    ],
    security: [
      { aspect: 'E2E Encryption', implementation: 'Signal Protocol: X3DH key agreement, Double Ratchet algorithm' },
      { aspect: 'Authentication', implementation: 'Phone number + OTP; device registration with key pair' },
    ],
    architectureDiagram: `graph TB
    PhoneA[📱 User A] --> |WebSocket| ChatServer1[🟢 Chat Server 1]
    PhoneB[📱 User B] --> |WebSocket| ChatServer2[🟢 Chat Server 2]

    ChatServer1 --> Router[🔀 Message Router]
    ChatServer2 --> Router

    Router --> |Online| ChatServer2
    Router --> |Offline| MsgQueue[(📬 Message Queue)]

    ChatServer1 --> MediaSvc[🖼️ Media Service]
    MediaSvc --> BlobStore[(💾 Blob Storage)]
    MediaSvc --> CDN[🌐 CDN]

    Router --> Kafka[📨 Kafka]
    Kafka --> Analytics[📊 Analytics]
    Kafka --> Backup[☁️ Cloud Backup]

    Router --> PostgreSQL[(🗄️ PostgreSQL)]
    ChatServer1 --> Mnesia[(⚡ Mnesia)]`,
  },
  lld: {
    designPatterns: [
      {
        name: 'Flyweight',
        category: 'Structural',
        problem: 'Storing emoji/reaction metadata for billions of messages wastes memory',
        solution: 'Flyweight shares intrinsic state (emoji data) across all message reactions',
        whyUsed: 'Reduces memory from O(messages) to O(unique_emojis) for reaction metadata',
        alternatives: ['Storing full emoji data per reaction (wasteful)'],
        javaCode: `public class EmojiFactory {
    private static final Map<String, Emoji> cache = new HashMap<>();

    public static Emoji getEmoji(String unicode) {
        return cache.computeIfAbsent(unicode, u ->
            new Emoji(u, loadEmojiData(u))
        );
    }
}

public record MessageReaction(
    String messageId,
    String userId,
    Emoji emoji,  // shared flyweight
    Instant timestamp
) {}`,
      },
    ],
    classDiagrams: [
      {
        title: 'Messaging Core Classes',
        description: 'Domain model for WhatsApp messaging system',
        mermaidCode: `classDiagram
    class Message {
        +String messageId
        +String conversationId
        +String senderId
        +MessageType type
        +byte[] encryptedContent
        +MessageStatus status
        +Instant timestamp
        +List~Reaction~ reactions
    }

    class Conversation {
        +String conversationId
        +ConversationType type
        +List~String~ participantIds
        +Message lastMessage
        +sendMessage()
        +getHistory()
    }

    class GroupConversation {
        +String groupId
        +String name
        +String adminId
        +List~String~ memberIds
        +addMember()
        +removeMember()
    }

    class MessageStatus {
        <<enumeration>>
        SENDING
        SENT
        DELIVERED
        READ
    }

    class E2EEncryption {
        +Keypair generateKeyPair()
        +byte[] encrypt(content, recipientKey)
        +byte[] decrypt(content, privateKey)
        -performX3DH()
        -doubleRatchet()
    }

    Conversation <|-- GroupConversation
    Conversation "1" --> "*" Message
    Message --> "1" MessageStatus
    Message ..> E2EEncryption : encrypted by`,
      },
    ],
    erDiagram: {
      title: 'WhatsApp Data Model',
      description: 'Core database schema for messaging platform',
      mermaidCode: `erDiagram
    USERS {
        uuid user_id PK
        string phone_number UK
        string name
        string status
        string profile_picture_url
        boolean is_online
        timestamp last_seen
        string public_key
    }

    CONVERSATIONS {
        uuid conversation_id PK
        string type
        string name
        timestamp created_at
        uuid last_message_id FK
    }

    CONVERSATION_MEMBERS {
        uuid conversation_id FK
        uuid user_id FK
        string role
        timestamp joined_at
    }

    MESSAGES {
        uuid message_id PK
        uuid conversation_id FK
        uuid sender_id FK
        string message_type
        bytea encrypted_content
        string media_url
        timestamp sent_at
        string status
    }

    MEDIA {
        uuid media_id PK
        uuid message_id FK
        string file_type
        bigint size_bytes
        string cdn_url
        timestamp expires_at
    }

    USERS ||--o{ CONVERSATION_MEMBERS : participates
    CONVERSATIONS ||--o{ CONVERSATION_MEMBERS : has
    CONVERSATIONS ||--o{ MESSAGES : contains
    MESSAGES ||--o| MEDIA : may_have`,
    },
    apiDesign: [
      {
        method: 'POST',
        path: '/api/v1/messages',
        description: 'Send an encrypted message',
        requestBody: '{"conversationId": "uuid", "encryptedContent": "base64...", "type": "TEXT", "clientMessageId": "uuid"}',
        responseBody: '{"messageId": "uuid", "timestamp": "2024-01-01T00:00:00Z", "status": "SENT"}',
        statusCodes: [{ code: 201, description: 'Message sent' }, { code: 400, description: 'Invalid message format' }],
        rateLimitPerMinute: 60,
      },
    ],
    sequenceDiagrams: [
      {
        title: 'Message Send & Delivery',
        description: 'How a WhatsApp message travels from sender to receiver',
        mermaidCode: `sequenceDiagram
    participant A as Sender (User A)
    participant CS1 as Chat Server 1
    participant MR as Message Router
    participant CS2 as Chat Server 2
    participant B as Receiver (User B)

    Note over A,B: Both users have exchanged public keys via X3DH

    A->>A: Encrypt message with B's public key (Signal Protocol)
    A->>CS1: Send encrypted message via WebSocket
    CS1-->>A: ACK (status: SENT ✓)

    CS1->>MR: Route message to B
    MR->>MR: Is B online?

    alt B is online
        MR->>CS2: Forward message
        CS2->>B: Deliver message via WebSocket
        B-->>CS2: ACK (status: DELIVERED ✓✓)
        CS2->>MR: Delivered confirmation
        MR->>CS1: Update delivery status
        CS1->>A: Status update: DELIVERED ✓✓
    else B is offline
        MR->>MsgQueue: Store message in queue
        Note over MsgQueue: Message stored until B reconnects
        B-->>CS2: B comes online
        CS2->>MR: User B online, fetch queued messages
        MR->>MsgQueue: Retrieve queued messages
        MsgQueue-->>CS2: Queued messages
        CS2->>B: Deliver messages
    end

    B->>B: Decrypt with private key (only B can read)
    B->>CS2: Read receipt
    CS2->>A: Status update: READ ✓✓ (blue)`,
      },
    ],
    domainModel: '// Domain: Conversation is aggregate root\n// Message is entity within conversation\n// E2E encryption is infrastructure concern',
    dataFlow: [
      { step: 1, description: 'User A encrypts message with User B\'s public key', component: 'Client' },
      { step: 2, description: 'Encrypted message sent via WebSocket to Chat Server', component: 'Chat Server' },
      { step: 3, description: 'Message Router determines if B is online or offline', component: 'Message Router' },
      { step: 4, description: 'If online: deliver directly; if offline: queue', component: 'Message Queue' },
      { step: 5, description: 'User B receives encrypted bytes, decrypts with private key', component: 'Client' },
      { step: 6, description: 'Read receipt flows back to A', component: 'Chat Server' },
    ],
  },
  algorithms: [
    {
      name: 'Double Ratchet Algorithm',
      category: 'Cryptography',
      description: 'Provides forward secrecy and break-in recovery for message encryption',
      useCase: 'E2E encryption ensuring each message uses a different key — compromise of one key doesn\'t expose past messages',
      timeComplexity: 'O(1) per message encryption/decryption',
      spaceComplexity: 'O(1) — constant state per conversation',
      pseudocode: `function encryptMessage(plaintext, state):
    // Symmetric ratchet step
    state.chainKey, messageKey = KDF(state.chainKey)

    // Encrypt with derived message key
    ciphertext = AES256(plaintext, messageKey)

    // Increment Diffie-Hellman ratchet periodically
    if shouldRatchet(state):
        newDHKey = generateKeyPair()
        state.rootKey, state.chainKey = DHRatchet(state.rootKey, newDHKey)

    return (ciphertext, state.messageIndex)`,
    },
  ],
  interviewQuestions: [
    {
      level: 'Senior',
      category: 'HLD',
      question: 'How would you design WhatsApp\'s message delivery system ensuring at-least-once delivery with deduplication?',
      keyPoints: ['Store and forward pattern', 'Client-side ACKs', 'Idempotency with client message IDs', 'Offline message queuing'],
      expectedAnswer: 'Server stores message until client ACK; client sends unique message ID to detect duplicates; offline queue with max 30-day retention',
    },
    {
      level: 'Staff',
      category: 'Tradeoff',
      question: 'Why did WhatsApp choose Erlang over Java/Go for their chat servers?',
      keyPoints: ['BEAM VM actor model', 'Per-process memory ~2KB vs JVM threads ~1MB', 'Hot code reloading', 'Fault tolerance built-in with supervision trees'],
      expectedAnswer: 'Erlang BEAM supports millions of lightweight processes (actors); fault-tolerant supervisors; hot deploy without downtime; perfect for massive concurrent connections',
    },
  ],
};
