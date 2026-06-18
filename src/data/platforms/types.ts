export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
export type Category = 'Streaming' | 'E-Commerce' | 'Ride-Sharing' | 'Messaging' | 'Social Media' | 'Storage' | 'Email' | 'Video Conferencing' | 'Collaboration' | 'Gaming' | 'Food Delivery' | 'Payments' | 'Professional Network' | 'Music';

export interface CapacityEstimation {
  dau: string;
  mau: string;
  requestsPerSecond: string;
  storagePerDay: string;
  bandwidthPerDay: string;
  peakRPS: string;
}

export interface Requirement {
  id: string;
  description: string;
}

export interface ArchitectureComponent {
  id: string;
  name: string;
  type: 'gateway' | 'service' | 'database' | 'cache' | 'queue' | 'cdn' | 'lb' | 'stream' | 'storage' | 'search';
  description: string;
  responsibilities: string[];
  whyItExists: string;
  alternatives: string[];
  tradeoffs: string[];
  technology: string[];
}

export interface ScalingStrategy {
  type: 'horizontal' | 'vertical' | 'sharding' | 'replication' | 'geo-distribution' | 'partitioning';
  title: string;
  description: string;
  implementation: string;
}

export interface DatabaseDesign {
  type: 'SQL' | 'NoSQL' | 'Graph' | 'Time-Series' | 'Search';
  name: string;
  useCase: string;
  schema?: string;
  indexing: string[];
  queryOptimization: string[];
}

export interface CachingStrategy {
  layer: 'CDN' | 'Redis' | 'Memcached' | 'Local' | 'Edge';
  description: string;
  ttl: string;
  evictionPolicy: string;
  invalidationStrategy: string;
}

export interface DesignPattern {
  name: string;
  category: 'Creational' | 'Structural' | 'Behavioral' | 'Architectural';
  problem: string;
  solution: string;
  whyUsed: string;
  alternatives: string[];
  javaCode: string;
}

export interface APIEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  description: string;
  requestBody?: string;
  responseBody: string;
  statusCodes: { code: number; description: string }[];
  rateLimitPerMinute: number;
}

export interface SequenceDiagram {
  title: string;
  mermaidCode: string;
  description: string;
}

export interface ClassDiagram {
  title: string;
  mermaidCode: string;
  description: string;
}

export interface ERDiagram {
  title: string;
  mermaidCode: string;
  description: string;
}

export interface Algorithm {
  name: string;
  category: string;
  description: string;
  useCase: string;
  timeComplexity: string;
  spaceComplexity: string;
  pseudocode: string;
}

export interface InterviewQuestion {
  level: 'Junior' | 'Senior' | 'Staff' | 'Principal';
  category: 'HLD' | 'LLD' | 'Tradeoff' | 'Follow-up' | 'Behavioral';
  question: string;
  keyPoints: string[];
  expectedAnswer: string;
}

export interface HLDData {
  businessRequirements: Requirement[];
  functionalRequirements: Requirement[];
  nonFunctionalRequirements: Requirement[];
  capacityEstimation: CapacityEstimation;
  architectureComponents: ArchitectureComponent[];
  scalingStrategies: ScalingStrategy[];
  databaseDesign: DatabaseDesign[];
  cachingStrategy: CachingStrategy[];
  communicationPatterns: {
    type: 'Synchronous' | 'Asynchronous' | 'Event-Driven';
    description: string;
    useCases: string[];
  }[];
  reliability: {
    pattern: string;
    description: string;
    implementation: string;
  }[];
  security: {
    aspect: string;
    implementation: string;
  }[];
  architectureDiagram: string;
}

export interface LLDData {
  designPatterns: DesignPattern[];
  classDiagrams: ClassDiagram[];
  erDiagram: ERDiagram;
  apiDesign: APIEndpoint[];
  sequenceDiagrams: SequenceDiagram[];
  domainModel: string;
  dataFlow: { step: number; description: string; component: string }[];
}

export interface Platform {
  id: string;
  name: string;
  logo: string;
  tagline: string;
  category: Category;
  scale: string;
  difficulty: DifficultyLevel;
  mainTechnologies: string[];
  overview: string;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  hld: HLDData;
  lld: LLDData;
  algorithms: Algorithm[];
  interviewQuestions: InterviewQuestion[];
}
