/* AUTO-GENERATED FILE — DO NOT EDIT.
 * Built from the content in webapp/src/content/system-design by tools/build-system-design.mjs.
 * Regenerate with:  node tools/build-system-design.mjs
 */
import type { CatalogStats, ComponentMeta, ComponentUsage, ConceptMeta, SystemMeta } from "../../../lib/sd-types";

export const systemCatalog: SystemMeta[] = [
  {
    "slug": "youtube",
    "name": "YouTube",
    "tagline": "Global video upload, transcode, and streaming",
    "category": "media-social",
    "difficulty": 3,
    "concepts": [
      "adaptive-bitrate-streaming",
      "presigned-urls",
      "back-pressure",
      "caching",
      "sharding",
      "search-indexing",
      "change-data-capture"
    ],
    "counts": {
      "nodes": 16,
      "edges": 23,
      "flows": 3,
      "steps": 20,
      "apis": 8,
      "estimates": 5,
      "data": 5,
      "bottlenecks": 4
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Load balanc…",
        "API gateway",
        "Video",
        "Engagement",
        "Metadata DB"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Creators upload large video files that are transcoded into many resolutions and served worldwide through a CDN with adaptive bitrate streaming. Metadata, engagement and search run on separately scaled services, and almost every byte watched comes from an edge cache rather than the origin. Media & Social Advanced Adaptive bitrate streaming Pre-signed uploads Back-pressure & queues Caching Sharding (partitioning) Search indexing Change data capture Web client Mobile app CDN Load balancer API gateway Application service Event streaming Media transcoder Object storage Wide-column database In-memory cache Search engine ML / recommendations Web / TV app Video CDN Upload service Video service Engagement service Search service Transcode jobs Transcoding workers Video storage Metadata DB Hot metadata cache Search index Recommendations Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Elastic Load Balancing (ALB/NLB) Cloud Load Balancing Azure Load Balancer Application Gateway NGINX HAProxy Envoy Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar AWS Elemental MediaConvert Transcoder API FFmpeg on AKS FFmpeg GStreamer Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast"
  },
  {
    "slug": "netflix",
    "name": "Netflix",
    "tagline": "Global video streaming with microservices",
    "category": "media-social",
    "difficulty": 3,
    "concepts": [
      "adaptive-bitrate-streaming",
      "caching",
      "multi-region",
      "microservices",
      "event-driven",
      "sharding"
    ],
    "counts": {
      "nodes": 18,
      "edges": 23,
      "flows": 3,
      "steps": 17,
      "apis": 7,
      "estimates": 5,
      "data": 5,
      "bottlenecks": 5
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "TV / web app",
        "API gateway…",
        "Auth",
        "Playback",
        "Accounts DB"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Netflix splits into two worlds: a control plane of stateless microservices in the cloud that handles sign-in, browsing, recommendations and playback decisions, and a purpose-built CDN (Open Connect) that sits inside ISPs and serves the actual video bytes. Studio content is encoded once into hundreds of streams and pushed to edge caches before anyone presses play. Media & Social Advanced Adaptive bitrate streaming Caching Multi-region deployment Microservices Event-driven architecture Sharding (partitioning) Web client Mobile app CDN API gateway Identity & auth Application service ML / recommendations Event streaming Media transcoder Relational database Wide-column database In-memory cache Object storage Batch processing TV / web app Content partners Open Connect CDN API gateway (Zuul) Auth service Playback service Catalogue service Profile & history service Recommendations Event pipeline (Keystone) Encoding pipeline Accounts DB Catalogue DB Viewing history (Cassandra) EVCache Media storage Batch analytics Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Open Connect Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar AWS Elemental MediaConvert Transcoder API FFmpeg on AKS FFmpeg GStreamer Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon EMR AWS Glue Dataproc Azure Databricks Azure HDInsight Apache Spark Apache Hadoop"
  },
  {
    "slug": "instagram",
    "name": "Instagram",
    "tagline": "Photo/video sharing with social graph feeds",
    "category": "media-social",
    "difficulty": 2,
    "concepts": [
      "fan-out",
      "presigned-urls",
      "caching",
      "sharding",
      "id-generation",
      "event-driven",
      "read-replicas"
    ],
    "counts": {
      "nodes": 19,
      "edges": 26,
      "flows": 3,
      "steps": 23,
      "apis": 8,
      "estimates": 5,
      "data": 5,
      "bottlenecks": 4
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Load balanc…",
        "API gateway",
        "Post",
        "Feed",
        "Users, post…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Users upload photos straight to object storage, background workers create resized versions, and a fan-out service pushes each new post into followers' feeds. Celebrities are the exception — their posts are pulled in at read time so one upload doesn't trigger millions of writes. A CDN serves nearly every image. Media & Social Intermediate Fan-out (push vs pull feeds) Pre-signed uploads Caching Sharding (partitioning) Unique ID generation Event-driven architecture Read replicas Mobile app Web client CDN Load balancer API gateway Application service Serverless function Event streaming Object storage Relational database Wide-column database In-memory cache Search engine Push / SMS / email Web app Image CDN User & graph service Post service Feed service Fan-out workers Image processing Search service Notification service Post & activity events Media storage Users, posts & follows Likes & comments Feed cache Search index Push notifications Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Elastic Load Balancing (ALB/NLB) Cloud Load Balancing Azure Load Balancer Application Gateway NGINX HAProxy Envoy Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad AWS Lambda Cloud Run functions Azure Functions Knative OpenFaaS Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "twitter",
    "name": "Twitter / X",
    "tagline": "Short posts, follow graph and real-time home timelines",
    "category": "media-social",
    "difficulty": 3,
    "concepts": [
      "fan-out",
      "id-generation",
      "caching",
      "consistent-hashing",
      "event-driven",
      "search-indexing"
    ],
    "counts": {
      "nodes": 17,
      "edges": 22,
      "flows": 2,
      "steps": 16,
      "apis": 8,
      "estimates": 5,
      "data": 5,
      "bottlenecks": 4
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Load balanc…",
        "API gateway",
        "Tweet",
        "Timeline",
        "Tweet store"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Every tweet gets a time-sortable ID and is stored once, then a fan-out service copies its ID into each follower's cached home timeline so reading a timeline is a single lookup. Accounts with huge followings are handled the other way round: their tweets are merged in when a follower reads. A stream processor counts hashtags to surface trends. Media & Social Advanced Fan-out (push vs pull feeds) Unique ID generation Caching Consistent hashing Event-driven architecture Search indexing Mobile app Web client CDN Load balancer API gateway Application service Event streaming Stream processor Wide-column database Relational database In-memory cache Search engine Object storage Web app Media CDN Tweet service Timeline service User & graph service Fan-out service Search service Tweet events Trends Tweet store Users & follows Home timelines Search index Media storage Amazon CloudFront Cloud CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Elastic Load Balancing (ALB/NLB) Cloud Load Balancing Azure Load Balancer Application Gateway NGINX HAProxy Envoy Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph"
  },
  {
    "slug": "whatsapp",
    "name": "WhatsApp / Messenger",
    "tagline": "Billions of real-time messages per day",
    "category": "media-social",
    "difficulty": 2,
    "concepts": [
      "websockets",
      "consistent-hashing",
      "sharding",
      "presigned-urls",
      "idempotency",
      "multi-region"
    ],
    "counts": {
      "nodes": 14,
      "edges": 17,
      "flows": 2,
      "steps": 15,
      "apis": 6,
      "estimates": 5,
      "data": 5,
      "bottlenecks": 4
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Connection…",
        "Chat",
        "Session reg…",
        "Message sto…",
        "API"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "Each phone keeps one persistent WebSocket connection to a chat server. A session registry records which server each user is connected to, so a message can be stored, routed to the recipient's server over an internal bus and pushed down their socket in milliseconds. If the recipient is offline the message waits in the store and a push notification wakes their phone. Media & Social Intermediate WebSockets & real-time push Consistent hashing Sharding (partitioning) Pre-signed uploads Idempotency Multi-region deployment Mobile app Web client Load balancer Real-time connection gateway Application service Event streaming In-memory cache Wide-column database Relational database Object storage CDN Push / SMS / email Web / desktop Connection load balancer API load balancer Chat servers API service Offline notifier Message bus Session registry Message store Users & groups Media storage Media CDN Push notifications Elastic Load Balancing (ALB/NLB) Cloud Load Balancing Azure Load Balancer Application Gateway NGINX HAProxy Envoy API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon CloudFront Cloud CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "uber",
    "name": "Uber",
    "tagline": "Real-time ride matching at global scale",
    "category": "mobility",
    "difficulty": 3,
    "concepts": [
      "geospatial-indexing",
      "websockets",
      "distributed-locks",
      "idempotency",
      "event-driven",
      "multi-region"
    ],
    "counts": {
      "nodes": 17,
      "edges": 23,
      "flows": 3,
      "steps": 24,
      "apis": 8,
      "estimates": 5,
      "data": 5,
      "bottlenecks": 5
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "API gateway",
        "Trip",
        "Trips & acc…",
        "Trip & loca…",
        "Payment"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Every online driver streams a GPS point every few seconds into a geo index sharded by map cell. A ride request finds nearby drivers in that index, ranks them by real road ETA, and offers the trip to one driver at a time. A trip service runs the ride's state machine, a stream processor turns supply and demand into surge prices, and payment happens asynchronously when the trip ends. Mobility & Logistics Advanced Geospatial indexing WebSockets & real-time push Distributed locks & holds Idempotency Event-driven architecture Multi-region deployment Mobile app API gateway Real-time connection gateway Application service Maps & geospatial Event streaming Stream processor In-memory cache Relational database Time-series database Payment provider Push / SMS / email Rider app Driver app Real-time gateway Location service Matching / dispatch Trip service Pricing service Payment service Maps, routing & ETA Trip & location events Surge computation Geo index Trips & accounts Location history Push / SMS Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Location Service Google Maps Platform Azure Maps OpenStreetMap + OSRM PostGIS H3 Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon Timestream Bigtable Azure Data Explorer TimescaleDB InfluxDB Stripe Adyen Razorpay PayPal Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "amazon",
    "name": "Amazon",
    "tagline": "High-traffic e-commerce marketplace",
    "category": "commerce-fintech",
    "difficulty": 3,
    "concepts": [
      "saga",
      "idempotency",
      "distributed-locks",
      "caching",
      "search-indexing",
      "change-data-capture",
      "microservices",
      "horizontal-scaling"
    ],
    "counts": {
      "nodes": 23,
      "edges": 26,
      "flows": 3,
      "steps": 25,
      "apis": 7,
      "estimates": 5,
      "data": 5,
      "bottlenecks": 5
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Web storefr…",
        "API gateway",
        "Order",
        "Recommendat…",
        "Order events"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Browsing is served almost entirely from caches, a CDN and a search index fed from the catalogue. Checkout is the hard part: an order touches inventory, payment and shipping, each owned by a different service, so it runs as a saga — a sequence of local steps with compensating actions if anything fails — instead of one distributed transaction. Commerce & Fintech Advanced Saga pattern Idempotency Distributed locks & holds Caching Search indexing Change data capture Microservices Horizontal scaling Web client Mobile app CDN API gateway Application service Workflow orchestrator Event streaming ML / recommendations Key-value / document DB In-memory cache Search engine Relational database Object storage Payment provider Push / SMS / email Web storefront Search service Catalogue service Cart service Order service Inventory service Payment service Fulfilment service Checkout saga Order events Recommendations Product catalogue Product cache Search index Carts Orders Inventory Product images Email / SMS / push Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon DynamoDB Firestore Azure Cosmos DB MongoDB CouchDB Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Stripe Adyen Razorpay PayPal Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "payments",
    "name": "Payment gateway",
    "tagline": "Stripe-style card payments with an exactly-once ledger",
    "category": "commerce-fintech",
    "difficulty": 3,
    "concepts": [
      "idempotency",
      "ledger",
      "event-driven",
      "authentication",
      "sharding"
    ],
    "counts": {
      "nodes": 16,
      "edges": 17,
      "flows": 3,
      "steps": 18,
      "apis": 6,
      "estimates": 5,
      "data": 5,
      "bottlenecks": 5
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Merchant ba…",
        "Public API",
        "Idempotency…",
        "Payment",
        "Risk engine"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "Merchants call one API to charge a customer. Card numbers go straight from the browser into a locked-down vault and are replaced by tokens, so almost nothing else touches sensitive data. Each payment is recorded before anything external happens, checked for fraud, routed to an acquiring bank, and written to a double-entry ledger. Idempotency keys make every retry safe, and nightly reconciliation proves the books match the banks. Commerce & Fintech Advanced Idempotency Double-entry ledger Event-driven architecture Authentication & tokens Sharding (partitioning) Web client API gateway In-memory cache Application service ML / recommendations Secrets & keys Event streaming Batch processing Relational database Payment provider Merchant checkout page Merchant backend Public API Idempotency store Payment service Risk engine Processor router Card vault HSM / key management Ledger service Webhook dispatcher Payment events Reconciliation & settlement Transactions Ledger Acquirers & card networks Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast AWS Secrets Manager AWS KMS Secret Manager Cloud KMS Azure Key Vault OpenBao SOPS Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon EMR AWS Glue Dataproc Azure Databricks Azure HDInsight Apache Spark Apache Hadoop Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Stripe Adyen Razorpay PayPal"
  },
  {
    "slug": "url-shortener",
    "name": "URL shortener",
    "tagline": "Short links with billions of redirects",
    "category": "infrastructure",
    "difficulty": 1,
    "concepts": [
      "id-generation",
      "caching",
      "sharding",
      "leader-election",
      "rate-limiting"
    ],
    "counts": {
      "nodes": 12,
      "edges": 11,
      "flows": 2,
      "steps": 13,
      "apis": 4,
      "estimates": 5,
      "data": 3,
      "bottlenecks": 4
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Load balanc…",
        "Shortener",
        "Key generat…",
        "Hot links c…",
        "Range alloc…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4"
      ]
    },
    "keywords": "A key generation service hands out unique 7-character Base62 keys from pre-allocated ranges, so creating a link never needs a uniqueness check. Redirects are a single key lookup served mostly from cache (and even from the CDN edge), and click events flow asynchronously to analytics so the redirect path stays tiny. Building Blocks Beginner Unique ID generation Caching Sharding (partitioning) Leader election & coordination Rate limiting Web client CDN Load balancer Application service Coordination / config In-memory cache Key-value / document DB Event streaming Data warehouse / OLAP Serverless function Creator (app / API) Visitor's browser Edge cache Shortener service Key generation service Range allocator Hot links cache Link store Click events Click analytics Expiry cleanup Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Elastic Load Balancing (ALB/NLB) Cloud Load Balancing Azure Load Balancer Application Gateway NGINX HAProxy Envoy Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon DynamoDB Firestore Azure Cosmos DB MongoDB CouchDB Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino AWS Lambda Cloud Run functions Azure Functions Knative OpenFaaS"
  },
  {
    "slug": "rate-limiter",
    "name": "API rate limiter",
    "tagline": "Fair-use limits checked on every request in under a millisecond",
    "category": "infrastructure",
    "difficulty": 2,
    "concepts": [
      "rate-limiting",
      "consistent-hashing",
      "caching",
      "leader-election"
    ],
    "counts": {
      "nodes": 10,
      "edges": 9,
      "flows": 2,
      "steps": 9,
      "apis": 4,
      "estimates": 5,
      "data": 3,
      "bottlenecks": 5
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "API clients",
        "API gateway",
        "Rate limiter",
        "Backend APIs",
        "Counter sto…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4"
      ]
    },
    "keywords": "Every API request passes through a limiter at the gateway, which atomically updates a counter (or token bucket) for that client in a shared in-memory store and returns allow or deny. Rules live in a config database and are pushed out to every limiter instance, so changes apply in seconds without redeploys. If the counter store is down, the limiter fails open rather than taking the API down with it. Building Blocks Intermediate Rate limiting Consistent hashing Caching Leader election & coordination Web client API gateway Application service In-memory cache Relational database Coordination / config Observability API clients Admin console Rate limiter Counter store Backend APIs Rules service Rules DB Config distribution Metrics & alerts Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "typeahead",
    "name": "Search autocomplete",
    "tagline": "Suggestions on every keystroke in under 100 ms",
    "category": "infrastructure",
    "difficulty": 2,
    "concepts": [
      "prefix-trie",
      "caching",
      "sharding",
      "leader-election",
      "event-driven"
    ],
    "counts": {
      "nodes": 11,
      "edges": 13,
      "flows": 2,
      "steps": 13,
      "apis": 2,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "API gateway",
        "Suggestion",
        "Shard map",
        "Trie shards",
        "Trie builder"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Suggestions are precomputed: an offline job turns query logs into tries that store the top completions at every prefix, so answering a keystroke is a single lookup. Tries are sharded by prefix, hot prefixes sit in memory and even at the CDN edge, and a stream job boosts queries that are trending right now. Building Blocks Intermediate Tries & prefix search Caching Sharding (partitioning) Leader election & coordination Event-driven architecture Web client CDN API gateway Application service In-memory cache Key-value / document DB Coordination / config Event streaming Object storage Batch processing Stream processor Search box Edge cache Suggestion service Hot prefix cache Trie shards Shard map Query log Log archive Trie builder Trending detector Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon DynamoDB Firestore Azure Cosmos DB MongoDB CouchDB AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon EMR AWS Glue Dataproc Azure Databricks Azure HDInsight Apache Spark Apache Hadoop Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming"
  },
  {
    "slug": "web-crawler",
    "name": "Web crawler",
    "tagline": "Fetch billions of pages politely and without repeats",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "bloom-filter",
      "back-pressure",
      "consistent-hashing",
      "leader-election",
      "sharding"
    ],
    "counts": {
      "nodes": 12,
      "edges": 13,
      "flows": 1,
      "steps": 10,
      "apis": 3,
      "estimates": 4,
      "data": 4,
      "bottlenecks": 4
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Fetcher wor…",
        "Parser & li…",
        "URL frontier",
        "URL metadata",
        "Crawl sched…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "A URL frontier hands URLs to fetcher workers, one queue per host so no site is hammered. Fetched pages are stored, parsed for links, and new links are checked against a Bloom filter of everything already seen before going back into the frontier. Content fingerprints catch the same page under different URLs, and a scheduler re-queues pages when they're due for a recrawl. Building Blocks Advanced Bloom filters Back-pressure & queues Consistent hashing Leader election & coordination Sharding (partitioning) Application service Message queue Coordination / config In-memory cache External partner system Object storage Key-value / document DB Wide-column database Search engine Crawl scheduler URL frontier Fetcher workers Coordinator DNS & robots cache Websites Page store Parser & link extractor Seen-URL Bloom filter Content fingerprints URL metadata Search index Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SQS Amazon SNS Pub/Sub Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon DynamoDB Firestore Azure Cosmos DB MongoDB CouchDB Amazon Keyspaces Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch"
  },
  {
    "slug": "pastebin",
    "name": "Pastebin",
    "tagline": "Share text snippets by short link",
    "category": "infrastructure",
    "difficulty": 1,
    "concepts": [
      "id-generation",
      "caching",
      "sharding",
      "rate-limiting"
    ],
    "counts": {
      "nodes": 9,
      "edges": 10,
      "flows": 2,
      "steps": 11,
      "apis": 4,
      "estimates": 4,
      "data": 2,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Load balanc…",
        "Paste",
        "Paste conte…",
        "Paste metad…",
        "Expiry clea…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "A close cousin of the URL shortener, with bigger values. Paste text goes to object storage, a small metadata record holds the key, owner and expiry, and reads are served from a CDN and cache because popular pastes are read far more than they are written. Expired pastes are removed by a background job. Building Blocks Beginner Unique ID generation Caching Sharding (partitioning) Rate limiting Web client CDN Load balancer Application service In-memory cache Key-value / document DB Object storage Serverless function Browser / CLI Paste service Key generator Cache Paste metadata Paste content Expiry cleanup Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Elastic Load Balancing (ALB/NLB) Cloud Load Balancing Azure Load Balancer Application Gateway NGINX HAProxy Envoy Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon DynamoDB Firestore Azure Cosmos DB MongoDB CouchDB Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph AWS Lambda Cloud Run functions Azure Functions Knative OpenFaaS"
  },
  {
    "slug": "dropbox",
    "name": "Dropbox",
    "tagline": "File sync across every device",
    "category": "infrastructure",
    "difficulty": 2,
    "concepts": [
      "presigned-urls",
      "websockets",
      "sharding",
      "caching",
      "event-driven",
      "idempotency"
    ],
    "counts": {
      "nodes": 9,
      "edges": 11,
      "flows": 1,
      "steps": 10,
      "apis": 6,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 4
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Load balanc…",
        "Metadata",
        "Metadata…",
        "Change even…",
        "Notification"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "The sync client splits files into 4 MB blocks and fingerprints each one. Only blocks the server hasn't seen are uploaded, straight to object storage, so edits to big files and duplicate files cost almost nothing. A metadata service records each file version as a list of block hashes and appends it to a change journal; other devices are told 'something changed' over a long-lived connection and pull just the new blocks. Building Blocks Intermediate Pre-signed uploads WebSockets & real-time push Sharding (partitioning) Caching Event-driven architecture Idempotency Web client Mobile app Load balancer Application service Real-time connection gateway Relational database In-memory cache Object storage Event streaming Desktop sync client Metadata service Notification service Metadata & journal Metadata cache Block storage Change events Elastic Load Balancing (ALB/NLB) Cloud Load Balancing Azure Load Balancer Application Gateway NGINX HAProxy Envoy Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar"
  },
  {
    "slug": "google-maps",
    "name": "Google Maps",
    "tagline": "Map tiles, place search, routing and live traffic",
    "category": "mobility",
    "difficulty": 3,
    "concepts": [
      "geospatial-indexing",
      "caching",
      "sharding",
      "event-driven",
      "search-indexing"
    ],
    "counts": {
      "nodes": 14,
      "edges": 17,
      "flows": 3,
      "steps": 12,
      "apis": 5,
      "estimates": 5,
      "data": 4,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Mobile app",
        "API gateway",
        "Places & ge…",
        "Routing eng…",
        "ETA model"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "A map is mostly static: an offline pipeline renders the world into tiles at every zoom level, served from a CDN. Places are found through a geo-aware search index. Routing runs on a pre-processed road graph, with edge weights updated by live traffic computed from millions of anonymous phone GPS pings, and an ML model turns all of that into ETAs. Mobility & Logistics Advanced Geospatial indexing Caching Sharding (partitioning) Event-driven architecture Search indexing Mobile app Web client CDN API gateway Application service ML / recommendations Event streaming Stream processor In-memory cache Graph database Search engine Object storage Batch processing Web app Tile CDN Places & geocoding Routing engine ETA model GPS probe stream Traffic aggregation Live speeds Road graph Places index Tile storage Map data pipeline Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Neptune Spanner Graph Azure Cosmos DB for Apache Gremlin Neo4j JanusGraph Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon EMR AWS Glue Dataproc Azure Databricks Azure HDInsight Apache Spark Apache Hadoop"
  },
  {
    "slug": "websocket-scale",
    "name": "WebSockets at scale",
    "tagline": "Millions of live connections with Go on Kubernetes",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "websockets",
      "consistent-hashing",
      "back-pressure",
      "event-driven",
      "horizontal-scaling"
    ],
    "counts": {
      "nodes": 12,
      "edges": 13,
      "flows": 2,
      "steps": 11,
      "apis": 4,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 4
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "L4 load bal…",
        "Gateway pod…",
        "Connection…",
        "Pending eve…",
        "Fan-out rou…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "A reusable real-time layer: lightweight Go gateway pods hold millions of WebSocket connections behind an L4 load balancer. Backend services publish events to a durable bus; a router looks up which gateway pod each recipient is connected to and forwards the event over a per-pod pub/sub channel, which pushes it down the socket. Offline recipients' events are stored for when they reconnect. Building Blocks Advanced WebSockets & real-time push Consistent hashing Back-pressure & queues Event-driven architecture Horizontal scaling Mobile app Web client Load balancer Real-time connection gateway Identity & auth In-memory cache Application service Event streaming Message queue Key-value / document DB Observability Mobile clients Web clients L4 load balancer Gateway pods (Go) Token validation Connection registry Backend services Event bus Fan-out router Per-pod channels Pending events Metrics Elastic Load Balancing (ALB/NLB) Cloud Load Balancing Azure Load Balancer Application Gateway NGINX HAProxy Envoy API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SQS Amazon SNS Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon DynamoDB Firestore Azure Cosmos DB MongoDB CouchDB Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "webrtc",
    "name": "Video calling (WebRTC)",
    "tagline": "1:1 and group calls with signalling, TURN and SFUs",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "webrtc",
      "websockets",
      "multi-region",
      "horizontal-scaling"
    ],
    "counts": {
      "nodes": 11,
      "edges": 12,
      "flows": 2,
      "steps": 11,
      "apis": 4,
      "estimates": 4,
      "data": 2,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Caller (bro…",
        "Signalling",
        "Auth",
        "Room",
        "Room state"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "Servers never mix the video. A signalling service (over WebSockets) lets participants swap connection offers; most 1:1 calls then connect peer-to-peer, with TURN relays for the ones blocked by firewalls. Group calls send each participant's stream once to a Selective Forwarding Unit, which forwards it to everyone else, and can fork it to a recording pipeline. Building Blocks Advanced WebRTC calling WebSockets & real-time push Multi-region deployment Horizontal scaling Web client Mobile app Real-time connection gateway Identity & auth Application service In-memory cache WebRTC media server / TURN Object storage Observability Caller (browser) Callee (app) Signalling service Auth Room service Room state STUN / TURN relays SFU media servers (Go) Recording workers Recordings Call quality metrics API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Chime SDK Kinesis Video Streams WebRTC LiveKit / coturn on GKE Azure Communication Services LiveKit coturn mediasoup Janus Twilio Video Agora Daily Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "bookmyshow",
    "name": "BookMyShow",
    "tagline": "Movie and event tickets with live seat selection",
    "category": "bookings",
    "difficulty": 2,
    "concepts": [
      "distributed-locks",
      "idempotency",
      "caching",
      "back-pressure",
      "search-indexing"
    ],
    "counts": {
      "nodes": 16,
      "edges": 17,
      "flows": 1,
      "steps": 10,
      "apis": 5,
      "estimates": 4,
      "data": 4,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Mobile app",
        "API gateway",
        "Seat",
        "Booking",
        "Bookings…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Browsing shows is a cached, search-driven read path. The hard part is the seat map: when you pick seats they are held for a few minutes with a short-lived lock, so nobody else can take them while you pay. Payment confirms the booking in one database transaction; if you walk away, the hold expires and the seats return. For blockbuster openings a virtual waiting room meters people into the booking flow. Bookings & Marketplaces Intermediate Distributed locks & holds Idempotency Caching Back-pressure & queues Search indexing Web client Mobile app CDN Message queue API gateway Application service Search engine In-memory cache Relational database Payment provider External partner system Event streaming Push / SMS / email Web Virtual waiting room Catalogue service Search index Seat service Seat holds Booking service Bookings & seats Payment service Venue box office Booking events Tickets & alerts Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon SQS Amazon SNS Pub/Sub Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Stripe Adyen Razorpay PayPal Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon MSK Amazon Kinesis Data Streams Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "makemytrip",
    "name": "MakeMyTrip",
    "tagline": "Flights and hotels aggregated from many suppliers",
    "category": "bookings",
    "difficulty": 3,
    "concepts": [
      "saga",
      "caching",
      "idempotency",
      "back-pressure",
      "search-indexing"
    ],
    "counts": {
      "nodes": 14,
      "edges": 14,
      "flows": 2,
      "steps": 13,
      "apis": 5,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Web",
        "API gateway",
        "Search aggr…",
        "Booking",
        "Fare & rate…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4"
      ]
    },
    "keywords": "The platform owns little inventory: flights and hotels live in airline systems, GDSs and hotel channel managers. Searches fan out to these suppliers in parallel, and results are cached briefly because supplier calls are slow and expensive. Booking a trip is a saga — hold with the supplier, take payment, then ticket — with compensating cancellations if any step fails. Bookings & Marketplaces Advanced Saga pattern Caching Idempotency Back-pressure & queues Search indexing Web client Mobile app API gateway Application service In-memory cache Search engine External partner system Workflow orchestrator Relational database Payment provider Event streaming Push / SMS / email Web Search aggregator Fare & rate cache Hotel index Airlines, GDS, hotels Booking service Booking saga Bookings Payment service Booking events Itinerary & alerts Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Stripe Adyen Razorpay PayPal Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "airline",
    "name": "Airline reservations",
    "tagline": "Flights, seats, bookings and check-in for one airline",
    "category": "bookings",
    "difficulty": 2,
    "concepts": [
      "distributed-locks",
      "idempotency",
      "event-driven",
      "websockets"
    ],
    "counts": {
      "nodes": 16,
      "edges": 19,
      "flows": 2,
      "steps": 14,
      "apis": 5,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Website",
        "API gateway",
        "Reservation…",
        "Check-in…",
        "Bookings"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "The airline owns its inventory: every flight has a fixed number of seats per fare class. A booking decrements that count with an optimistic concurrency check, creates a passenger record (PNR), takes payment and issues a ticket. Operations events — delays, gate changes, cancellations — flow through an event stream to notify passengers and rebook them. Bookings & Marketplaces Intermediate Distributed locks & holds Idempotency Event-driven architecture WebSockets & real-time push Web client Mobile app External partner system API gateway Application service Relational database Payment provider Event streaming Real-time connection gateway Push / SMS / email Website Airport & agent apps GDS / travel agents Flights & inventory Reservations (PNR) Check-in & boarding Flight operations Inventory Bookings Payment service Ops & booking events Live status SMS, email, push Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Stripe Adyen Razorpay PayPal Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "airbnb",
    "name": "Airbnb",
    "tagline": "Search, book and message for vacation rentals",
    "category": "bookings",
    "difficulty": 3,
    "concepts": [
      "geospatial-indexing",
      "search-indexing",
      "distributed-locks",
      "idempotency",
      "caching",
      "presigned-urls"
    ],
    "counts": {
      "nodes": 17,
      "edges": 22,
      "flows": 2,
      "steps": 14,
      "apis": 5,
      "estimates": 4,
      "data": 4,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Guest web…",
        "API gateway",
        "Search",
        "Booking",
        "Availability"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Search combines a geo-aware index of listings with each listing's availability calendar, so results only show places free on your dates. Booking reserves those nights with a conditional write on the calendar, authorises payment, and pays the host after check-in. Guests and hosts message in real time, and photos are served from a CDN. Bookings & Marketplaces Advanced Geospatial indexing Search indexing Distributed locks & holds Idempotency Caching Pre-signed uploads Web client Mobile app CDN API gateway Application service Search engine ML / recommendations Payment provider Real-time connection gateway Relational database Object storage Event streaming Push / SMS / email Guest web / app Host app Photo CDN Search service Listing index Ranking & pricing models Listing service Availability service Booking service Payments & payouts Messaging Listings, calendars & reservations Photos Marketplace events Email & push Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Stripe Adyen Razorpay PayPal API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "nobroker",
    "name": "NoBroker",
    "tagline": "Broker-free property rentals and sales",
    "category": "bookings",
    "difficulty": 2,
    "concepts": [
      "search-indexing",
      "geospatial-indexing",
      "presigned-urls",
      "websockets",
      "event-driven"
    ],
    "counts": {
      "nodes": 16,
      "edges": 20,
      "flows": 2,
      "steps": 15,
      "apis": 5,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Owner app",
        "API gateway",
        "Listing",
        "Contacts…",
        "Listings, u…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Owners list properties with photos; listings are verified (automatically and by staff) before going live in a geo-search index. Tenants browse for free but unlock owners' contact details with a paid plan, then chat and schedule visits. Rent payments and add-on services run through the same payments platform. Bookings & Marketplaces Intermediate Search indexing Geospatial indexing Pre-signed uploads WebSockets & real-time push Event-driven architecture Mobile app Web client CDN API gateway Application service ML / recommendations Search engine Real-time connection gateway Payment provider Relational database Object storage Event streaming Push / SMS / email Tenant / buyer app Owner app Photo CDN Listing service Verification & fraud Search service Listing index Contacts & visits Chat Plans & payments Listings, users & plans Photos Listing events Push & SMS Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Stripe Adyen Razorpay PayPal Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "meeting-scheduler",
    "name": "Meeting scheduler",
    "tagline": "Find a time, book a room, invite everyone",
    "category": "bookings",
    "difficulty": 1,
    "concepts": [
      "distributed-locks",
      "caching",
      "event-driven",
      "idempotency"
    ],
    "counts": {
      "nodes": 12,
      "edges": 14,
      "flows": 1,
      "steps": 12,
      "apis": 5,
      "estimates": 4,
      "data": 4,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Web calendar",
        "API gateway",
        "Free/busy",
        "Calendar",
        "Free/busy c…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4"
      ]
    },
    "keywords": "Scheduling is mostly about free/busy: the system merges attendees' calendars (including external ones) into a cached view of busy intervals and finds common free slots. Booking claims the room with a conditional insert so two meetings can't take the same room and time, then sends invites. A scheduler fires reminders before each meeting. Bookings & Marketplaces Beginner Distributed locks & holds Caching Event-driven architecture Idempotency Web client Mobile app API gateway Application service In-memory cache Relational database External partner system Workflow orchestrator Event streaming Push / SMS / email Web calendar Calendar service Free/busy service Free/busy cache Room booking Events & rooms External calendars Reminder scheduler Calendar events Email & push Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "car-rental",
    "name": "Car rental",
    "tagline": "Reserve a car by class, pick up, drive, return",
    "category": "mobility",
    "difficulty": 2,
    "concepts": [
      "distributed-locks",
      "idempotency",
      "caching",
      "event-driven"
    ],
    "counts": {
      "nodes": 15,
      "edges": 16,
      "flows": 2,
      "steps": 16,
      "apis": 4,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Web",
        "API gateway",
        "Availabilit…",
        "Reservation",
        "Availabilit…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Customers reserve a car class at a branch for a date range, not a specific car. Availability is fleet size minus overlapping reservations, cached per branch and class. A reservation holds capacity with a conditional update and places a deposit hold on the card. At pickup a specific vehicle is assigned; telematics report mileage and fuel, and the final charge is captured on return. Mobility & Logistics Intermediate Distributed locks & holds Idempotency Caching Event-driven architecture Web client Mobile app API gateway Application service In-memory cache Relational database Payment provider Event streaming Push / SMS / email Web Branch counter app Vehicle telematics Availability search Availability cache Pricing Reservation service Fleet service Inventory, reservations & fleet Payment service Telematics stream Email & SMS Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Stripe Adyen Razorpay PayPal Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "zomato",
    "name": "Zomato / food delivery",
    "tagline": "Restaurant discovery, ordering and live delivery tracking",
    "category": "mobility",
    "difficulty": 3,
    "concepts": [
      "geospatial-indexing",
      "websockets",
      "event-driven",
      "idempotency",
      "caching",
      "search-indexing"
    ],
    "counts": {
      "nodes": 18,
      "edges": 19,
      "flows": 2,
      "steps": 16,
      "apis": 5,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Customer app",
        "API gateway",
        "Discovery",
        "Order",
        "Restaurant…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4"
      ]
    },
    "keywords": "Three apps meet in one order: the customer orders, the restaurant accepts and cooks, and a delivery partner picks up and drops off. Discovery is a geo search over restaurants that deliver to you. Once an order is paid and accepted, a dispatch service picks a nearby rider using a live geo index, timed so the rider arrives as the food is ready, and everyone watches progress on a live map. Mobility & Logistics Advanced Geospatial indexing WebSockets & real-time push Event-driven architecture Idempotency Caching Search indexing Mobile app Web client CDN API gateway Application service Search engine In-memory cache Relational database Payment provider Real-time connection gateway ML / recommendations Event streaming Push / SMS / email Customer app Restaurant app Rider app Discovery service Restaurant index Menu cache Order service Orders Payment service Dispatch service Real-time gateway Rider geo index ETA & prep-time models Order events Push & SMS Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Stripe Adyen Razorpay PayPal API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "urban-company",
    "name": "Urban Company",
    "tagline": "Book vetted professionals for home services",
    "category": "bookings",
    "difficulty": 2,
    "concepts": [
      "distributed-locks",
      "geospatial-indexing",
      "idempotency",
      "event-driven"
    ],
    "counts": {
      "nodes": 14,
      "edges": 15,
      "flows": 1,
      "steps": 11,
      "apis": 5,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "API gateway",
        "Booking",
        "Bookings…",
        "Booking eve…",
        "Assignment"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Customers book a service for a time slot, not a person. Slot availability is computed from the schedules of nearby professionals with the right skill. Picking a slot places a short hold, payment confirms it, and an assignment service then picks the best professional by distance, rating and workload. On the day, the professional checks in and out through their app, and payouts follow completion. Bookings & Marketplaces Intermediate Distributed locks & holds Geospatial indexing Idempotency Event-driven architecture Mobile app API gateway Application service In-memory cache Relational database Payment provider Event streaming Push / SMS / email Customer app Professional app Catalogue service Slot service Slot capacity & holds Booking service Assignment service Professional locations Bookings & schedules Payments & payouts Booking events Push & SMS Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Stripe Adyen Razorpay PayPal Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "porter",
    "name": "Porter / goods delivery",
    "tagline": "Book a truck or bike to move goods across the city",
    "category": "mobility",
    "difficulty": 2,
    "concepts": [
      "geospatial-indexing",
      "websockets",
      "event-driven",
      "idempotency"
    ],
    "counts": {
      "nodes": 16,
      "edges": 17,
      "flows": 1,
      "steps": 12,
      "apis": 5,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Customer app",
        "API gateway",
        "Pricing",
        "Order",
        "Maps & rout…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4"
      ]
    },
    "keywords": "Like ride-hailing, but for goods. The customer picks a vehicle type (bike, mini-truck, truck), pickup and drop points, and gets an upfront fare. Dispatch looks up nearby available drivers of that vehicle type in a geo index and offers the job. Trips include loading time, multiple stops and proof of delivery, and business customers can schedule orders in bulk. Mobility & Logistics Intermediate Geospatial indexing WebSockets & real-time push Event-driven architecture Idempotency Mobile app Web client API gateway Application service Maps & geospatial Real-time connection gateway In-memory cache Relational database Object storage Payment provider Event streaming Push / SMS / email Customer app Business portal Driver app Pricing Maps & routing Order service Dispatch Real-time gateway Driver geo index Orders Proof of delivery Payments & payouts Order events Push & SMS Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Location Service Google Maps Platform Azure Maps OpenStreetMap + OSRM PostGIS H3 API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Stripe Adyen Razorpay PayPal Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "driver-fleet",
    "name": "Driver booking & fleet management",
    "tagline": "Hire a driver for your car, and run fleets of drivers and vehicles",
    "category": "mobility",
    "difficulty": 2,
    "concepts": [
      "geospatial-indexing",
      "websockets",
      "event-driven",
      "sharding"
    ],
    "counts": {
      "nodes": 16,
      "edges": 19,
      "flows": 2,
      "steps": 13,
      "apis": 5,
      "estimates": 4,
      "data": 4,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Customer app",
        "API gateway",
        "Booking",
        "Driver mana…",
        "Drivers, bo…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Customers book a verified driver by the hour or trip for their own car; fleet operators manage many drivers and vehicles from a dashboard. A dispatch service matches bookings to nearby available drivers, a real-time tier tracks shifts and trips, telematics stream vehicle health, and a payroll pipeline turns completed trips into driver payouts. Mobility & Logistics Intermediate Geospatial indexing WebSockets & real-time push Event-driven architecture Sharding (partitioning) Mobile app Web client API gateway Application service Real-time connection gateway In-memory cache Object storage Relational database Event streaming Batch processing Data warehouse / OLAP Payment provider Push / SMS / email Customer app Driver app Fleet dashboard Booking service Dispatch Real-time gateway Driver geo index Driver management Driver documents Drivers, bookings & shifts Trip & telematics events Payroll & payouts Fleet analytics Push & SMS Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon EMR AWS Glue Dataproc Azure Databricks Azure HDInsight Apache Spark Apache Hadoop Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Stripe Adyen Razorpay PayPal Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "practo",
    "name": "Practo / teleconsultation",
    "tagline": "Find doctors, book appointments, consult over video",
    "category": "bookings",
    "difficulty": 2,
    "concepts": [
      "webrtc",
      "distributed-locks",
      "websockets",
      "idempotency",
      "search-indexing",
      "authentication"
    ],
    "counts": {
      "nodes": 17,
      "edges": 18,
      "flows": 2,
      "steps": 15,
      "apis": 5,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Patient app",
        "API gateway",
        "Identity",
        "Doctor sear…",
        "Doctor index"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "Patients search doctors by specialty and location, then book a slot from the doctor's calendar with a short hold while they pay. At the appointment time both join a video call set up through WebRTC signalling, with TURN relays for hard networks. Prescriptions and reports are stored as encrypted health records that only the patient and their doctors can access. Bookings & Marketplaces Intermediate WebRTC calling Distributed locks & holds WebSockets & real-time push Idempotency Search indexing Authentication & tokens Mobile app Web client API gateway Identity & auth Application service Search engine In-memory cache Relational database Payment provider Real-time connection gateway WebRTC media server / TURN Object storage Secrets & keys Push / SMS / email Patient app Doctor app Identity Doctor search Doctor index Appointment service Slot holds Appointments & slots Payment service Call signalling & chat TURN / media servers Records service Encrypted records Key management Reminders Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Stripe Adyen Razorpay PayPal API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon Chime SDK Kinesis Video Streams WebRTC LiveKit / coturn on GKE Azure Communication Services LiveKit coturn mediasoup Janus Twilio Video Agora Daily Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph AWS Secrets Manager AWS KMS Secret Manager Cloud KMS Azure Key Vault OpenBao SOPS Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "astrotalk",
    "name": "AstroTalk",
    "tagline": "Pay-per-minute chat and calls with astrologers",
    "category": "bookings",
    "difficulty": 2,
    "concepts": [
      "websockets",
      "ledger",
      "idempotency",
      "webrtc",
      "event-driven"
    ],
    "counts": {
      "nodes": 16,
      "edges": 20,
      "flows": 1,
      "steps": 12,
      "apis": 5,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "API gateway",
        "Session",
        "Wallet",
        "Session eve…",
        "Billing met…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Users top up a prepaid wallet and start chat, voice or video sessions with online astrologers, billed per minute. Before a session starts the system reserves enough balance for a few minutes; a metering service then deducts each minute in the ledger and ends the session when funds run out. Chats run over WebSockets, calls over WebRTC or a telephony partner, and birth-chart calculations are computed on demand. Bookings & Marketplaces Intermediate WebSockets & real-time push Double-entry ledger Idempotency WebRTC calling Event-driven architecture Mobile app API gateway Application service In-memory cache Relational database Real-time connection gateway WebRTC media server / TURN Serverless function Payment provider Event streaming Push / SMS / email User app Astrologer app Discovery Presence Session service Wallet service Billing meter Wallet ledger Chat gateway Calls (WebRTC / telephony) Chart computation Top-ups & payouts Session events Push Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon Chime SDK Kinesis Video Streams WebRTC LiveKit / coturn on GKE Azure Communication Services LiveKit coturn mediasoup Janus Twilio Video Agora Daily AWS Lambda Cloud Run functions Azure Functions Knative OpenFaaS Stripe Adyen Razorpay PayPal Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "quora",
    "name": "Quora",
    "tagline": "Questions, answers, votes and a personalised feed",
    "category": "media-social",
    "difficulty": 2,
    "concepts": [
      "fan-out",
      "search-indexing",
      "caching",
      "sharding",
      "event-driven"
    ],
    "counts": {
      "nodes": 16,
      "edges": 20,
      "flows": 2,
      "steps": 13,
      "apis": 5,
      "estimates": 4,
      "data": 4,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Web",
        "API gateway",
        "Q&A",
        "Vote",
        "Content eve…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "When someone asks a question, search first suggests similar existing questions to avoid duplicates. New questions and answers are stored in sharded relational tables, indexed for search, and fanned out to followers of the topic. Votes are counted in a fast cache and folded into a ranking model that orders answers and builds each reader's feed. Media & Social Intermediate Fan-out (push vs pull feeds) Search indexing Caching Sharding (partitioning) Event-driven architecture Web client Mobile app CDN API gateway Application service Search engine ML / recommendations Relational database Wide-column database In-memory cache Event streaming Push / SMS / email Web Q&A service Vote service Feed service Search service Question index Ranking models Questions, answers & follows Votes & activity Counters & feeds Content events Fan-out workers Notifications Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "linkedin",
    "name": "LinkedIn",
    "tagline": "Profiles, connections, feed, messaging and jobs",
    "category": "media-social",
    "difficulty": 3,
    "concepts": [
      "fan-out",
      "search-indexing",
      "sharding",
      "caching",
      "event-driven"
    ],
    "counts": {
      "nodes": 17,
      "edges": 21,
      "flows": 2,
      "steps": 11,
      "apis": 6,
      "estimates": 4,
      "data": 4,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Mobile app",
        "API gateway",
        "Profile",
        "Graph",
        "Activity ev…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "The professional graph is the core: connections live in a graph store that answers 'how am I connected to this person?' and powers 'People you may know'. Posts fan out to connections' feeds and are ranked by a model. Jobs are a separate search vertical matched to profiles, and messaging runs on a real-time tier. Media & Social Advanced Fan-out (push vs pull feeds) Search indexing Sharding (partitioning) Caching Event-driven architecture Web client Mobile app CDN API gateway Application service Graph database In-memory cache Search engine ML / recommendations Real-time connection gateway Relational database Wide-column database Event streaming Push / SMS / email Web Profile service Graph service Member graph Feed service Feed cache Jobs service People & jobs index Recommendations Messaging Profiles & jobs Posts Activity events Notifications Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Neptune Spanner Graph Azure Cosmos DB for Apache Gremlin Neo4j JanusGraph Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "bnpl",
    "name": "Buy now, pay later",
    "tagline": "Instant credit at checkout, repaid later",
    "category": "commerce-fintech",
    "difficulty": 3,
    "concepts": [
      "ledger",
      "idempotency",
      "event-driven",
      "saga",
      "authentication"
    ],
    "counts": {
      "nodes": 15,
      "edges": 16,
      "flows": 2,
      "steps": 12,
      "apis": 5,
      "estimates": 4,
      "data": 4,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Credit deci…",
        "Credit & lo…",
        "Ledger & cr…",
        "Credit even…",
        "Payments"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "At a merchant's checkout the shopper chooses 'pay later'. The platform makes a credit decision in about a second — using its own risk model, the user's limit and, for new users, a credit-bureau check — then pays the merchant and records a loan in a double-entry ledger. A scheduler collects repayments by auto-debit, applies late fees and hands overdue accounts to collections. Commerce & Fintech Advanced Double-entry ledger Idempotency Event-driven architecture Saga pattern Authentication & tokens Web client Mobile app API gateway Identity & auth Application service ML / recommendations External partner system Relational database Workflow orchestrator Payment provider Event streaming Push / SMS / email Data warehouse / OLAP Merchant checkout User app KYC & identity Credit decision Risk & fraud models Credit bureau Credit & loans Ledger & credit lines Repayment scheduler Payments Banks & payment rails Credit events SMS & push Risk analytics Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Stripe Adyen Razorpay PayPal Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino"
  },
  {
    "slug": "stock-brokerage",
    "name": "Stock brokerage",
    "tagline": "Live quotes, order placement and portfolios",
    "category": "commerce-fintech",
    "difficulty": 3,
    "concepts": [
      "websockets",
      "ledger",
      "idempotency",
      "event-driven",
      "back-pressure"
    ],
    "counts": {
      "nodes": 15,
      "edges": 18,
      "flows": 2,
      "steps": 15,
      "apis": 5,
      "estimates": 4,
      "data": 4,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "API gateway",
        "Order manag…",
        "Risk manage…",
        "Orders & tr…",
        "Funds & pos…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4"
      ]
    },
    "keywords": "Two very different flows share one platform. Market data streams from exchanges, is normalised, and is pushed to millions of screens over WebSockets. Orders go the other way: an order management system validates each one, a risk system checks margin and limits, and an exchange gateway sends it over FIX. Fills flow back to update positions and a funds ledger. Commerce & Fintech Advanced WebSockets & real-time push Double-entry ledger Idempotency Event-driven architecture Back-pressure & queues Mobile app Web client API gateway Application service External partner system Stream processor Event streaming In-memory cache Real-time connection gateway Relational database Push / SMS / email Trading app Web terminal Order management (OMS) Risk management (RMS) Exchange gateway Stock exchanges Market data ingest Market data stream Quote cache Streaming gateway Orders & trades Funds & positions Order & trade events Alerts Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "live-sports",
    "name": "Live sports scores",
    "tagline": "Real-time scores, commentary and alerts for millions",
    "category": "media-social",
    "difficulty": 2,
    "concepts": [
      "websockets",
      "event-driven",
      "caching",
      "back-pressure",
      "fan-out"
    ],
    "counts": {
      "nodes": 13,
      "edges": 13,
      "flows": 1,
      "steps": 9,
      "apis": 4,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Match event…",
        "Match state…",
        "Match state",
        "Play-by-play",
        "Scores API"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Official scorers and data partners send every ball, goal or point into an ingest service. Events flow through a stream where a processor updates the match state and statistics. The new score lands in a cache, is pushed over WebSockets to everyone watching, and triggers push notifications for big moments — while snapshots are cached at the CDN for everyone else. Media & Social Intermediate WebSockets & real-time push Event-driven architecture Caching Back-pressure & queues Fan-out (push vs pull feeds) Web client External partner system Mobile app CDN Application service Event streaming Stream processor In-memory cache Time-series database Real-time connection gateway Push / SMS / email Official scorer app Data partners Fan apps Web Ingest service Match event stream Match state processor Match state Play-by-play Scores API Live gateway Push alerts Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Timestream Bigtable Azure Data Explorer TimescaleDB InfluxDB API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct"
  },
  {
    "slug": "redis",
    "name": "Redis Cluster",
    "tagline": "Distributed in-memory data store",
    "category": "infrastructure",
    "difficulty": 2,
    "concepts": [
      "caching",
      "sharding",
      "consistent-hashing",
      "read-replicas",
      "leader-election"
    ],
    "counts": {
      "nodes": 10,
      "edges": 13,
      "flows": 2,
      "steps": 6,
      "apis": 4,
      "estimates": 4,
      "data": 3,
      "bottlenecks": 3
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Application…",
        "Cluster end…",
        "Primary A…",
        "Primary B…",
        "Failure det…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Redis Cluster splits the key space into 16,384 hash slots spread across several primary nodes, each with one or more replicas. Clients hash each key to its slot and talk to the owning primary directly, following MOVED redirects when slots migrate. Primaries replicate asynchronously to their replicas, and the nodes themselves detect failures over the cluster bus and vote to promote a replica — no external coordinator needed. Building Blocks Intermediate Caching Sharding (partitioning) Consistent hashing Read replicas Leader election & coordination Web client In-memory cache Observability Application client Cluster endpoint / smart client Failure detection (cluster bus) Primary A (slots 0–5460) Replica A Primary B (slots 5461–10922) Replica B Primary C (slots 10923–16383) Replica C Monitoring Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached ElastiCache cluster endpoint Memorystore cluster endpoint Azure Managed Redis endpoint Cluster-aware client / Envoy ElastiCache automatic failover Memorystore HA Azure Managed Redis HA Built-in cluster bus ElastiCache primary node Memorystore primary node Azure Managed Redis primary Redis primary ElastiCache replica Memorystore replica Azure Managed Redis replica Redis replica Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "notification-service",
    "name": "Notification service",
    "tagline": "Push, SMS and email fan-out with per-user preferences",
    "category": "infrastructure",
    "difficulty": 2,
    "concepts": [
      "fan-out",
      "event-driven",
      "idempotency",
      "rate-limiting",
      "back-pressure"
    ],
    "counts": {
      "nodes": 20,
      "edges": 22,
      "flows": 3,
      "steps": 19,
      "apis": 6,
      "estimates": 6,
      "data": 7,
      "bottlenecks": 5
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Accepted no…",
        "Fan-out wor…",
        "Push queue",
        "Email & SMS…",
        "Retry sched…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "One API accepts notification requests from every product service. Fan-out workers apply each user's channel preferences, then hand push, email/SMS and in-app messages to separate queues and workers so a slow or throttled provider never blocks the others. Idempotency keys make retries safe, and a durable receipt log tracks every attempt. Building Blocks Intermediate Fan-out (push vs pull feeds) Event-driven architecture Idempotency Rate limiting Back-pressure & queues Application service API gateway Object storage In-memory cache Event streaming Stream processor Message queue Push / SMS / email Wide-column database Workflow orchestrator Real-time connection gateway Mobile app Data warehouse / OLAP Product services Notification API Preference service Template store Dedupe store Accepted notifications Fan-out workers Push queue Email & SMS queue Push worker Email / SMS worker Push providers Email & SMS providers Delivery receipts Delivery state Retry scheduler In-app inbox Realtime gateway Mobile / web client Delivery analytics Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon SQS Amazon SNS Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct Amazon SNS / Pinpoint (push) Direct APNs / FCM Amazon SES / SNS SMS SendGrid / Twilio Postfix / SMTP + SMSC Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino"
  },
  {
    "slug": "job-scheduler",
    "name": "Distributed job scheduler",
    "tagline": "Cron, delayed jobs and at-least-once execution",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "leader-election",
      "idempotency",
      "back-pressure",
      "sharding",
      "event-driven"
    ],
    "counts": {
      "nodes": 17,
      "edges": 20,
      "flows": 3,
      "steps": 19,
      "apis": 6,
      "estimates": 5,
      "data": 7,
      "bottlenecks": 5
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Producer se…",
        "Scheduler A…",
        "Job definit…",
        "Due index",
        "Dispatcher"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Millions of cron and delayed jobs share one durable definition store and a sharded due index. An elected dispatcher turns due jobs into runs and pushes them onto priority queues; workers claim each run with a lease and fencing token, execute idempotent handlers and report events. Expired leases are re-queued, and exhausted retries land in a dead-letter queue. Building Blocks Advanced Leader election & coordination Idempotency Back-pressure & queues Sharding (partitioning) Event-driven architecture Application service Web client API gateway Relational database In-memory cache Coordination / config Message queue Wide-column database Object storage Event streaming Data warehouse / OLAP Observability Producer services Ops dashboard Scheduler API Job definitions Due index Dispatcher leader Dispatcher Ready queue Worker fleet Lease store Worker registry Run history Payload store Dead-letter queue Run events Job analytics Metrics & alerting Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul Amazon SQS Amazon SNS Pub/Sub Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon MSK Amazon Kinesis Data Streams Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "collaborative-editor",
    "name": "Collaborative document editing",
    "tagline": "Real-time co-editing with conflict-free merges",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "websockets",
      "event-driven",
      "idempotency",
      "distributed-locks",
      "multi-region"
    ],
    "counts": {
      "nodes": 16,
      "edges": 20,
      "flows": 3,
      "steps": 14,
      "apis": 6,
      "estimates": 5,
      "data": 6,
      "bottlenecks": 5
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Editor clie…",
        "Document API",
        "Snapshot st…",
        "History & v…",
        "Snapshot wo…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Editors apply changes locally and stream operations over a WebSocket, so typing never waits for the network. A sequencer assigns each document a total order, persists the operation log and updates hot in-memory state; fan-out workers broadcast accepted ops to every editor. CRDT operations converge regardless of order, snapshots compact the log, and presence is ephemeral. Building Blocks Advanced WebSockets & real-time push Event-driven architecture Idempotency Distributed locks & holds Multi-region deployment Web client Real-time connection gateway In-memory cache API gateway Identity & auth Relational database Coordination / config Application service Event streaming Stream processor Workflow orchestrator Object storage Wide-column database Data warehouse / OLAP Observability Editor client WebSocket gateway Presence store Document API Auth & permissions Document metadata Document ownership Sequencer Hot document state Operation log Fan-out workers Snapshot worker Snapshot store History & versions Usage analytics Metrics & tracing API Gateway WebSocket APIs AWS AppSync Self-hosted on GKE Azure Web PubSub Azure SignalR Service Socket.IO Centrifugo Ably Pusher Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "drive-photos",
    "name": "Drive & Photos",
    "tagline": "File and photo storage with sync, previews and sharing",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "presigned-urls",
      "caching",
      "sharding",
      "search-indexing",
      "multi-region"
    ],
    "counts": {
      "nodes": 18,
      "edges": 24,
      "flows": 3,
      "steps": 17,
      "apis": 7,
      "estimates": 6,
      "data": 7,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Client apps",
        "File API",
        "Metadata",
        "Upload",
        "Change feed"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Metadata lives in a sharded store while file bytes go straight from the client into durable object storage through short-lived signed URLs. Uploads are resumable and content-addressed so identical files are stored once. A per-user change feed keeps every device in sync, while asynchronous workers generate thumbnails, read EXIF and feed the search and photo-ML indexes. Building Blocks Advanced Pre-signed uploads Caching Sharding (partitioning) Search indexing Multi-region deployment Mobile app CDN API gateway Identity & auth Application service Wide-column database Object storage In-memory cache Event streaming Stream processor Push / SMS / email Search engine ML / recommendations Data warehouse / OLAP Observability Client apps Download CDN File API Auth & permissions Metadata service Metadata store Upload service Blob store Dedupe index Change feed Sync workers Push notifications Media workers Preview store Search index Photo ML Usage analytics Metrics & tracing Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "web-search",
    "name": "Web search engine",
    "tagline": "Crawl, index and rank the web",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "search-indexing",
      "sharding",
      "caching",
      "fan-out",
      "bloom-filter"
    ],
    "counts": {
      "nodes": 17,
      "edges": 23,
      "flows": 3,
      "steps": 16,
      "apis": 5,
      "estimates": 6,
      "data": 7,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Raw page st…",
        "Parse & ext…",
        "Document st…",
        "Link graph",
        "Ranker"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "A polite crawler walks a priority frontier, stores raw pages and extracts text, links and anchors. Index builders turn parsed documents into sharded inverted-index segments while a quality model keeps spam out. At query time the API checks a cache, fans out to index shards, ranks the candidates with textual and link signals, and blends the final page in milliseconds. Building Blocks Advanced Search indexing Sharding (partitioning) Caching Fan-out (push vs pull feeds) Bloom filters Web client API gateway In-memory cache Search engine Application service Message queue Object storage Stream processor Wide-column database Graph database ML / recommendations Data warehouse / OLAP Observability Browser / app Query service Query cache Index shards Ranker Autocomplete Suggestion trie Crawler fleet URL frontier Raw page store Parse & extract Document store Link graph Spam & quality scorer Index builder Query analytics Metrics & tracing Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SQS Amazon SNS Pub/Sub Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon Neptune Spanner Graph Azure Cosmos DB for Apache Gremlin Neo4j JanusGraph Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "proximity-service",
    "name": "Proximity service",
    "tagline": "Find nearby places, drivers or stores",
    "category": "infrastructure",
    "difficulty": 2,
    "concepts": [
      "geospatial-indexing",
      "sharding",
      "caching",
      "read-replicas",
      "rate-limiting"
    ],
    "counts": {
      "nodes": 15,
      "edges": 20,
      "flows": 3,
      "steps": 17,
      "apis": 6,
      "estimates": 6,
      "data": 7,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Mobile / we…",
        "Places API",
        "Place",
        "Review",
        "Place & rev…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Places are stored with their coordinates and hashed into geohash cells. A nearby query turns the radius into a handful of cells, reads in-memory posting lists of place ids, then hydrates details and ratings from the place store. Updates flow through a change stream so the geo index converges without blocking writes, and popular cell+category queries are cached. Building Blocks Intermediate Geospatial indexing Sharding (partitioning) Caching Read replicas Rate limiting Mobile app API gateway In-memory cache Application service Wide-column database Event streaming Stream processor Search engine Data warehouse / OLAP Observability Mobile / web app Places API Query cache Geo service Geo index Place service Place store Review service Review store Rating aggregates Place & review events Geo indexer Place search Search analytics Metrics & tracing Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "ad-click-aggregator",
    "name": "Ad click aggregator",
    "tagline": "Billions of events into exactly-once metrics",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "event-driven",
      "idempotency",
      "back-pressure",
      "sharding",
      "change-data-capture"
    ],
    "counts": {
      "nodes": 17,
      "edges": 18,
      "flows": 3,
      "steps": 15,
      "apis": 6,
      "estimates": 6,
      "data": 7,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Event colle…",
        "Click stream",
        "Windowed ag…",
        "Batch recon…",
        "Metrics OLAP"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Ad servers stream impressions and clicks into a durable partitioned log. A dedupe check and a fraud filter run before windowed aggregation, which keeps per-ad state in checkpoints and writes 1-minute aggregates to a columnar OLAP store. Dashboards read pre-aggregated rows through a cache, while a batch job replays the raw log to correct late or missed windows and finalises billing. Building Blocks Advanced Event-driven architecture Idempotency Back-pressure & queues Sharding (partitioning) Change data capture Application service API gateway Event streaming In-memory cache ML / recommendations Stream processor Wide-column database Data warehouse / OLAP Web client Batch processing Workflow orchestrator Relational database Message queue Observability Ad servers & SDKs Event collector Click stream Dedupe store Fraud filter Windowed aggregator Aggregator state Metrics OLAP Dashboard cache Metrics API Advertiser dashboard Batch reconciler Billing exporter Billing ledger Dead-letter queue Campaign metadata Metrics & alerting Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Amazon EMR AWS Glue Dataproc Azure Databricks Azure HDInsight Apache Spark Apache Hadoop AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon SQS Amazon SNS Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "message-broker",
    "name": "Message broker internals",
    "tagline": "Partitions, replication and consumer groups",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "event-driven",
      "sharding",
      "leader-election",
      "back-pressure",
      "idempotency"
    ],
    "counts": {
      "nodes": 13,
      "edges": 16,
      "flows": 3,
      "steps": 11,
      "apis": 7,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Producers",
        "Broker A (l…",
        "Broker B (r…",
        "Broker C",
        "Controller…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "A topic is split into partitions, each an append-only log replicated across brokers. Producers batch records and choose a partition by key, while the leader of each partition appends to a segment and followers pull the same bytes. Consumers join a group, get an assignment from the coordinator, fetch from partition leaders and commit offsets. A controller quorum owns metadata and promotes replicas when a broker dies. Building Blocks Advanced Event-driven architecture Sharding (partitioning) Leader election & coordination Back-pressure & queues Idempotency Application service Event streaming Coordination / config Object storage In-memory cache Web client Observability Producers Consumers Broker A (leader p0) Broker B (replica p0) Broker C Controller quorum Group coordinator Offset store Partition log (segments) Offset index Admin console Schema registry Monitoring Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "agentic-swe-platform",
    "name": "Agentic software engineering",
    "tagline": "A multi-agent platform that fixes issues and opens PRs",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "idempotency",
      "event-driven",
      "back-pressure",
      "distributed-locks"
    ],
    "counts": {
      "nodes": 17,
      "edges": 21,
      "flows": 3,
      "steps": 19,
      "apis": 7,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Task queue",
        "Durable orc…",
        "Sandbox man…",
        "Run event l…",
        "Agent worke…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "A task arrives from GitHub, Slack or Jira and is parked in a durable orchestrator. Planner, coder, tester and reviewer workers take turns inside disposable Firecracker MicroVMs, calling an LLM router and a hybrid code index. Every prompt, tool call and diff is appended to a run event log, so a crashed worker can replay and a human can inspect or fork any step before a PR is opened. Building Blocks Advanced Idempotency Event-driven architecture Back-pressure & queues Distributed locks & holds Application service External partner system API gateway Identity & auth Message queue Workflow orchestrator Serverless function Search engine Object storage Event streaming Data warehouse / OLAP Secrets & keys GitHub / Slack / UI Git provider Task API Auth & policy Task queue Durable orchestrator Agent workers Sandbox manager Firecracker MicroVMs Egress proxy LLM router Code index Repo cache Run event log Trace artifacts Audit & analytics Secret vault Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon SQS Amazon SNS Pub/Sub Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow AWS Lambda Cloud Run functions Azure Functions Knative OpenFaaS Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon MSK Amazon Kinesis Data Streams Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino AWS Secrets Manager AWS KMS Secret Manager Cloud KMS Azure Key Vault OpenBao SOPS"
  },
  {
    "slug": "deep-research",
    "name": "Deep research copilot",
    "tagline": "Multi-source research with verified citations",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "fan-out",
      "caching",
      "rate-limiting",
      "event-driven"
    ],
    "counts": {
      "nodes": 16,
      "edges": 21,
      "flows": 3,
      "steps": 15,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Research API",
        "Lead resear…",
        "Enterprise…",
        "SQL / BI wo…",
        "MinHash ded…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "A lead agent decomposes a question into sub-questions, then fans out to web search, enterprise RAG and read-only SQL warehouses. Results are deduplicated with MinHash, claims are extracted with verbatim quotes and checked by an NLI verifier, and the report synthesizer only ever sees verified claim ids, so it cannot invent a URL. Progress streams to the client over SSE. Building Blocks Advanced Fan-out (push vs pull feeds) Caching Rate limiting Event-driven architecture Web client API gateway Identity & auth Application service External partner system Search engine Data warehouse / OLAP Stream processor In-memory cache Object storage Event streaming Client (SSE) Research API RBAC / ACL Lead research agent Web search Page fetcher Enterprise RAG SQL / BI worker MinHash deduper Claim + NLI verifier Report synthesizer LLM router Research cache Report store Progress events Research analytics Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar"
  },
  {
    "slug": "support-agent",
    "name": "Autonomous support agent",
    "tagline": "Tier-2 triage and remediation with human approval",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "idempotency",
      "microservices",
      "authentication",
      "saga"
    ],
    "counts": {
      "nodes": 13,
      "edges": 13,
      "flows": 3,
      "steps": 13,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "PII redacti…",
        "Support age…",
        "Knowledge b…",
        "OPA policy…",
        "Idempotent…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "Tickets arrive from the help desk, are stripped of PII, and are handled by an agent that reads the knowledge base, runs read-only diagnostics and proposes an action. A policy engine outside the model assigns a risk tier: safe actions execute through an idempotent tool gateway, risky ones wait for a human. Every action carries a deterministic idempotency key and an audit row. Building Blocks Advanced Idempotency Microservices Authentication & tokens Saga pattern External partner system Application service Search engine Identity & auth API gateway Workflow orchestrator Web client Relational database Event streaming In-memory cache Zendesk / Intercom PII redaction proxy Support agent Knowledge base OPA policy engine Idempotent tool gateway Billing / Auth / CRM HITL approval queue Support console LLM router Action ledger Audit stream Answer cache Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached"
  },
  {
    "slug": "trade-reconciliation",
    "name": "Trade reconciliation agent",
    "tagline": "Find breaks, investigate them, propose a journal entry",
    "category": "commerce-fintech",
    "difficulty": 3,
    "concepts": [
      "ledger",
      "idempotency",
      "change-data-capture",
      "event-driven"
    ],
    "counts": {
      "nodes": 13,
      "edges": 14,
      "flows": 3,
      "steps": 12,
      "apis": 6,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Break queue",
        "Investigati…",
        "Document pa…",
        "Controller…",
        "Journal pos…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "End-of-day settlement feeds and the internal ledger are compared deterministically; any quantity, price, FX or fee mismatch becomes a break. An investigation agent then reads custodian PDFs and broker emails, queries a read-only sandbox with bounded SQL, and proposes a root cause plus a balanced journal entry. A controller approves before anything is posted, and every tool call lands in a WORM audit log. Commerce & Fintech Advanced Double-entry ledger Idempotency Change data capture Event-driven architecture Event streaming Batch processing Wide-column database Message queue Application service Stream processor Serverless function Relational database Web client Workflow orchestrator Push / SMS / email Object storage Trade & settlement feeds Deterministic recon engine Internal ledger Break queue Investigation agent Document parser Read-only sandbox LLM gateway Break metadata Controller sign-off Journal posting Ops email Immutable audit log Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon EMR AWS Glue Dataproc Azure Databricks Azure HDInsight Apache Spark Apache Hadoop Amazon Keyspaces Amazon DynamoDB Bigtable Azure Cosmos DB for Apache Cassandra Apache Cassandra ScyllaDB HBase Amazon SQS Amazon SNS Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming AWS Lambda Cloud Run functions Azure Functions Knative OpenFaaS Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph"
  },
  {
    "slug": "sre-incident-agent",
    "name": "SRE incident agent",
    "tagline": "Triage alert storms and run safe runbooks",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "leader-election",
      "distributed-locks",
      "back-pressure",
      "event-driven"
    ],
    "counts": {
      "nodes": 15,
      "edges": 16,
      "flows": 2,
      "steps": 13,
      "apis": 5,
      "estimates": 5,
      "data": 6,
      "bottlenecks": 5
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "SRE orchest…",
        "SRE agent",
        "Safe runboo…",
        "RCA ticket…",
        "Slack war r…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Alerts from PagerDuty and Alertmanager are deduplicated by topology into a few real incidents. An orchestrator gathers metrics, logs, traces and recent deploys, then proposes a root cause and a runbook. Execution is gated by policy, a server-side dry run and a per-action cooldown; anything that would delete storage or touch IAM stops for a human. Building Blocks Advanced Leader election & coordination Distributed locks & holds Back-pressure & queues Event-driven architecture Event streaming Stream processor Workflow orchestrator Application service Time-series database Search engine Observability External partner system In-memory cache Identity & auth Alertmanager / PagerDuty Topology deduplicator SRE orchestrator SRE agent Prometheus / Thanos Loki / OpenSearch Jaeger GitHub deployments Safe runbook executor Kubernetes API Cooldown locks Slack war room RCA ticket drafter Break-glass policy Action audit Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Timestream Bigtable Azure Data Explorer TimescaleDB InfluxDB Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Loki Datadog New Relic Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk"
  },
  {
    "slug": "browser-rpa-agent",
    "name": "Browser RPA agent",
    "tagline": "Automate legacy portals with a human handoff",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "webrtc",
      "authentication",
      "idempotency"
    ],
    "counts": {
      "nodes": 11,
      "edges": 12,
      "flows": 2,
      "steps": 9,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Job schedul…",
        "Chromium po…",
        "Set-of-mark…",
        "noVNC / Web…",
        "Operator co…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "A pool of isolated Chromium sessions drives portals that have no API. Each step fuses a simplified accessibility tree with a redacted screenshot marked with numbered boxes, and the VLM returns a structured action (click mark 14, type a vault reference). Secrets are resolved inside the worker, never shown to the model, and CAPTCHA or MFA pauses the job for a live operator over a streamed browser. Building Blocks Advanced WebRTC calling Authentication & tokens Idempotency Workflow orchestrator Application service ML / recommendations Secrets & keys WebRTC media server / TURN Web client Object storage Event streaming Identity & auth Relational database Job scheduler Chromium pool Set-of-marks injector VLM + DOM fusion Credential vault noVNC / WebRTC handoff Operator console Screenshot store Action log Job policy Job store AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast AWS Secrets Manager AWS KMS Secret Manager Cloud KMS Azure Key Vault OpenBao SOPS Amazon Chime SDK Kinesis Video Streams WebRTC LiveKit / coturn on GKE Azure Communication Services LiveKit coturn mediasoup Janus Twilio Video Agora Daily Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB"
  },
  {
    "slug": "procurement-negotiator",
    "name": "Procurement negotiator",
    "tagline": "Multi-round vendor negotiation with hard price guardrails",
    "category": "commerce-fintech",
    "difficulty": 3,
    "concepts": [
      "saga",
      "idempotency",
      "event-driven"
    ],
    "counts": {
      "nodes": 12,
      "edges": 15,
      "flows": 3,
      "steps": 12,
      "apis": 6,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "ERP",
        "Negotiation…",
        "Privileged…",
        "Email gatew…",
        "Quarantined…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "An ERP reorder threshold starts a durable negotiation workflow. A quarantined extractor with no tools turns vendor emails and PDFs into strict JSON quotes, and a privileged buyer agent works only on that sanitised JSON. A deterministic optimizer computes landed cost, and a guardrail outside the model refuses any PO above the approved ceiling or to an unapproved vendor. Commerce & Fintech Advanced Saga pattern Idempotency Event-driven architecture Relational database Workflow orchestrator Application service ML / recommendations Push / SMS / email External partner system Coordination / config Event streaming ERP Negotiation workflow Privileged buyer agent Quarantined extractor Email gateway Vendor portal Landed-cost optimizer Human approval Purchase orders Price guardrails LLM gateway Audit stream Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon SNS mobile push Amazon SES Firebase Cloud Messaging Azure Notification Hubs Azure Communication Services ntfy Postal Twilio SendGrid APNs / FCM direct Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar"
  },
  {
    "slug": "agent-harness-runtime",
    "name": "Agent harness runtime",
    "tagline": "Durable execution, replay and fork for agent loops",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "event-driven",
      "idempotency",
      "back-pressure",
      "change-data-capture"
    ],
    "counts": {
      "nodes": 12,
      "edges": 15,
      "flows": 3,
      "steps": 10,
      "apis": 7,
      "estimates": 5,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Replay / fo…",
        "Stateless w…",
        "Event store",
        "HITL approv…",
        "Harness API"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "The harness is an event-sourced runtime for agent loops. Every LLM call and tool result is appended to an immutable log; workers are stateless and rebuild state from that log. A run can pause for hours waiting for a human, then resume on another worker, replay deterministically, or fork from step N with edited context. Side effects are guarded by idempotency keys stored alongside the events. Building Blocks Advanced Event-driven architecture Idempotency Back-pressure & queues Change data capture Application service API gateway Event streaming Observability Workflow orchestrator Object storage Relational database In-memory cache Client SDK Harness API Event store Stateless workers LLM router Tool proxy OTel sink Replay / fork HITL approvals Run artifacts Run metadata Prompt cache Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached"
  },
  {
    "slug": "mcp-gateway",
    "name": "MCP tool gateway",
    "tagline": "One endpoint for hundreds of agent tools",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "authentication",
      "caching",
      "rate-limiting",
      "microservices"
    ],
    "counts": {
      "nodes": 9,
      "edges": 11,
      "flows": 2,
      "steps": 10,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Agent harne…",
        "MCP gateway",
        "OAuth STS b…",
        "Schema & PI…",
        "MCP server…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Hundreds of MCP servers are federated behind one gateway. Instead of attaching every tool schema to every prompt, the gateway exposes a single search_tools meta-tool: it filters by the caller's RBAC scopes, runs hybrid BM25 + dense search, and binds only the top few schemas for the next turn. Token exchange, schema validation and caching happen at the proxy, never in the model. Building Blocks Advanced Authentication & tokens Caching Rate limiting Microservices Application service API gateway Search engine Identity & auth WAF / DDoS protection Relational database In-memory cache Event streaming Agent harness MCP gateway Hybrid tool index OAuth STS broker Schema & PII firewall MCP server fleet Tool registry Read cache Invocation audit Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk AWS WAF AWS Shield Cloud Armor Azure Web Application Firewall Azure DDoS Protection ModSecurity Coraza Cloudflare WAF Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar"
  },
  {
    "slug": "agent-evalops",
    "name": "Agent EvalOps",
    "tagline": "Regression-test agent outcomes and trajectories",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "back-pressure",
      "event-driven",
      "sharding"
    ],
    "counts": {
      "nodes": 12,
      "edges": 13,
      "flows": 2,
      "steps": 9,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Determinist…",
        "Harness und…",
        "Tiered grad…",
        "Eval results",
        "Stats engine"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Every PR that changes a prompt, model, tool or harness reruns a golden task suite in deterministic mock environments. Graders are tiered: deterministic state diffs first, then trajectory metrics (tool precision, steps, cost), then a pairwise LLM judge with swapped A/B ordering. A stats engine decides whether the difference is real and the merge gate blocks regressions instead of noisy wins. Building Blocks Advanced Back-pressure & queues Event-driven architecture Sharding (partitioning) External partner system Workflow orchestrator Message queue Application service Serverless function ML / recommendations API gateway Data warehouse / OLAP Object storage GitHub PR Eval orchestrator Eval queue Deterministic mock env Eval sandboxes Harness under test Tiered graders Pairwise LLM judge Stats engine PR diff gate Eval results Trajectory artifacts Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems AWS Step Functions Amazon MWAA Workflows Cloud Composer Durable Functions Logic Apps Temporal Apache Airflow Amazon SQS Amazon SNS Pub/Sub Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad AWS Lambda Cloud Run functions Azure Functions Knative OpenFaaS Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph"
  },
  {
    "slug": "llm-router",
    "name": "LLM router",
    "tagline": "One proxy across providers with a semantic cache",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "caching",
      "back-pressure",
      "rate-limiting",
      "multi-region"
    ],
    "counts": {
      "nodes": 12,
      "edges": 13,
      "flows": 2,
      "steps": 9,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Client / ha…",
        "LLM gateway",
        "Circuit bre…",
        "Provider ad…",
        "Health metr…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "A single OpenAI-compatible gateway fronts OpenAI, Anthropic, Gemini and self-hosted vLLM. A complexity classifier sends easy calls to a cheap model, a tenant-isolated semantic cache absorbs repeats, and per-provider EWMA health scores drive circuit breakers and hedging. Every call records tokens and cost without logging prompts. Building Blocks Advanced Caching Back-pressure & queues Rate limiting Multi-region deployment Application service API gateway In-memory cache ML / recommendations Coordination / config Time-series database External partner system Event streaming Client / harness LLM gateway Semantic cache Complexity classifier Circuit breakers Health metrics Provider adapters OpenAI Anthropic Gemini Self-hosted vLLM Usage log Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul Amazon Timestream Bigtable Azure Data Explorer TimescaleDB InfluxDB Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar"
  },
  {
    "slug": "agent-observability",
    "name": "Agent observability",
    "tagline": "Traces, tokens and cost attribution for every agent run",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "event-driven",
      "sharding",
      "caching"
    ],
    "counts": {
      "nodes": 10,
      "edges": 10,
      "flows": 3,
      "steps": 8,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "OTel collec…",
        "Kafka",
        "ClickHouse…",
        "S3 Parquet…",
        "Cost attrib…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4"
      ]
    },
    "keywords": "The OTel GenAI SDK emits spans for model calls, tool calls and sub-agents. A collector scrubs PII, Kafka buffers the stream, and ClickHouse stores the spans while large prompts and completions go to Parquet in object storage. A cost service joins spans with effective-dated price tables so every tenant, feature and model line is attributable to the cent. Building Blocks Advanced Event-driven architecture Sharding (partitioning) Caching Application service Stream processor Event streaming Data warehouse / OLAP Object storage Relational database API gateway Web client Observability OTel GenAI SDK OTel collector Kafka ClickHouse spans S3 Parquet payloads Model price table Cost attribution Trace query API Dashboards Alerting Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Redshift Amazon Athena BigQuery Microsoft Fabric Azure Synapse Analytics ClickHouse Apache Druid Trino Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  },
  {
    "slug": "sandbox-execution",
    "name": "Sandboxed code execution",
    "tagline": "Untrusted agent code in disposable MicroVMs",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "back-pressure",
      "idempotency",
      "distributed-locks"
    ],
    "counts": {
      "nodes": 9,
      "edges": 9,
      "flows": 2,
      "steps": 9,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Tool gateway",
        "Pool schedu…",
        "Warm MicroV…",
        "Execution a…",
        "Guest daemon"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Agents write code that must run somewhere hostile-safe. A pool scheduler restores a warm Firecracker snapshot, streams input over vsock, executes with CPU/memory/PID/disk quotas and a default-deny egress proxy, uploads artifacts and then destroys the VM. Dirty VMs are never reused across tenants. Building Blocks Advanced Back-pressure & queues Idempotency Distributed locks & holds API gateway Application service Coordination / config Serverless function Object storage Event streaming Tool gateway Pool scheduler Quota / admission Warm MicroVM snapshots Guest daemon Egress proxy Artifact store VM images & packages Execution audit Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad AWS AppConfig AWS Cloud Map Self-hosted etcd on GKE Azure App Configuration etcd Apache ZooKeeper Consul AWS Lambda Cloud Run functions Azure Functions Knative OpenFaaS Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar"
  },
  {
    "slug": "guardrails-harness",
    "name": "Guardrails harness",
    "tagline": "Screen prompts, tool output and streamed replies",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "authentication",
      "rate-limiting",
      "event-driven"
    ],
    "counts": {
      "nodes": 9,
      "edges": 11,
      "flows": 3,
      "steps": 9,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Ingress",
        "Tier-1 filt…",
        "LLM",
        "SIEM audit",
        "Tool-call t…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Every inbound prompt, retrieved chunk and outbound tool call passes layered filters: fast regex and PII detectors first, a policy engine second, and a small classifier only where it is needed. Tool output is tainted as untrusted, so a privileged call that uses it must be confirmed. The outbound stream is buffered for 12 tokens before flushing so a secret split across chunks is still caught and masked. Building Blocks Advanced Authentication & tokens Rate limiting Event-driven architecture Web client API gateway Application service Identity & auth Event streaming In-memory cache Client Ingress Tier-1 filters Policy engine LLM Tool-call taint validator Sliding-window redactor SIEM audit Classifier cache Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached"
  },
  {
    "slug": "graphrag-platform",
    "name": "GraphRAG knowledge platform",
    "tagline": "Hybrid BM25, vectors and graph traversal with ACLs",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "search-indexing",
      "sharding",
      "caching",
      "read-replicas"
    ],
    "counts": {
      "nodes": 13,
      "edges": 17,
      "flows": 3,
      "steps": 12,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Ingest log",
        "Layout pars…",
        "Dense vecto…",
        "BM25 index",
        "ACL"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Enterprise documents stream in from connectors, are parsed into chunks and entities, and land in three indexes: dense vectors, BM25 text and a knowledge graph. A query retrieves from all three, fuses with reciprocal rank fusion and reranks with a cross-encoder. ACL filters are applied before scoring, never after, so a chunk the user cannot see never influences the answer. Building Blocks Advanced Search indexing Sharding (partitioning) Caching Read replicas Application service Event streaming Stream processor Vector database Search engine Graph database Identity & auth ML / recommendations Object storage In-memory cache Enterprise connectors Ingest log Layout parser + entity extractor Dense vector index BM25 index Knowledge graph ACL service RRF fusion Cross-encoder reranker Answer generator LLM gateway Document store Query cache Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming OpenSearch k-NN Aurora PostgreSQL with pgvector Vertex AI Vector Search AlloyDB with pgvector Azure AI Search vector search Azure Cosmos DB vector search pgvector Milvus Qdrant Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon Neptune Spanner Graph Azure Cosmos DB for Apache Gremlin Neo4j JanusGraph Amazon Cognito Identity Platform Microsoft Entra External ID Keycloak Ory Auth0 Clerk Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached"
  },
  {
    "slug": "voice-assistant",
    "name": "Voice AI assistant",
    "tagline": "Full-duplex speech with barge-in and async tools",
    "category": "media-social",
    "difficulty": 3,
    "concepts": [
      "webrtc",
      "websockets",
      "back-pressure"
    ],
    "counts": {
      "nodes": 10,
      "edges": 13,
      "flows": 3,
      "steps": 14,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "PSTN / WebR…",
        "VAD + turn…",
        "Streaming A…",
        "Streaming T…",
        "Fast LLM"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Audio arrives from WebRTC or SIP, VAD and a turn detector decide when the user finished, streaming ASR transcribes, and a fast LLM starts replying before the sentence is fully planned. TTS streams the first audio chunk back through a mixer that can cancel instantly when the user barges in. Tool calls run asynchronously behind a filler phrase so the call never goes silent. Media & Social Advanced WebRTC calling WebSockets & real-time push Back-pressure & queues External partner system WebRTC media server / TURN Application service ML / recommendations API gateway In-memory cache Event streaming SIP trunk PSTN / WebRTC edge VAD + turn detector Streaming ASR Fast LLM Streaming TTS Audio mixer Async tool proxy Filler phrases Conversation events Amadeus / Sabre Stock exchange FIX gateways Credit bureaus Cinema / venue box-office systems Amazon Chime SDK Kinesis Video Streams WebRTC LiveKit / coturn on GKE Azure Communication Services LiveKit coturn mediasoup Janus Twilio Video Agora Daily Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar"
  },
  {
    "slug": "video-analysis",
    "name": "Video analysis pipeline",
    "tagline": "Index live video so you can search its timeline",
    "category": "media-social",
    "difficulty": 3,
    "concepts": [
      "adaptive-bitrate-streaming",
      "event-driven",
      "sharding",
      "search-indexing"
    ],
    "counts": {
      "nodes": 10,
      "edges": 17,
      "flows": 3,
      "steps": 12,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "RTSP ingest",
        "Motion / SS…",
        "YOLO detect…",
        "Whisper ASR",
        "Vector index"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "Live RTSP or WebRTC streams are sampled by motion and SSIM, so static frames never reach a GPU. Keyframes go to a lightweight detector at 1–2 fps, audio goes to streaming ASR, and a heavier VLM captions only when object counts or motion cross a threshold. Detections, transcripts and captions land in a vector index plus a time-series timeline that a natural-language search API queries. Media & Social Advanced Adaptive bitrate streaming Event-driven architecture Sharding (partitioning) Search indexing WebRTC media server / TURN Stream processor ML / recommendations Vector database Time-series database Event streaming API gateway Object storage RTSP ingest Motion / SSIM sampler YOLO detector Whisper ASR VLM captioner Vector index Event timeline Event stream Search API Frame / clip store Amazon Chime SDK Kinesis Video Streams WebRTC LiveKit / coturn on GKE Azure Communication Services LiveKit coturn mediasoup Janus Twilio Video Agora Daily Amazon Managed Service for Apache Flink Dataflow Azure Stream Analytics Apache Flink Spark Structured Streaming Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast OpenSearch k-NN Aurora PostgreSQL with pgvector Vertex AI Vector Search AlloyDB with pgvector Azure AI Search vector search Azure Cosmos DB vector search pgvector Milvus Qdrant Amazon Timestream Bigtable Azure Data Explorer TimescaleDB InfluxDB Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph"
  },
  {
    "slug": "creative-studio",
    "name": "Creative studio",
    "tagline": "On-brand image and video generation with provenance",
    "category": "media-social",
    "difficulty": 3,
    "concepts": [
      "caching",
      "presigned-urls",
      "fan-out",
      "back-pressure"
    ],
    "counts": {
      "nodes": 11,
      "edges": 13,
      "flows": 3,
      "steps": 12,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Web studio",
        "Async GPU j…",
        "Diffusion w…",
        "Video worke…",
        "GPU pool"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4",
        "3-4"
      ]
    },
    "keywords": "A brand kit (palette, fonts, logos and a LoRA) conditions every generation. Requests go to an async GPU queue, diffusion or video workers produce assets, and nothing is published until safety and trademark screening passes. Every published asset is signed with C2PA and recorded with its prompt, seed, model hash and LoRA version so it can be regenerated exactly. Media & Social Advanced Caching Pre-signed uploads Fan-out (push vs pull feeds) Back-pressure & queues Web client Application service Message queue ML / recommendations CDN Relational database Object storage Web studio Brand context & LoRA registry Async GPU job queue Diffusion workers Video workers GPU pool Safety / trademark gate C2PA signer Provenance table Asset store Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SQS Amazon SNS Pub/Sub Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph"
  },
  {
    "slug": "invoice-extraction",
    "name": "Invoice extraction",
    "tagline": "Millions of pages into validated line items",
    "category": "commerce-fintech",
    "difficulty": 3,
    "concepts": [
      "back-pressure",
      "idempotency",
      "event-driven"
    ],
    "counts": {
      "nodes": 11,
      "edges": 13,
      "flows": 2,
      "steps": 9,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Upload API",
        "Page queue",
        "Page splitt…",
        "OCR / model…",
        "Layout OCR"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "2-4"
      ]
    },
    "keywords": "Uploaded PDFs are split into pages, OCRed with a layout-aware engine and extracted by a cheap fine-tuned model first. A deterministic validator checks that line items plus tax minus discount equal the total; only pages that fail or have low OCR confidence escalate to a frontier VLM. Humans see just the exceptions, with the page image beside the parsed fields. Commerce & Fintech Advanced Back-pressure & queues Idempotency Event-driven architecture API gateway Message queue Application service ML / recommendations Web client Relational database Object storage In-memory cache Upload API Page queue Page splitter Layout OCR Cascaded extractor Frontier VLM Deterministic validator HITL exception queue Extraction results Document store OCR / model cache Amazon API Gateway Apigee API Gateway Azure API Management Kong Apache APISIX KrakenD Amazon SQS Amazon SNS Pub/Sub Cloud Tasks Azure Service Bus Azure Queue Storage RabbitMQ NATS Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon SageMaker Amazon Personalize Vertex AI Azure Machine Learning Kubeflow MLflow Feast Amazon Aurora Amazon RDS Cloud SQL AlloyDB Spanner Azure Database for PostgreSQL Azure SQL Database PostgreSQL MySQL Vitess CockroachDB Amazon S3 Cloud Storage Azure Blob Storage MinIO Ceph Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached"
  },
  {
    "slug": "code-copilot",
    "name": "Codebase copilot",
    "tagline": "Inline completions with a prefix cache",
    "category": "infrastructure",
    "difficulty": 3,
    "concepts": [
      "caching",
      "prefix-trie",
      "back-pressure"
    ],
    "counts": {
      "nodes": 9,
      "edges": 9,
      "flows": 2,
      "steps": 9,
      "apis": 5,
      "estimates": 6,
      "data": 6,
      "bottlenecks": 6
    },
    "tabs": [
      "overview",
      "apis",
      "capacity",
      "data",
      "flows",
      "reliability"
    ],
    "sketch": {
      "labels": [
        "Edge PoP",
        "Prefix / FI…",
        "Repo contex…",
        "vLLM / SGLa…",
        "Radix KV pr…"
      ],
      "links": [
        "0-1",
        "1-2",
        "1-3",
        "3-4"
      ]
    },
    "keywords": "The IDE debounces keystrokes and sends a fill-in-the-middle request to the nearest edge PoP. The assembler retrieves repo context, packs the static prefix first and the FIM markers last, and calls a vLLM/SGLang cluster whose radix KV cache reuses the shared prefix across consecutive keystrokes. A new request id cancels the previous GPU decode, so stale completions never waste tokens. Building Blocks Advanced Caching Tries & prefix search Back-pressure & queues Web client CDN Application service In-memory cache Search engine Event streaming Observability IDE extension Edge PoP Prefix / FIM assembler vLLM / SGLang cluster Radix KV prefix cache Repo context index GPU pool Telemetry Metrics Amazon CloudFront Cloud CDN Media CDN Azure Front Door Varnish Apache Traffic Server Cloudflare Fastly Akamai Amazon EKS Amazon ECS / Fargate Google Kubernetes Engine Cloud Run Azure Kubernetes Service Azure Container Apps Kubernetes Nomad Amazon ElastiCache Amazon MemoryDB Memorystore Azure Managed Redis Redis Valkey Memcached Amazon OpenSearch Service Vertex AI Search Elastic Cloud on Google Cloud Azure AI Search Elasticsearch OpenSearch Apache Solr Meilisearch Amazon MSK Amazon Kinesis Data Streams Pub/Sub Managed Service for Apache Kafka Azure Event Hubs Apache Kafka Redpanda Apache Pulsar Amazon CloudWatch AWS X-Ray Cloud Monitoring Cloud Logging Cloud Trace Azure Monitor Application Insights Prometheus + Grafana OpenTelemetry Jaeger Loki Datadog New Relic"
  }
];

export const componentCatalog: ComponentMeta[] = [
  {
    "id": "web-client",
    "name": "Web client",
    "category": "client",
    "what": "Browser or single-page app that calls the backend over HTTPS and streams media from the CDN.",
    "optionCount": 0,
    "usedIn": 46
  },
  {
    "id": "mobile-client",
    "name": "Mobile app",
    "category": "client",
    "what": "Native or cross-platform app; often keeps a persistent connection for real-time updates and receives push notifications.",
    "optionCount": 0,
    "usedIn": 32
  },
  {
    "id": "dns",
    "name": "DNS / geo-routing",
    "category": "edge",
    "what": "Resolves domains and steers users to the closest healthy region.",
    "optionCount": 8,
    "usedIn": 0
  },
  {
    "id": "cdn",
    "name": "CDN",
    "category": "edge",
    "what": "Caches static assets and media at edge locations close to users, offloading the origin.",
    "optionCount": 9,
    "usedIn": 20
  },
  {
    "id": "waf",
    "name": "WAF / DDoS protection",
    "category": "security",
    "what": "Filters malicious traffic (bots, injection, floods) before it reaches your services.",
    "optionCount": 8,
    "usedIn": 1
  },
  {
    "id": "load-balancer",
    "name": "Load balancer",
    "category": "edge",
    "what": "Spreads requests across healthy instances and terminates TLS.",
    "optionCount": 7,
    "usedIn": 8
  },
  {
    "id": "api-gateway",
    "name": "API gateway",
    "category": "edge",
    "what": "Single entry point that authenticates, rate-limits and routes API calls to backend services.",
    "optionCount": 7,
    "usedIn": 47
  },
  {
    "id": "service",
    "name": "Application service",
    "category": "compute",
    "what": "A stateless, independently deployable service owning one domain (users, orders, trips …).",
    "optionCount": 8,
    "usedIn": 62
  },
  {
    "id": "serverless",
    "name": "Serverless function",
    "category": "compute",
    "what": "Event-triggered code that scales to zero; billed per invocation.",
    "optionCount": 5,
    "usedIn": 8
  },
  {
    "id": "realtime-gateway",
    "name": "Real-time connection gateway",
    "category": "compute",
    "what": "Holds long-lived WebSocket connections and pushes events (messages, locations, prices) to clients.",
    "optionCount": 9,
    "usedIn": 18
  },
  {
    "id": "media-transcoder",
    "name": "Media transcoder",
    "category": "compute",
    "what": "Converts uploaded video into multiple resolutions and HLS/DASH segments.",
    "optionCount": 5,
    "usedIn": 2
  },
  {
    "id": "object-storage",
    "name": "Object storage",
    "category": "storage",
    "what": "Cheap, durable blob storage for media, documents, backups and data-lake files.",
    "optionCount": 5,
    "usedIn": 35
  },
  {
    "id": "relational-db",
    "name": "Relational database",
    "category": "database",
    "what": "ACID SQL store for transactional data: users, orders, payments, bookings.",
    "optionCount": 11,
    "usedIn": 38
  },
  {
    "id": "nosql-db",
    "name": "Key-value / document DB",
    "category": "database",
    "what": "Horizontally scalable store for high-volume lookups by key.",
    "optionCount": 5,
    "usedIn": 6
  },
  {
    "id": "wide-column-db",
    "name": "Wide-column database",
    "category": "database",
    "what": "Write-optimised partitioned store for huge append-heavy datasets.",
    "optionCount": 7,
    "usedIn": 16
  },
  {
    "id": "cache",
    "name": "In-memory cache",
    "category": "cache",
    "what": "Sub-millisecond key-value store for hot data, counters, sessions, locks and geo indexes.",
    "optionCount": 7,
    "usedIn": 51
  },
  {
    "id": "search",
    "name": "Search engine",
    "category": "database",
    "what": "Inverted-index store for full-text, faceted and geo search.",
    "optionCount": 8,
    "usedIn": 24
  },
  {
    "id": "graph-db",
    "name": "Graph database",
    "category": "database",
    "what": "Stores entities and relationships for traversal queries.",
    "optionCount": 5,
    "usedIn": 4
  },
  {
    "id": "time-series-db",
    "name": "Time-series database",
    "category": "database",
    "what": "Optimised for timestamped metrics and sensor data with downsampling.",
    "optionCount": 5,
    "usedIn": 5
  },
  {
    "id": "vector-db",
    "name": "Vector database",
    "category": "database",
    "what": "Similarity search over embeddings.",
    "optionCount": 9,
    "usedIn": 2
  },
  {
    "id": "message-queue",
    "name": "Message queue",
    "category": "messaging",
    "what": "Buffers tasks for workers; each message is processed once and removed.",
    "optionCount": 8,
    "usedIn": 12
  },
  {
    "id": "event-stream",
    "name": "Event streaming",
    "category": "messaging",
    "what": "Durable, replayable, partitioned log that many consumers read independently.",
    "optionCount": 8,
    "usedIn": 54
  },
  {
    "id": "stream-processor",
    "name": "Stream processor",
    "category": "analytics",
    "what": "Runs continuous computations (windows, joins, aggregations) over event streams.",
    "optionCount": 5,
    "usedIn": 18
  },
  {
    "id": "workflow",
    "name": "Workflow orchestrator",
    "category": "compute",
    "what": "Coordinates multi-step, long-running processes with retries and compensation.",
    "optionCount": 8,
    "usedIn": 15
  },
  {
    "id": "notifications",
    "name": "Push / SMS / email",
    "category": "messaging",
    "what": "Delivers notifications to devices and inboxes when users are offline.",
    "optionCount": 10,
    "usedIn": 26
  },
  {
    "id": "data-warehouse",
    "name": "Data warehouse / OLAP",
    "category": "analytics",
    "what": "Columnar store for analytical queries across large historical datasets.",
    "optionCount": 8,
    "usedIn": 14
  },
  {
    "id": "batch-processing",
    "name": "Batch processing",
    "category": "analytics",
    "what": "Large-scale offline jobs over data-lake files.",
    "optionCount": 7,
    "usedIn": 7
  },
  {
    "id": "ml-platform",
    "name": "ML / recommendations",
    "category": "ml",
    "what": "Trains and serves models for ranking, recommendations, ETA and fraud.",
    "optionCount": 7,
    "usedIn": 23
  },
  {
    "id": "maps",
    "name": "Maps & geospatial",
    "category": "external",
    "what": "Geocoding, routing, ETA and map tiles.",
    "optionCount": 6,
    "usedIn": 2
  },
  {
    "id": "identity",
    "name": "Identity & auth",
    "category": "security",
    "what": "Sign-up, login, tokens (OAuth/OIDC, JWT) and user directories.",
    "optionCount": 7,
    "usedIn": 15
  },
  {
    "id": "secrets",
    "name": "Secrets & keys",
    "category": "security",
    "what": "Stores credentials and encryption keys; handles rotation.",
    "optionCount": 7,
    "usedIn": 4
  },
  {
    "id": "coordination",
    "name": "Coordination / config",
    "category": "ops",
    "what": "Consistent store for leader election, service discovery, shard maps and dynamic config.",
    "optionCount": 7,
    "usedIn": 10
  },
  {
    "id": "observability",
    "name": "Observability",
    "category": "ops",
    "what": "Metrics, logs, traces and alerting across all services.",
    "optionCount": 13,
    "usedIn": 15
  },
  {
    "id": "payments",
    "name": "Payment provider",
    "category": "external",
    "what": "Card, wallet and bank processing; usually a third party behind your own payment service and ledger.",
    "optionCount": 4,
    "usedIn": 16
  },
  {
    "id": "partner-api",
    "name": "External partner system",
    "category": "external",
    "what": "A system run by someone else that you integrate with: airline and hotel inventories, stock exchanges, credit bureaus, cinema box offices.",
    "optionCount": 4,
    "usedIn": 16
  },
  {
    "id": "webrtc-media",
    "name": "WebRTC media server / TURN",
    "category": "compute",
    "what": "Relays and routes live audio/video: TURN servers get calls through firewalls and an SFU forwards streams in group calls.",
    "optionCount": 11,
    "usedIn": 6
  }
];

export const conceptCatalog: ConceptMeta[] = [
  {
    "slug": "adaptive-bitrate-streaming",
    "name": "Adaptive bitrate streaming",
    "summary": "Encode video at several qualities in small segments so the player can switch quality as bandwidth changes.",
    "family": "messaging",
    "usedIn": 3,
    "diagramFlows": 1
  },
  {
    "slug": "authentication",
    "name": "Authentication & tokens",
    "summary": "Verify who a user is once, then give them a token every service can check cheaply.",
    "family": "security",
    "usedIn": 7,
    "diagramFlows": 1
  },
  {
    "slug": "back-pressure",
    "name": "Back-pressure & queues",
    "summary": "When producers outpace consumers, buffer and slow down instead of falling over.",
    "family": "messaging",
    "usedIn": 21,
    "diagramFlows": 2
  },
  {
    "slug": "bloom-filter",
    "name": "Bloom filters",
    "summary": "A tiny probabilistic set that answers 'definitely not seen' or 'probably seen' using a few bits per item.",
    "family": "scale",
    "visual": "bloom-filter",
    "usedIn": 2,
    "diagramFlows": 1
  },
  {
    "slug": "caching",
    "name": "Caching",
    "summary": "Keep copies of frequently read data in fast memory so most requests never reach the database.",
    "family": "data",
    "usedIn": 31,
    "diagramFlows": 3
  },
  {
    "slug": "change-data-capture",
    "name": "Change data capture",
    "summary": "Stream every database change as an event so other systems stay in sync without dual writes.",
    "family": "data",
    "usedIn": 5,
    "diagramFlows": 1
  },
  {
    "slug": "consistent-hashing",
    "name": "Consistent hashing",
    "summary": "Map keys to servers on a hash ring so adding or removing a server moves only a small share of keys.",
    "family": "scale",
    "visual": "hash-ring",
    "usedIn": 6,
    "diagramFlows": 1
  },
  {
    "slug": "distributed-locks",
    "name": "Distributed locks & holds",
    "summary": "Stop two processes from claiming the same thing at once — a seat, a driver, a time slot.",
    "family": "reliability",
    "usedIn": 13,
    "diagramFlows": 2
  },
  {
    "slug": "ledger",
    "name": "Double-entry ledger",
    "summary": "Record every money movement as balanced debits and credits so money can never appear or vanish.",
    "family": "data",
    "visual": "ledger-table",
    "usedIn": 5,
    "diagramFlows": 1
  },
  {
    "slug": "event-driven",
    "name": "Event-driven architecture",
    "summary": "Services publish events about what happened; others react asynchronously.",
    "family": "messaging",
    "usedIn": 39,
    "diagramFlows": 1
  },
  {
    "slug": "fan-out",
    "name": "Fan-out (push vs pull feeds)",
    "summary": "Deliver one item to many recipients — either copied at write time or gathered at read time.",
    "family": "messaging",
    "usedIn": 9,
    "diagramFlows": 2
  },
  {
    "slug": "geospatial-indexing",
    "name": "Geospatial indexing",
    "summary": "Bucket locations into cells so 'what's near me' becomes a quick lookup.",
    "family": "scale",
    "visual": "geo-grid",
    "usedIn": 9,
    "diagramFlows": 1
  },
  {
    "slug": "horizontal-scaling",
    "name": "Horizontal scaling",
    "summary": "Handle more load by adding more machines rather than bigger ones.",
    "family": "scale",
    "usedIn": 3,
    "diagramFlows": 1
  },
  {
    "slug": "idempotency",
    "name": "Idempotency",
    "summary": "Make an operation safe to repeat, so retries never cause double effects.",
    "family": "reliability",
    "usedIn": 31,
    "diagramFlows": 2
  },
  {
    "slug": "leader-election",
    "name": "Leader election & coordination",
    "summary": "Agree on which node is in charge or who owns which shard, using a consistent coordination service.",
    "family": "reliability",
    "usedIn": 8,
    "diagramFlows": 1
  },
  {
    "slug": "microservices",
    "name": "Microservices",
    "summary": "Split a system into small services, each owning one domain and its own data.",
    "family": "reliability",
    "usedIn": 4,
    "diagramFlows": 1
  },
  {
    "slug": "multi-region",
    "name": "Multi-region deployment",
    "summary": "Run the system in several geographic regions for lower latency and to survive a regional outage.",
    "family": "scale",
    "usedIn": 7,
    "diagramFlows": 2
  },
  {
    "slug": "presigned-urls",
    "name": "Pre-signed uploads",
    "summary": "Let clients upload large files straight to object storage using a short-lived signed URL.",
    "family": "messaging",
    "usedIn": 8,
    "diagramFlows": 1
  },
  {
    "slug": "rate-limiting",
    "name": "Rate limiting",
    "summary": "Cap how many requests a client can make in a time window to prevent abuse and protect capacity.",
    "family": "reliability",
    "visual": "token-bucket",
    "usedIn": 9,
    "diagramFlows": 2
  },
  {
    "slug": "read-replicas",
    "name": "Read replicas",
    "summary": "Copy the primary database to extra servers that serve read queries.",
    "family": "data",
    "usedIn": 4,
    "diagramFlows": 1
  },
  {
    "slug": "saga",
    "name": "Saga pattern",
    "summary": "Run a multi-service transaction as a series of local steps, undoing completed steps if a later one fails.",
    "family": "messaging",
    "usedIn": 5,
    "diagramFlows": 2
  },
  {
    "slug": "search-indexing",
    "name": "Search indexing",
    "summary": "Maintain an inverted index so text queries find matching documents in milliseconds.",
    "family": "data",
    "usedIn": 16,
    "diagramFlows": 2
  },
  {
    "slug": "sharding",
    "name": "Sharding (partitioning)",
    "summary": "Split one big dataset across many machines by a key so each holds and serves only part of it.",
    "family": "data",
    "usedIn": 25,
    "diagramFlows": 2
  },
  {
    "slug": "prefix-trie",
    "name": "Tries & prefix search",
    "summary": "Store strings by their prefixes so 'top suggestions for what the user has typed so far' is one lookup.",
    "family": "scale",
    "visual": "prefix-trie",
    "usedIn": 2,
    "diagramFlows": 2
  },
  {
    "slug": "id-generation",
    "name": "Unique ID generation",
    "summary": "Create unique, often time-sortable IDs across many machines without a central bottleneck.",
    "family": "scale",
    "visual": "snowflake-id",
    "usedIn": 4,
    "diagramFlows": 1
  },
  {
    "slug": "webrtc",
    "name": "WebRTC calling",
    "summary": "Real-time audio and video between browsers and apps, with servers only for signalling and relaying when needed.",
    "family": "messaging",
    "usedIn": 5,
    "diagramFlows": 1
  },
  {
    "slug": "websockets",
    "name": "WebSockets & real-time push",
    "summary": "Keep a persistent connection open so the server can push updates instantly.",
    "family": "messaging",
    "usedIn": 16,
    "diagramFlows": 1
  }
];

export const componentUsages: Record<string, ComponentUsage[]> = {
  "web-client": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "web-client",
          "label": "Web / TV app",
          "role": "Browse, search and play videos with an adaptive player"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "tv-client",
          "label": "TV / web app",
          "role": "Browse, search and play with an adaptive player"
        },
        {
          "id": "studio",
          "label": "Content partners",
          "role": "Studios deliver high-quality master files"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "web",
          "label": "Web app",
          "role": "Browse feeds and profiles"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "web",
          "label": "Web app",
          "role": "Post and scroll timelines"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "web",
          "label": "Web / desktop",
          "role": "Linked device that syncs with the phone"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "web",
          "label": "Web storefront",
          "role": "Browse, search and check out"
        }
      ]
    },
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "checkout",
          "label": "Merchant checkout page",
          "role": "Collects card details with the gateway's SDK"
        },
        {
          "id": "merchant",
          "label": "Merchant backend",
          "role": "Creates payments with a secret API key and receives webhooks"
        }
      ]
    },
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "creator",
          "label": "Creator (app / API)",
          "role": "Creates short links"
        },
        {
          "id": "visitor",
          "label": "Visitor's browser",
          "role": "Clicks a short link"
        }
      ]
    },
    {
      "slug": "rate-limiter",
      "name": "API rate limiter",
      "nodes": [
        {
          "id": "clients",
          "label": "API clients",
          "role": "Apps and integrations calling the API"
        },
        {
          "id": "admin",
          "label": "Admin console",
          "role": "Edit limits per plan or customer"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "client",
          "label": "Search box",
          "role": "Sends the prefix after a short debounce"
        }
      ]
    },
    {
      "slug": "pastebin",
      "name": "Pastebin",
      "nodes": [
        {
          "id": "browser",
          "label": "Browser / CLI",
          "role": "Creates and reads pastes"
        }
      ]
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "nodes": [
        {
          "id": "desktop",
          "label": "Desktop sync client",
          "role": "Watches folders, chunks and hashes files"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "web",
          "label": "Web app",
          "role": "Map, search and directions"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "web",
          "label": "Web clients",
          "role": "Hold one connection per tab"
        }
      ]
    },
    {
      "slug": "webrtc",
      "name": "Video calling (WebRTC)",
      "nodes": [
        {
          "id": "caller",
          "label": "Caller (browser)",
          "role": "Captures camera/mic, encodes and sends"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "web",
          "label": "Web",
          "role": "Browse and book"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "web",
          "label": "Web",
          "role": "Search and book"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "web",
          "label": "Website",
          "role": "Direct bookings"
        },
        {
          "id": "agents",
          "label": "Airport & agent apps",
          "role": "Staff tools at counters and gates"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "guest",
          "label": "Guest web / app",
          "role": "Search, book, message"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "owner",
          "label": "Owner app",
          "role": "Post and manage listings"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "web",
          "label": "Web calendar",
          "role": "Create and manage meetings"
        }
      ]
    },
    {
      "slug": "car-rental",
      "name": "Car rental",
      "nodes": [
        {
          "id": "web",
          "label": "Web",
          "role": "Search and reserve"
        },
        {
          "id": "counter",
          "label": "Branch counter app",
          "role": "Pickup and return by staff"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "restaurant",
          "label": "Restaurant app",
          "role": "Accept orders, mark ready, manage menu"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "business",
          "label": "Business portal",
          "role": "Scheduled and bulk orders"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "fleet",
          "label": "Fleet dashboard",
          "role": "Operators manage drivers and vehicles"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "doctor",
          "label": "Doctor app",
          "role": "Calendar, consultations, prescriptions"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "web",
          "label": "Web",
          "role": "Read, ask, answer"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "web",
          "label": "Web",
          "role": "Profiles, feed, jobs"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "checkout",
          "label": "Merchant checkout",
          "role": "Offers 'pay later' via the platform's SDK"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "web",
          "label": "Web terminal",
          "role": "Charts and order entry"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "scorer",
          "label": "Official scorer app",
          "role": "Enters each event at the venue"
        },
        {
          "id": "web",
          "label": "Web",
          "role": "Scores and stats"
        }
      ]
    },
    {
      "slug": "redis",
      "name": "Redis Cluster",
      "nodes": [
        {
          "id": "app-client",
          "label": "Application client",
          "role": "Services using Redis for caching, sessions, counters or pub/sub"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "admin",
          "label": "Ops dashboard",
          "role": "Pause, inspect and replay jobs and runs"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "client",
          "label": "Editor client",
          "role": "Local CRDT state, optimistic echo and an offline op buffer"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "client",
          "label": "Browser / app",
          "role": "Search box and results UI"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "dash-client",
          "label": "Advertiser dashboard",
          "role": "Charts, filters and live counters"
        }
      ]
    },
    {
      "slug": "message-broker",
      "name": "Message broker internals",
      "nodes": [
        {
          "id": "admin",
          "label": "Admin console",
          "role": "Topics, partitions, quotas and lag"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "client",
          "label": "Client (SSE)",
          "role": "Streams progress and reads the report"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "console",
          "label": "Support console",
          "role": "Humans review and approve"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "signoff",
          "label": "Controller sign-off",
          "role": "Reviews evidence and approves"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "console",
          "label": "Operator console",
          "role": "Takes over for CAPTCHA, MFA and judgement calls"
        }
      ]
    },
    {
      "slug": "agent-observability",
      "name": "Agent observability",
      "nodes": [
        {
          "id": "dashboard",
          "label": "Dashboards",
          "role": "Waterfalls, cost charts and budgets"
        }
      ]
    },
    {
      "slug": "guardrails-harness",
      "name": "Guardrails harness",
      "nodes": [
        {
          "id": "client",
          "label": "Client",
          "role": "Sends prompts and receives the SSE stream"
        }
      ]
    },
    {
      "slug": "creative-studio",
      "name": "Creative studio",
      "nodes": [
        {
          "id": "studio",
          "label": "Web studio",
          "role": "Prompt composer, brand kit and review UI"
        }
      ]
    },
    {
      "slug": "invoice-extraction",
      "name": "Invoice extraction",
      "nodes": [
        {
          "id": "hitl",
          "label": "HITL exception queue",
          "role": "Humans fix only the pages that need it"
        }
      ]
    },
    {
      "slug": "code-copilot",
      "name": "Codebase copilot",
      "nodes": [
        {
          "id": "ide",
          "label": "IDE extension",
          "role": "Debounce, FIM assembly hint and cancellation"
        }
      ]
    }
  ],
  "mobile-client": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "mobile-client",
          "label": "Mobile app",
          "role": "Watch, upload from the camera roll, receive notifications"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Streaming and offline downloads"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Capture, upload and scroll the feed"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Post and scroll timelines"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Keeps a socket open, encrypts messages end-to-end"
        }
      ]
    },
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "rider-app",
          "label": "Rider app",
          "role": "Request rides, watch the driver approach, pay"
        },
        {
          "id": "driver-app",
          "label": "Driver app",
          "role": "Streams GPS, receives offers, updates trip status"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Shop and track orders"
        }
      ]
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Browses and downloads on demand"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Map, search, navigation; sends anonymous GPS while navigating"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile clients",
          "role": "Hold one connection each"
        }
      ]
    },
    {
      "slug": "webrtc",
      "name": "Video calling (WebRTC)",
      "nodes": [
        {
          "id": "callee",
          "label": "Callee (app)",
          "role": "Same, on mobile networks"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Browse, book and show tickets"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Search, book and manage trips"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Bookings, check-in, boarding pass"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "host",
          "label": "Host app",
          "role": "Manage listings, calendar, requests"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "tenant",
          "label": "Tenant / buyer app",
          "role": "Search, unlock, chat, visit"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "RSVP and reminders"
        }
      ]
    },
    {
      "slug": "car-rental",
      "name": "Car rental",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Reserve, digital key, receipts"
        },
        {
          "id": "vehicles",
          "label": "Vehicle telematics",
          "role": "Reports location, mileage and fuel"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "customer",
          "label": "Customer app",
          "role": "Browse, order, track"
        },
        {
          "id": "rider",
          "label": "Rider app",
          "role": "Accept deliveries, stream GPS"
        }
      ]
    },
    {
      "slug": "urban-company",
      "name": "Urban Company",
      "nodes": [
        {
          "id": "customer",
          "label": "Customer app",
          "role": "Book and track services"
        },
        {
          "id": "pro",
          "label": "Professional app",
          "role": "Jobs, navigation, check-in/out, earnings"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "customer",
          "label": "Customer app",
          "role": "Book, track, pay"
        },
        {
          "id": "driver",
          "label": "Driver app",
          "role": "GPS, offers, navigation, proof of delivery"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "customer",
          "label": "Customer app",
          "role": "Book a driver and track the trip"
        },
        {
          "id": "driver",
          "label": "Driver app",
          "role": "Go online, accept bookings, stream GPS"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "patient",
          "label": "Patient app",
          "role": "Search, book, consult, view records"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "user",
          "label": "User app",
          "role": "Browse, top up, chat and call"
        },
        {
          "id": "astrologer",
          "label": "Astrologer app",
          "role": "Go online, take sessions, see earnings"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Read, ask, answer"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "mobile",
          "label": "Mobile app",
          "role": "Feed, messaging, notifications"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "app",
          "label": "User app",
          "role": "Limits, statements, repayments"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "app",
          "label": "Trading app",
          "role": "Watchlists, charts, orders"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "viewers",
          "label": "Fan apps",
          "role": "Watch scores and commentary"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "client",
          "label": "Mobile / web client",
          "role": "Receives push and shows the inbox"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "client",
          "label": "Client apps",
          "role": "Web, desktop and mobile sync clients"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "client",
          "label": "Mobile / web app",
          "role": "Searches nearby and opens place pages"
        }
      ]
    }
  ],
  "dns": [],
  "cdn": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "cdn",
          "label": "Video CDN",
          "role": "Serves manifests and video segments from edge caches near viewers"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "open-connect",
          "label": "Open Connect CDN",
          "role": "Netflix-owned caches inside ISPs that serve nearly all video bytes"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "cdn",
          "label": "Image CDN",
          "role": "Serves photos and thumbnails from the edge"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "cdn",
          "label": "Media CDN",
          "role": "Images, video and avatars"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "cdn",
          "label": "Media CDN",
          "role": "Downloads of popular attachments"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "cdn",
          "label": "CDN",
          "role": "Product images and static assets"
        }
      ]
    },
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "edge",
          "label": "Edge cache",
          "role": "Caches popular redirects close to visitors"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "edge",
          "label": "Edge cache",
          "role": "Caches suggestions for very common short prefixes"
        }
      ]
    },
    {
      "slug": "pastebin",
      "name": "Pastebin",
      "nodes": [
        {
          "id": "cdn",
          "label": "CDN",
          "role": "Caches raw paste text at the edge"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "cdn",
          "label": "Tile CDN",
          "role": "Serves map tiles from the edge"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "cdn",
          "label": "CDN",
          "role": "Posters, trailers and static pages"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "cdn",
          "label": "Photo CDN",
          "role": "Listing photos in many sizes"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "cdn",
          "label": "Photo CDN",
          "role": "Listing photos"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "cdn",
          "label": "CDN",
          "role": "Menu and dish photos"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "cdn",
          "label": "CDN",
          "role": "Images and static assets"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "cdn",
          "label": "CDN",
          "role": "Profile photos and media"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "cdn",
          "label": "CDN",
          "role": "Short-TTL snapshots for page loads"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "cdn",
          "label": "Download CDN",
          "role": "Serves file bytes and thumbnails near users"
        }
      ]
    },
    {
      "slug": "creative-studio",
      "name": "Creative studio",
      "nodes": [
        {
          "id": "cdn",
          "label": "CDN",
          "role": "Serves approved assets globally"
        }
      ]
    },
    {
      "slug": "code-copilot",
      "name": "Codebase copilot",
      "nodes": [
        {
          "id": "edge",
          "label": "Edge PoP",
          "role": "HTTP/2 termination near the developer"
        }
      ]
    }
  ],
  "waf": [
    {
      "slug": "mcp-gateway",
      "name": "MCP tool gateway",
      "nodes": [
        {
          "id": "schema-firewall",
          "label": "Schema & PII firewall",
          "role": "Rejects malformed or sensitive arguments and outputs"
        }
      ]
    }
  ],
  "load-balancer": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "lb",
          "label": "Load balancer",
          "role": "Spreads API and upload traffic across healthy instances"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "lb",
          "label": "Load balancer",
          "role": "Distributes API traffic"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "lb",
          "label": "Load balancer",
          "role": "Spreads API traffic"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "chat-lb",
          "label": "Connection load balancer",
          "role": "Spreads long-lived WebSocket connections (L4)"
        },
        {
          "id": "api-lb",
          "label": "API load balancer",
          "role": "Routes HTTPS requests for history, groups and media"
        }
      ]
    },
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "lb",
          "label": "Load balancer",
          "role": "Spreads traffic across app servers"
        }
      ]
    },
    {
      "slug": "pastebin",
      "name": "Pastebin",
      "nodes": [
        {
          "id": "lb",
          "label": "Load balancer",
          "role": "Spreads traffic"
        }
      ]
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "nodes": [
        {
          "id": "lb",
          "label": "Load balancer",
          "role": "Spreads API traffic"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "nlb",
          "label": "L4 load balancer",
          "role": "Spreads long-lived TCP connections across pods"
        }
      ]
    }
  ],
  "api-gateway": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "api",
          "label": "API gateway",
          "role": "Authenticates users, rate-limits and routes to services"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway (Zuul)",
          "role": "Edge routing, authentication and rate limiting"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth tokens, rate limits, routing"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limiting, routing"
        }
      ]
    },
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limiting and routing for HTTPS calls"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limiting, routing"
        }
      ]
    },
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "gateway",
          "label": "Public API",
          "role": "API-key auth, rate limits, request validation"
        }
      ]
    },
    {
      "slug": "rate-limiter",
      "name": "API rate limiter",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Enforcement point: asks the limiter, returns 429 or forwards"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Routing and rate limiting"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, quotas and routing"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limiting, routing"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limits, routing"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limits, routing"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limits, routing"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limits"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth and routing"
        }
      ]
    },
    {
      "slug": "car-rental",
      "name": "Car rental",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth and routing"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limits, routing"
        }
      ]
    },
    {
      "slug": "urban-company",
      "name": "Urban Company",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth and routing"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, routing"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, roles, routing"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, roles, audit logging"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth and routing"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, rate limits"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth and routing"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Merchant and user auth, rate limits"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "gateway",
          "label": "API gateway",
          "role": "Auth, sessions, rate limits"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "api",
          "label": "Notification API",
          "role": "Authenticates callers, validates payloads and assigns a notification id"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "api",
          "label": "Scheduler API",
          "role": "Validates schedules, stores definitions and maintains the due index"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "docapi",
          "label": "Document API",
          "role": "Metadata, snapshots, history and sharing"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "api",
          "label": "File API",
          "role": "Metadata, listing, sharing and signed URLs"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "api",
          "label": "Query service",
          "role": "Parses the query, fans out and blends results"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "api",
          "label": "Places API",
          "role": "Auth, validation, query parsing and result blending"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "collector",
          "label": "Event collector",
          "role": "Auth, validation, batching and back-pressure"
        },
        {
          "id": "dash-api",
          "label": "Metrics API",
          "role": "Queries and authorises dashboards"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "api",
          "label": "Task API",
          "role": "Validates tasks and exposes run control"
        },
        {
          "id": "egress",
          "label": "Egress proxy",
          "role": "Default-deny network with a registry allowlist"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "api",
          "label": "Research API",
          "role": "Auth, job creation and the SSE stream"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "tool-gw",
          "label": "Idempotent tool gateway",
          "role": "One guarded path to every downstream system"
        }
      ]
    },
    {
      "slug": "agent-harness-runtime",
      "name": "Agent harness runtime",
      "nodes": [
        {
          "id": "api",
          "label": "Harness API",
          "role": "Stateless control plane and SSE"
        },
        {
          "id": "tool-proxy",
          "label": "Tool proxy",
          "role": "Idempotent, policy-checked tool execution"
        }
      ]
    },
    {
      "slug": "mcp-gateway",
      "name": "MCP tool gateway",
      "nodes": [
        {
          "id": "gateway",
          "label": "MCP gateway",
          "role": "Discovery, authz, validation and proxying"
        }
      ]
    },
    {
      "slug": "agent-evalops",
      "name": "Agent EvalOps",
      "nodes": [
        {
          "id": "gate",
          "label": "PR diff gate",
          "role": "Marks the check pass/fail from the verdict"
        }
      ]
    },
    {
      "slug": "llm-router",
      "name": "LLM router",
      "nodes": [
        {
          "id": "gateway",
          "label": "LLM gateway",
          "role": "Auth, cache, classifier, breaker and streaming"
        }
      ]
    },
    {
      "slug": "agent-observability",
      "name": "Agent observability",
      "nodes": [
        {
          "id": "query-api",
          "label": "Trace query API",
          "role": "Traces, spans and cost queries"
        }
      ]
    },
    {
      "slug": "sandbox-execution",
      "name": "Sandboxed code execution",
      "nodes": [
        {
          "id": "tool-gw",
          "label": "Tool gateway",
          "role": "Auth, schema validation and execution API"
        },
        {
          "id": "egress",
          "label": "Egress proxy",
          "role": "Default-deny with a package-mirror allowlist"
        }
      ]
    },
    {
      "slug": "guardrails-harness",
      "name": "Guardrails harness",
      "nodes": [
        {
          "id": "ingress",
          "label": "Ingress",
          "role": "Auth, tenant resolution and request limits"
        }
      ]
    },
    {
      "slug": "voice-assistant",
      "name": "Voice AI assistant",
      "nodes": [
        {
          "id": "tool-proxy",
          "label": "Async tool proxy",
          "role": "Runs tools without blocking the audio loop"
        }
      ]
    },
    {
      "slug": "video-analysis",
      "name": "Video analysis pipeline",
      "nodes": [
        {
          "id": "search-api",
          "label": "Search API",
          "role": "Natural-language plus time filters"
        }
      ]
    },
    {
      "slug": "invoice-extraction",
      "name": "Invoice extraction",
      "nodes": [
        {
          "id": "upload",
          "label": "Upload API",
          "role": "Signed upload URLs and document creation"
        }
      ]
    }
  ],
  "service": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "upload-svc",
          "label": "Upload service",
          "role": "Accepts resumable chunked uploads and queues transcode jobs"
        },
        {
          "id": "video-svc",
          "label": "Video service",
          "role": "Video metadata, playback manifests, view counts"
        },
        {
          "id": "engagement-svc",
          "label": "Engagement service",
          "role": "Likes, comments and subscriptions"
        },
        {
          "id": "search-svc",
          "label": "Search service",
          "role": "Queries the search index and ranks results"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "playback-svc",
          "label": "Playback service",
          "role": "Checks entitlement, picks the best edge servers and issues DRM licences"
        },
        {
          "id": "catalog-svc",
          "label": "Catalogue service",
          "role": "Titles, artwork and regional availability"
        },
        {
          "id": "profile-svc",
          "label": "Profile & history service",
          "role": "Profiles, My List and resume positions"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "user-svc",
          "label": "User & graph service",
          "role": "Profiles, follows, privacy checks"
        },
        {
          "id": "post-svc",
          "label": "Post service",
          "role": "Creates posts, likes and comments; hands out upload URLs"
        },
        {
          "id": "feed-svc",
          "label": "Feed service",
          "role": "Merges pre-built feed entries with celebrity posts and ranks them"
        },
        {
          "id": "fanout",
          "label": "Fan-out workers",
          "role": "Push each new post into followers' feeds"
        },
        {
          "id": "search-svc",
          "label": "Search service",
          "role": "User and hashtag search"
        },
        {
          "id": "notify-svc",
          "label": "Notification service",
          "role": "Turns activity events into notifications"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "tweet-svc",
          "label": "Tweet service",
          "role": "Validates tweets and assigns Snowflake IDs"
        },
        {
          "id": "timeline-svc",
          "label": "Timeline service",
          "role": "Reads cached timelines and merges celebrity tweets"
        },
        {
          "id": "user-svc",
          "label": "User & graph service",
          "role": "Profiles and follow relationships"
        },
        {
          "id": "fanout",
          "label": "Fan-out service",
          "role": "Copies new tweet IDs into followers' timelines"
        },
        {
          "id": "search-svc",
          "label": "Search service",
          "role": "Full-text search over recent tweets"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "api-svc",
          "label": "API service",
          "role": "Login, conversation list, history, groups"
        },
        {
          "id": "notify-svc",
          "label": "Offline notifier",
          "role": "Sends a push when the recipient isn't connected"
        }
      ]
    },
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "location-svc",
          "label": "Location service",
          "role": "Updates the geo index and publishes driver positions"
        },
        {
          "id": "matching-svc",
          "label": "Matching / dispatch",
          "role": "Finds candidates, ranks by ETA, locks and offers to one driver"
        },
        {
          "id": "trip-svc",
          "label": "Trip service",
          "role": "Owns the ride state machine"
        },
        {
          "id": "pricing-svc",
          "label": "Pricing service",
          "role": "Fare estimates with surge multipliers"
        },
        {
          "id": "payment-svc",
          "label": "Payment service",
          "role": "Charges riders and records payouts when a trip completes"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "search-svc",
          "label": "Search service",
          "role": "Query parsing, ranking and facets"
        },
        {
          "id": "catalog-svc",
          "label": "Catalogue service",
          "role": "Product details and prices"
        },
        {
          "id": "cart-svc",
          "label": "Cart service",
          "role": "Persistent carts"
        },
        {
          "id": "order-svc",
          "label": "Order service",
          "role": "Creates orders and tracks status"
        },
        {
          "id": "inventory-svc",
          "label": "Inventory service",
          "role": "Reserves and releases stock"
        },
        {
          "id": "payment-svc",
          "label": "Payment service",
          "role": "Authorises and captures payments idempotently"
        },
        {
          "id": "fulfillment-svc",
          "label": "Fulfilment service",
          "role": "Picks a warehouse, creates shipments"
        }
      ]
    },
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "payment-svc",
          "label": "Payment service",
          "role": "Runs the payment state machine"
        },
        {
          "id": "router",
          "label": "Processor router",
          "role": "Picks an acquirer and translates to its protocol"
        },
        {
          "id": "vault",
          "label": "Card vault",
          "role": "Tokenises and detokenises card numbers inside the PCI zone"
        },
        {
          "id": "ledger-svc",
          "label": "Ledger service",
          "role": "Posts balanced double-entry records"
        },
        {
          "id": "webhook-svc",
          "label": "Webhook dispatcher",
          "role": "Delivers signed events with retries"
        }
      ]
    },
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "app",
          "label": "Shortener service",
          "role": "Creates links and serves redirects (stateless)"
        },
        {
          "id": "kgs",
          "label": "Key generation service",
          "role": "Hands out unused keys from a claimed range"
        }
      ]
    },
    {
      "slug": "rate-limiter",
      "name": "API rate limiter",
      "nodes": [
        {
          "id": "limiter",
          "label": "Rate limiter",
          "role": "Matches the request to rules and runs the algorithm (gateway plugin or sidecar)"
        },
        {
          "id": "backend",
          "label": "Backend APIs",
          "role": "The services being protected"
        },
        {
          "id": "rules-svc",
          "label": "Rules service",
          "role": "Validates and stores rule changes"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "suggest-svc",
          "label": "Suggestion service",
          "role": "Finds the shard for a prefix and returns its top-k"
        }
      ]
    },
    {
      "slug": "web-crawler",
      "name": "Web crawler",
      "nodes": [
        {
          "id": "scheduler",
          "label": "Crawl scheduler",
          "role": "Adds seeds and re-queues pages that are due for a recrawl"
        },
        {
          "id": "fetchers",
          "label": "Fetcher workers",
          "role": "Download pages with timeouts and size limits"
        },
        {
          "id": "parser",
          "label": "Parser & link extractor",
          "role": "Extracts text, links and a content fingerprint"
        }
      ]
    },
    {
      "slug": "pastebin",
      "name": "Pastebin",
      "nodes": [
        {
          "id": "app",
          "label": "Paste service",
          "role": "Creates, reads and deletes pastes"
        },
        {
          "id": "kgs",
          "label": "Key generator",
          "role": "Hands out unique random keys"
        }
      ]
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "nodes": [
        {
          "id": "meta-svc",
          "label": "Metadata service",
          "role": "Commits file versions and serves change lists"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "places-svc",
          "label": "Places & geocoding",
          "role": "Text search with distance ranking; reverse geocoding"
        },
        {
          "id": "routing-svc",
          "label": "Routing engine",
          "role": "Shortest paths on the road graph with live weights"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "backends",
          "label": "Backend services",
          "role": "Chat, notifications, live scores …"
        },
        {
          "id": "router",
          "label": "Fan-out router",
          "role": "Resolves recipients to pods"
        }
      ]
    },
    {
      "slug": "webrtc",
      "name": "Video calling (WebRTC)",
      "nodes": [
        {
          "id": "rooms",
          "label": "Room service",
          "role": "Creates rooms, assigns an SFU, issues TURN credentials"
        },
        {
          "id": "recorder",
          "label": "Recording workers",
          "role": "Mix forked streams into a file (FFmpeg)"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "catalog-svc",
          "label": "Catalogue service",
          "role": "Movies, venues and show times"
        },
        {
          "id": "seat-svc",
          "label": "Seat service",
          "role": "Seat maps and holds"
        },
        {
          "id": "booking-svc",
          "label": "Booking service",
          "role": "Turns a paid hold into a booking"
        },
        {
          "id": "payment-svc",
          "label": "Payment service",
          "role": "Charges and refunds idempotently"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "search-svc",
          "label": "Search aggregator",
          "role": "Fans out to suppliers and merges results"
        },
        {
          "id": "booking-svc",
          "label": "Booking service",
          "role": "Creates bookings and tracks status"
        },
        {
          "id": "payment-svc",
          "label": "Payment service",
          "role": "Authorise, capture, refund"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "inventory-svc",
          "label": "Flights & inventory",
          "role": "Schedules and seats per fare class"
        },
        {
          "id": "booking-svc",
          "label": "Reservations (PNR)",
          "role": "Creates and changes bookings"
        },
        {
          "id": "checkin-svc",
          "label": "Check-in & boarding",
          "role": "Seat maps, boarding passes, gate lists"
        },
        {
          "id": "ops-svc",
          "label": "Flight operations",
          "role": "Status, delays, gates, aircraft swaps"
        },
        {
          "id": "payment-svc",
          "label": "Payment service",
          "role": "Charges and refunds"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "search-svc",
          "label": "Search service",
          "role": "Geo + filter query, then availability check and ranking"
        },
        {
          "id": "listing-svc",
          "label": "Listing service",
          "role": "Listing CRUD and photo uploads"
        },
        {
          "id": "availability-svc",
          "label": "Availability service",
          "role": "Calendars and date reservations"
        },
        {
          "id": "booking-svc",
          "label": "Booking service",
          "role": "Reservation lifecycle"
        },
        {
          "id": "payment-svc",
          "label": "Payments & payouts",
          "role": "Authorise at booking, capture, pay hosts after check-in"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "listing-svc",
          "label": "Listing service",
          "role": "Create and update listings"
        },
        {
          "id": "search-svc",
          "label": "Search service",
          "role": "Geo and filter search"
        },
        {
          "id": "lead-svc",
          "label": "Contacts & visits",
          "role": "Plan checks, contact unlocks, visit scheduling"
        },
        {
          "id": "payment-svc",
          "label": "Plans & payments",
          "role": "Subscriptions, rent payments, services"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "calendar-svc",
          "label": "Calendar service",
          "role": "Create, update and expand meetings"
        },
        {
          "id": "availability-svc",
          "label": "Free/busy service",
          "role": "Merges busy intervals and finds common slots"
        },
        {
          "id": "room-svc",
          "label": "Room booking",
          "role": "Claims rooms without overlaps"
        }
      ]
    },
    {
      "slug": "car-rental",
      "name": "Car rental",
      "nodes": [
        {
          "id": "search-svc",
          "label": "Availability search",
          "role": "Classes and prices per branch and dates"
        },
        {
          "id": "pricing",
          "label": "Pricing",
          "role": "Rates by season, demand and duration"
        },
        {
          "id": "reservation-svc",
          "label": "Reservation service",
          "role": "Holds capacity and manages the rental lifecycle"
        },
        {
          "id": "fleet-svc",
          "label": "Fleet service",
          "role": "Vehicles, assignment, maintenance"
        },
        {
          "id": "payment-svc",
          "label": "Payment service",
          "role": "Deposit holds and final charges"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "discovery-svc",
          "label": "Discovery service",
          "role": "Geo search and ranking of restaurants"
        },
        {
          "id": "order-svc",
          "label": "Order service",
          "role": "Order lifecycle"
        },
        {
          "id": "payment-svc",
          "label": "Payment service",
          "role": "Charges, refunds, restaurant and rider payouts"
        },
        {
          "id": "dispatch",
          "label": "Dispatch service",
          "role": "Picks a rider by distance, load and prep time"
        }
      ]
    },
    {
      "slug": "urban-company",
      "name": "Urban Company",
      "nodes": [
        {
          "id": "catalog-svc",
          "label": "Catalogue service",
          "role": "Services, prices, offers"
        },
        {
          "id": "slot-svc",
          "label": "Slot service",
          "role": "Computes available slots and places holds"
        },
        {
          "id": "booking-svc",
          "label": "Booking service",
          "role": "Confirms bookings and tracks jobs"
        },
        {
          "id": "assignment",
          "label": "Assignment service",
          "role": "Chooses the professional"
        },
        {
          "id": "payment-svc",
          "label": "Payments & payouts",
          "role": "Customer charges, professional payouts"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "pricing",
          "label": "Pricing",
          "role": "Fare by vehicle, distance, time and demand"
        },
        {
          "id": "order-svc",
          "label": "Order service",
          "role": "Order lifecycle"
        },
        {
          "id": "dispatch",
          "label": "Dispatch",
          "role": "Finds and locks a driver, sends the offer"
        },
        {
          "id": "payment-svc",
          "label": "Payments & payouts",
          "role": "Charges, invoices, driver payouts"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "booking-svc",
          "label": "Booking service",
          "role": "Bookings and trip lifecycle"
        },
        {
          "id": "dispatch",
          "label": "Dispatch",
          "role": "Matches bookings to available drivers"
        },
        {
          "id": "driver-svc",
          "label": "Driver management",
          "role": "Onboarding, KYC, shifts, compliance"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "search-svc",
          "label": "Doctor search",
          "role": "Specialty, location and availability"
        },
        {
          "id": "booking-svc",
          "label": "Appointment service",
          "role": "Slots, holds and bookings"
        },
        {
          "id": "payment-svc",
          "label": "Payment service",
          "role": "Consultation fees and refunds"
        },
        {
          "id": "records-svc",
          "label": "Records service",
          "role": "Prescriptions and reports with access control"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "discovery",
          "label": "Discovery",
          "role": "Lists astrologers with live presence"
        },
        {
          "id": "session-svc",
          "label": "Session service",
          "role": "Starts, tracks and ends sessions"
        },
        {
          "id": "wallet-svc",
          "label": "Wallet service",
          "role": "Balance, reservations and top-ups"
        },
        {
          "id": "meter",
          "label": "Billing meter",
          "role": "Charges each minute; ends sessions on low balance"
        },
        {
          "id": "payment-svc",
          "label": "Top-ups & payouts",
          "role": "Wallet top-ups, astrologer payouts"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "qa-svc",
          "label": "Q&A service",
          "role": "Questions, answers, comments"
        },
        {
          "id": "vote-svc",
          "label": "Vote service",
          "role": "Records votes and updates counters"
        },
        {
          "id": "feed-svc",
          "label": "Feed service",
          "role": "Assembles and ranks each user's feed"
        },
        {
          "id": "search-svc",
          "label": "Search service",
          "role": "Search and duplicate detection"
        },
        {
          "id": "fanout",
          "label": "Fan-out workers",
          "role": "Push new content to topic followers' feeds"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "profile-svc",
          "label": "Profile service",
          "role": "Profiles and settings"
        },
        {
          "id": "graph-svc",
          "label": "Graph service",
          "role": "Connections and degree queries"
        },
        {
          "id": "feed-svc",
          "label": "Feed service",
          "role": "Collects and ranks posts"
        },
        {
          "id": "jobs-svc",
          "label": "Jobs service",
          "role": "Job search, applications"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "decision-svc",
          "label": "Credit decision",
          "role": "Eligibility and approval at checkout"
        },
        {
          "id": "credit-svc",
          "label": "Credit & loans",
          "role": "Limits, loans, refunds"
        },
        {
          "id": "payment-svc",
          "label": "Payments",
          "role": "Merchant settlement, auto-debit, collections"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "oms",
          "label": "Order management (OMS)",
          "role": "Validates, tracks and routes orders"
        },
        {
          "id": "rms",
          "label": "Risk management (RMS)",
          "role": "Margin, limits and exposure checks"
        },
        {
          "id": "exchange-gw",
          "label": "Exchange gateway",
          "role": "FIX sessions with exchanges"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "ingest",
          "label": "Ingest service",
          "role": "Validates, orders and dedupes events"
        },
        {
          "id": "api",
          "label": "Scores API",
          "role": "Snapshots and history"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "producers",
          "label": "Product services",
          "role": "Order, chat and marketing services emit notification requests"
        },
        {
          "id": "prefs",
          "label": "Preference service",
          "role": "Channel opt-ins, quiet hours, locale and unsubscribes"
        },
        {
          "id": "push-worker",
          "label": "Push worker",
          "role": "Batches compatible messages, enforces per-user limits and retries"
        },
        {
          "id": "email-worker",
          "label": "Email / SMS worker",
          "role": "Renders templates and manages provider connections"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "producers",
          "label": "Producer services",
          "role": "Create and update jobs through the API"
        },
        {
          "id": "dispatcher",
          "label": "Dispatcher",
          "role": "Pops due entries, creates runs and enqueues them"
        },
        {
          "id": "workers",
          "label": "Worker fleet",
          "role": "Claims runs, executes handlers and reports results"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "sequencer",
          "label": "Sequencer",
          "role": "Validates ops, assigns a server sequence and updates hot state"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "meta",
          "label": "Metadata service",
          "role": "Files, folders, versions and permissions"
        },
        {
          "id": "upload",
          "label": "Upload service",
          "role": "Creates resumable sessions and verifies chunks"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "ranker",
          "label": "Ranker",
          "role": "Textual, link, freshness and learned relevance"
        },
        {
          "id": "suggest",
          "label": "Autocomplete",
          "role": "Prefix completions from query logs"
        },
        {
          "id": "crawler",
          "label": "Crawler fleet",
          "role": "Fetches pages politely and in parallel"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "geo",
          "label": "Geo service",
          "role": "Turns a radius into cells and fetches place ids"
        },
        {
          "id": "place",
          "label": "Place service",
          "role": "Details, hours, categories and ownership"
        },
        {
          "id": "reviews",
          "label": "Review service",
          "role": "Writes reviews and maintains aggregates"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "adservers",
          "label": "Ad servers & SDKs",
          "role": "Emit impression and click events"
        }
      ]
    },
    {
      "slug": "message-broker",
      "name": "Message broker internals",
      "nodes": [
        {
          "id": "producer",
          "label": "Producers",
          "role": "Batch and compress records, choose a partition"
        },
        {
          "id": "consumer",
          "label": "Consumers",
          "role": "Fetch batches, process and commit offsets"
        },
        {
          "id": "group-coordinator",
          "label": "Group coordinator",
          "role": "Membership, generations and partition assignment"
        },
        {
          "id": "schema-registry",
          "label": "Schema registry",
          "role": "Versioned schemas with compatibility checks"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "triggers",
          "label": "GitHub / Slack / UI",
          "role": "Task sources and the web console"
        },
        {
          "id": "agents",
          "label": "Agent workers",
          "role": "Planner, coder, tester and reviewer loops"
        },
        {
          "id": "sandbox-mgr",
          "label": "Sandbox manager",
          "role": "Provisions and reaps MicroVMs"
        },
        {
          "id": "llm-router",
          "label": "LLM router",
          "role": "Model choice, caching and failover"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "planner",
          "label": "Lead research agent",
          "role": "Plans the sub-question DAG and dispatches workers"
        },
        {
          "id": "fetcher",
          "label": "Page fetcher",
          "role": "Downloads and normalises pages, with a headless fallback"
        },
        {
          "id": "verifier",
          "label": "Claim + NLI verifier",
          "role": "Extracts quotes and checks entailment"
        },
        {
          "id": "synth",
          "label": "Report synthesizer",
          "role": "Writes from verified claim ids only"
        },
        {
          "id": "llm-router",
          "label": "LLM router",
          "role": "Planner, verifier and synthesizer models"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "pii",
          "label": "PII redaction proxy",
          "role": "Strips PANs, SSNs and secrets before prompts"
        },
        {
          "id": "agent",
          "label": "Support agent",
          "role": "Classifies, diagnoses and proposes actions"
        },
        {
          "id": "crm",
          "label": "Billing / Auth / CRM",
          "role": "Refunds, invoices, passwords and seats"
        },
        {
          "id": "llm-router",
          "label": "LLM router",
          "role": "Small model for triage, larger for planning"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "investigator",
          "label": "Investigation agent",
          "role": "Gathers evidence, queries, proposes a JE"
        },
        {
          "id": "llm",
          "label": "LLM gateway",
          "role": "Private, zero-retention models"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "agent",
          "label": "SRE agent",
          "role": "Forms hypotheses and proposes runbooks"
        },
        {
          "id": "k8s",
          "label": "Kubernetes API",
          "role": "Pods, HPA, rollout and events"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "browser-pool",
          "label": "Chromium pool",
          "role": "Isolated browser sessions with Playwright"
        },
        {
          "id": "dom",
          "label": "Set-of-marks injector",
          "role": "Numbers interactive nodes and redacts sensitive fields"
        }
      ]
    },
    {
      "slug": "procurement-negotiator",
      "name": "Procurement negotiator",
      "nodes": [
        {
          "id": "buyer",
          "label": "Privileged buyer agent",
          "role": "Decides counter-offers from sanitised quotes and ERP rules"
        },
        {
          "id": "optimizer",
          "label": "Landed-cost optimizer",
          "role": "Unit price + freight + duties + lead-time risk"
        },
        {
          "id": "llm",
          "label": "LLM gateway",
          "role": "Extraction and negotiation drafting"
        }
      ]
    },
    {
      "slug": "agent-harness-runtime",
      "name": "Agent harness runtime",
      "nodes": [
        {
          "id": "sdk",
          "label": "Client SDK",
          "role": "Starts runs and streams events"
        },
        {
          "id": "workers",
          "label": "Stateless workers",
          "role": "Reconstruct state and execute the next step"
        },
        {
          "id": "llm-router",
          "label": "LLM router",
          "role": "Model choice, caching and failover"
        },
        {
          "id": "replay",
          "label": "Replay / fork",
          "role": "Loads the log and branches at a sequence"
        }
      ]
    },
    {
      "slug": "mcp-gateway",
      "name": "MCP tool gateway",
      "nodes": [
        {
          "id": "harness",
          "label": "Agent harness",
          "role": "Calls the meta-tool and invokes tools"
        },
        {
          "id": "mcp-fleet",
          "label": "MCP server fleet",
          "role": "The actual tools (HTTP/SSE/stdio)"
        }
      ]
    },
    {
      "slug": "agent-evalops",
      "name": "Agent EvalOps",
      "nodes": [
        {
          "id": "mock-env",
          "label": "Deterministic mock env",
          "role": "Seeded services and databases per task"
        },
        {
          "id": "harness",
          "label": "Harness under test",
          "role": "The agent runtime from the candidate SHA"
        },
        {
          "id": "graders",
          "label": "Tiered graders",
          "role": "State diff, trajectory metrics and safety checks"
        },
        {
          "id": "stats",
          "label": "Stats engine",
          "role": "Bootstrap confidence intervals and regression tests"
        }
      ]
    },
    {
      "slug": "llm-router",
      "name": "LLM router",
      "nodes": [
        {
          "id": "client",
          "label": "Client / harness",
          "role": "Calls the OpenAI-compatible API"
        },
        {
          "id": "adapters",
          "label": "Provider adapters",
          "role": "Normalise errors, streaming and token counts"
        },
        {
          "id": "vllm",
          "label": "Self-hosted vLLM",
          "role": "Fine-tuned and private models"
        }
      ]
    },
    {
      "slug": "agent-observability",
      "name": "Agent observability",
      "nodes": [
        {
          "id": "sdk",
          "label": "OTel GenAI SDK",
          "role": "Emits spans asynchronously from the agent"
        },
        {
          "id": "cost",
          "label": "Cost attribution",
          "role": "Joins spans with prices into rollups"
        }
      ]
    },
    {
      "slug": "sandbox-execution",
      "name": "Sandboxed code execution",
      "nodes": [
        {
          "id": "scheduler",
          "label": "Pool scheduler",
          "role": "Admission, placement and lifecycle"
        },
        {
          "id": "guest",
          "label": "Guest daemon",
          "role": "Runs commands over vsock and streams output"
        }
      ]
    },
    {
      "slug": "guardrails-harness",
      "name": "Guardrails harness",
      "nodes": [
        {
          "id": "fast-filters",
          "label": "Tier-1 filters",
          "role": "Regex, Presidio PII and a small DeBERTa classifier"
        },
        {
          "id": "llm",
          "label": "LLM",
          "role": "The model being protected"
        },
        {
          "id": "tool-validator",
          "label": "Tool-call taint validator",
          "role": "Blocks privileged calls built from untrusted output"
        },
        {
          "id": "redactor",
          "label": "Sliding-window redactor",
          "role": "Buffers 12 tokens before flushing masked text"
        }
      ]
    },
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "connectors",
          "label": "Enterprise connectors",
          "role": "Drive, Confluence, Slack, Jira and uploads"
        },
        {
          "id": "fusion",
          "label": "RRF fusion",
          "role": "Merges the three ranked lists"
        },
        {
          "id": "generator",
          "label": "Answer generator",
          "role": "Cites chunk ids and page numbers"
        },
        {
          "id": "llm-router",
          "label": "LLM gateway",
          "role": "Model choice for synthesis"
        }
      ]
    },
    {
      "slug": "voice-assistant",
      "name": "Voice AI assistant",
      "nodes": [
        {
          "id": "vad",
          "label": "VAD + turn detector",
          "role": "End-of-turn, barge-in and speech start"
        },
        {
          "id": "llm",
          "label": "Fast LLM",
          "role": "Reply planning with a small time-to-first-token"
        }
      ]
    },
    {
      "slug": "creative-studio",
      "name": "Creative studio",
      "nodes": [
        {
          "id": "brand-context",
          "label": "Brand context & LoRA registry",
          "role": "Conditions prompts with the brand's models and assets"
        },
        {
          "id": "gpu-pool",
          "label": "GPU pool",
          "role": "Leased accelerators with model caches"
        },
        {
          "id": "safety",
          "label": "Safety / trademark gate",
          "role": "NSFW, brand and perceptual-hash checks"
        },
        {
          "id": "c2pa",
          "label": "C2PA signer",
          "role": "Signs provenance manifests"
        }
      ]
    },
    {
      "slug": "invoice-extraction",
      "name": "Invoice extraction",
      "nodes": [
        {
          "id": "splitter",
          "label": "Page splitter",
          "role": "Separates pages and detects rotation"
        },
        {
          "id": "validator",
          "label": "Deterministic validator",
          "role": "Line items + tax − discount == total; schema check"
        }
      ]
    },
    {
      "slug": "code-copilot",
      "name": "Codebase copilot",
      "nodes": [
        {
          "id": "assembler",
          "label": "Prefix / FIM assembler",
          "role": "Retrieval, prompt layout and request ids"
        },
        {
          "id": "vllm",
          "label": "vLLM / SGLang cluster",
          "role": "Batched inference with radix attention"
        },
        {
          "id": "gpu-pool",
          "label": "GPU pool",
          "role": "Accelerators with model weights resident"
        }
      ]
    }
  ],
  "serverless": [
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "media-workers",
          "label": "Image processing",
          "role": "Create thumbnails and resized versions"
        }
      ]
    },
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "cleanup",
          "label": "Expiry cleanup",
          "role": "Deletes expired links in the background"
        }
      ]
    },
    {
      "slug": "pastebin",
      "name": "Pastebin",
      "nodes": [
        {
          "id": "cleanup",
          "label": "Expiry cleanup",
          "role": "Deletes expired pastes"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "charts",
          "label": "Chart computation",
          "role": "Birth charts from date, time and place"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "microvms",
          "label": "Firecracker MicroVMs",
          "role": "Disposable isolated execution per run"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "sandbox",
          "label": "Read-only sandbox",
          "role": "Bounded SQL and Python with no write access"
        }
      ]
    },
    {
      "slug": "agent-evalops",
      "name": "Agent EvalOps",
      "nodes": [
        {
          "id": "sandbox",
          "label": "Eval sandboxes",
          "role": "Isolated environments for each trajectory"
        }
      ]
    },
    {
      "slug": "sandbox-execution",
      "name": "Sandboxed code execution",
      "nodes": [
        {
          "id": "pool",
          "label": "Warm MicroVM snapshots",
          "role": "Paused Firecracker VMs ready to restore"
        }
      ]
    }
  ],
  "realtime-gateway": [
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "chat-gw",
          "label": "Chat servers",
          "role": "Hold user connections; receive, store and push messages"
        }
      ]
    },
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "rt-gateway",
          "label": "Real-time gateway",
          "role": "Persistent connections for GPS pings, offers and live tracking"
        }
      ]
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "nodes": [
        {
          "id": "notify",
          "label": "Notification service",
          "role": "Tells connected devices that their folders changed"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "gateway",
          "label": "Gateway pods (Go)",
          "role": "Hold sockets, verify tokens, push events"
        }
      ]
    },
    {
      "slug": "webrtc",
      "name": "Video calling (WebRTC)",
      "nodes": [
        {
          "id": "signal",
          "label": "Signalling service",
          "role": "Relays offers, answers and ICE candidates"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "status",
          "label": "Live status",
          "role": "Pushes flight status to apps"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "messaging",
          "label": "Messaging",
          "role": "Guest–host chat"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "chat",
          "label": "Chat",
          "role": "Owner–tenant messaging"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "rt",
          "label": "Real-time gateway",
          "role": "Rider GPS in; live tracking and order offers out"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "rt",
          "label": "Real-time gateway",
          "role": "Driver GPS and offers, customer tracking"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "rt",
          "label": "Real-time gateway",
          "role": "GPS, offers, live tracking"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "signal",
          "label": "Call signalling & chat",
          "role": "WebRTC signalling and in-call chat"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "chat",
          "label": "Chat gateway",
          "role": "Session messages and timers"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "messaging",
          "label": "Messaging",
          "role": "Real-time conversations"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "ws",
          "label": "Streaming gateway",
          "role": "Pushes quotes and order updates to clients"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "ws",
          "label": "Live gateway",
          "role": "Pushes updates to subscribers"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "realtime",
          "label": "Realtime gateway",
          "role": "Pushes inbox updates over WebSocket"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "ws",
          "label": "WebSocket gateway",
          "role": "Sticky connections, auth and per-document subscriptions"
        }
      ]
    }
  ],
  "media-transcoder": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "transcoder",
          "label": "Transcoding workers",
          "role": "Encode 240p–4K renditions and HLS/DASH segments in parallel"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "encoder",
          "label": "Encoding pipeline",
          "role": "Splits masters into chunks and encodes them in parallel"
        }
      ]
    }
  ],
  "object-storage": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "video-store",
          "label": "Video storage",
          "role": "Raw uploads, encoded segments and thumbnails"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "media-store",
          "label": "Media storage",
          "role": "Masters and every encoded rendition"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "media-store",
          "label": "Media storage",
          "role": "Original and resized photos and videos"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "media-store",
          "label": "Media storage",
          "role": "Uploaded images and video"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "media-store",
          "label": "Media storage",
          "role": "Encrypted attachments"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "image-store",
          "label": "Product images",
          "role": "Original and resized images"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "log-archive",
          "label": "Log archive",
          "role": "Days of query history for rebuilding"
        }
      ]
    },
    {
      "slug": "web-crawler",
      "name": "Web crawler",
      "nodes": [
        {
          "id": "page-store",
          "label": "Page store",
          "role": "Raw fetched pages"
        }
      ]
    },
    {
      "slug": "pastebin",
      "name": "Pastebin",
      "nodes": [
        {
          "id": "blob",
          "label": "Paste content",
          "role": "The text itself"
        }
      ]
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "nodes": [
        {
          "id": "blocks",
          "label": "Block storage",
          "role": "Content-addressed 4 MB blocks"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "tiles",
          "label": "Tile storage",
          "role": "Pre-rendered vector tiles"
        }
      ]
    },
    {
      "slug": "webrtc",
      "name": "Video calling (WebRTC)",
      "nodes": [
        {
          "id": "recordings",
          "label": "Recordings",
          "role": "Finished recordings"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "photos",
          "label": "Photos",
          "role": "Original and resized images"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "photos",
          "label": "Photos",
          "role": "Uploaded images"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "pod-store",
          "label": "Proof of delivery",
          "role": "Photos and signatures"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "documents",
          "label": "Driver documents",
          "role": "Encrypted KYC files"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "records",
          "label": "Encrypted records",
          "role": "Health documents"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "templates",
          "label": "Template store",
          "role": "Versioned copy per channel and locale"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "payload",
          "label": "Payload store",
          "role": "Job bodies read by workers"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "snapshot-store",
          "label": "Snapshot store",
          "role": "Materialised document state per version"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "blob",
          "label": "Blob store",
          "role": "Durable content-addressed file bytes"
        },
        {
          "id": "previews",
          "label": "Preview store",
          "role": "Thumbnails and transcoded previews"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "raw",
          "label": "Raw page store",
          "role": "Fetched HTML, headers and timestamps"
        }
      ]
    },
    {
      "slug": "message-broker",
      "name": "Message broker internals",
      "nodes": [
        {
          "id": "log",
          "label": "Partition log (segments)",
          "role": "Sequential segment files on disk; tiered to object storage"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "repo-cache",
          "label": "Repo cache",
          "role": "Shallow clones and AST maps reused across runs"
        },
        {
          "id": "artifacts",
          "label": "Trace artifacts",
          "role": "Prompts, stdout, diffs and test reports"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "report-store",
          "label": "Report store",
          "role": "Markdown, PDF and the claim map"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "audit",
          "label": "Immutable audit log",
          "role": "WORM evidence of every step"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "screenshots",
          "label": "Screenshot store",
          "role": "Redacted frames and AX trees with a TTL"
        }
      ]
    },
    {
      "slug": "agent-harness-runtime",
      "name": "Agent harness runtime",
      "nodes": [
        {
          "id": "artifacts",
          "label": "Run artifacts",
          "role": "Prompts, tool output and final state"
        }
      ]
    },
    {
      "slug": "agent-evalops",
      "name": "Agent EvalOps",
      "nodes": [
        {
          "id": "artifacts",
          "label": "Trajectory artifacts",
          "role": "Logs, diffs and transcripts"
        }
      ]
    },
    {
      "slug": "agent-observability",
      "name": "Agent observability",
      "nodes": [
        {
          "id": "s3",
          "label": "S3 Parquet payloads",
          "role": "Large prompts and completions"
        }
      ]
    },
    {
      "slug": "sandbox-execution",
      "name": "Sandboxed code execution",
      "nodes": [
        {
          "id": "artifacts",
          "label": "Artifact store",
          "role": "Uploaded outputs and signed URLs"
        },
        {
          "id": "images",
          "label": "VM images & packages",
          "role": "Base images and preinstalled wheels"
        }
      ]
    },
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "document-store",
          "label": "Document store",
          "role": "Raw and parsed files"
        }
      ]
    },
    {
      "slug": "video-analysis",
      "name": "Video analysis pipeline",
      "nodes": [
        {
          "id": "frame-store",
          "label": "Frame / clip store",
          "role": "Evidence clips with a TTL"
        }
      ]
    },
    {
      "slug": "creative-studio",
      "name": "Creative studio",
      "nodes": [
        {
          "id": "asset-store",
          "label": "Asset store",
          "role": "Raw generated media"
        }
      ]
    },
    {
      "slug": "invoice-extraction",
      "name": "Invoice extraction",
      "nodes": [
        {
          "id": "document-store",
          "label": "Document store",
          "role": "Original PDFs and page images"
        }
      ]
    }
  ],
  "relational-db": [
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "account-db",
          "label": "Accounts DB",
          "role": "Accounts, plans and billing"
        },
        {
          "id": "catalog-db",
          "label": "Catalogue DB",
          "role": "Title and episode metadata"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "main-db",
          "label": "Users, posts & follows",
          "role": "Sharded by user, with read replicas"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "user-db",
          "label": "Users & follows",
          "role": "Profiles and the follow graph"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "user-db",
          "label": "Users & groups",
          "role": "Accounts, conversations and memberships"
        }
      ]
    },
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "trip-db",
          "label": "Trips & accounts",
          "role": "Rides, riders, drivers and payments, sharded by city"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "order-db",
          "label": "Orders",
          "role": "Orders and their status history"
        },
        {
          "id": "inventory-db",
          "label": "Inventory",
          "role": "Available and reserved stock per warehouse"
        }
      ]
    },
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "txn-db",
          "label": "Transactions",
          "role": "Payments, refunds and disputes"
        },
        {
          "id": "ledger-db",
          "label": "Ledger",
          "role": "Append-only double-entry journal"
        }
      ]
    },
    {
      "slug": "rate-limiter",
      "name": "API rate limiter",
      "nodes": [
        {
          "id": "rules-db",
          "label": "Rules DB",
          "role": "All rate-limit rules"
        }
      ]
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "nodes": [
        {
          "id": "meta-db",
          "label": "Metadata & journal",
          "role": "File versions and per-folder change log"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "booking-db",
          "label": "Bookings & seats",
          "role": "Source of truth for sold seats"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "booking-db",
          "label": "Bookings",
          "role": "Bookings and their steps"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "inventory-db",
          "label": "Inventory",
          "role": "Seats sold per flight and class"
        },
        {
          "id": "pnr-db",
          "label": "Bookings",
          "role": "PNRs, tickets and seats"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "main-db",
          "label": "Listings, calendars & reservations",
          "role": "Sharded by listing"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "main-db",
          "label": "Listings, users & plans",
          "role": "Transactional data"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "calendar-db",
          "label": "Events & rooms",
          "role": "Meetings, attendees and room bookings"
        }
      ]
    },
    {
      "slug": "car-rental",
      "name": "Car rental",
      "nodes": [
        {
          "id": "main-db",
          "label": "Inventory, reservations & fleet",
          "role": "Source of truth"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "order-db",
          "label": "Orders",
          "role": "Orders by city"
        }
      ]
    },
    {
      "slug": "urban-company",
      "name": "Urban Company",
      "nodes": [
        {
          "id": "main-db",
          "label": "Bookings & schedules",
          "role": "Source of truth"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "order-db",
          "label": "Orders",
          "role": "Orders by city"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "main-db",
          "label": "Drivers, bookings & shifts",
          "role": "Source of truth"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "main-db",
          "label": "Appointments & slots",
          "role": "Source of truth"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "ledger",
          "label": "Wallet ledger",
          "role": "Double-entry wallet movements"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "main-db",
          "label": "Questions, answers & follows",
          "role": "Sharded relational store"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "main-db",
          "label": "Profiles & jobs",
          "role": "Sharded by member / company"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "ledger",
          "label": "Ledger & credit lines",
          "role": "Double-entry ledger and limits"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "order-db",
          "label": "Orders & trades",
          "role": "Order book of record"
        },
        {
          "id": "ledger",
          "label": "Funds & positions",
          "role": "Ledger and holdings"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "job-db",
          "label": "Job definitions",
          "role": "Durable schedule, payload pointer and state per job"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "metadb",
          "label": "Document metadata",
          "role": "Title, owner, folder and snapshot pointer"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "ledger",
          "label": "Billing ledger",
          "role": "Immutable invoice lines"
        },
        {
          "id": "admeta",
          "label": "Campaign metadata",
          "role": "Ad → campaign → advertiser mapping"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "action-db",
          "label": "Action ledger",
          "role": "Idempotency keys and external references"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "meta",
          "label": "Break metadata",
          "role": "Status, root cause and proposed entries"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "job-db",
          "label": "Job store",
          "role": "Jobs, steps and session references"
        }
      ]
    },
    {
      "slug": "procurement-negotiator",
      "name": "Procurement negotiator",
      "nodes": [
        {
          "id": "erp",
          "label": "ERP",
          "role": "Inventory, reorder points and vendor master"
        },
        {
          "id": "po",
          "label": "Purchase orders",
          "role": "Committed orders and ERP references"
        }
      ]
    },
    {
      "slug": "agent-harness-runtime",
      "name": "Agent harness runtime",
      "nodes": [
        {
          "id": "meta",
          "label": "Run metadata",
          "role": "Runs, forks, HITL and idempotency rows"
        }
      ]
    },
    {
      "slug": "mcp-gateway",
      "name": "MCP tool gateway",
      "nodes": [
        {
          "id": "registry",
          "label": "Tool registry",
          "role": "Schemas, scopes, versions and health"
        }
      ]
    },
    {
      "slug": "agent-observability",
      "name": "Agent observability",
      "nodes": [
        {
          "id": "pricing",
          "label": "Model price table",
          "role": "Effective-dated rates per token type"
        }
      ]
    },
    {
      "slug": "creative-studio",
      "name": "Creative studio",
      "nodes": [
        {
          "id": "provenance",
          "label": "Provenance table",
          "role": "Prompt, seed, model hash and manifest"
        }
      ]
    },
    {
      "slug": "invoice-extraction",
      "name": "Invoice extraction",
      "nodes": [
        {
          "id": "results",
          "label": "Extraction results",
          "role": "Final fields and review state"
        }
      ]
    }
  ],
  "nosql-db": [
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "product-db",
          "label": "Product catalogue",
          "role": "All product data"
        },
        {
          "id": "cart-db",
          "label": "Carts",
          "role": "One document per user"
        }
      ]
    },
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "db",
          "label": "Link store",
          "role": "All short-key mappings"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "trie-store",
          "label": "Trie shards",
          "role": "Serialised tries, sharded by prefix range"
        }
      ]
    },
    {
      "slug": "web-crawler",
      "name": "Web crawler",
      "nodes": [
        {
          "id": "fingerprints",
          "label": "Content fingerprints",
          "role": "Detects duplicate content"
        }
      ]
    },
    {
      "slug": "pastebin",
      "name": "Pastebin",
      "nodes": [
        {
          "id": "meta-db",
          "label": "Paste metadata",
          "role": "key → content location and expiry"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "pending",
          "label": "Pending events",
          "role": "Events for offline users"
        }
      ]
    }
  ],
  "wide-column-db": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "metadata-db",
          "label": "Metadata DB",
          "role": "Videos, comments and likes, partitioned by videoId"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "history-db",
          "label": "Viewing history (Cassandra)",
          "role": "Every profile's watch progress"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "activity-db",
          "label": "Likes & comments",
          "role": "High-volume activity per post"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "tweet-store",
          "label": "Tweet store",
          "role": "All tweets, plus a per-author index"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "message-db",
          "label": "Message store",
          "role": "Every message, partitioned by conversation"
        }
      ]
    },
    {
      "slug": "web-crawler",
      "name": "Web crawler",
      "nodes": [
        {
          "id": "url-db",
          "label": "URL metadata",
          "role": "Status and schedule for every known URL"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "votes-db",
          "label": "Votes & activity",
          "role": "High-volume activity"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "posts-db",
          "label": "Posts",
          "role": "Member posts and activity"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "delivery-db",
          "label": "Delivery state",
          "role": "Per-attempt status with a 90-day TTL"
        },
        {
          "id": "inbox",
          "label": "In-app inbox",
          "role": "Per-user feed and read state"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "run-db",
          "label": "Run history",
          "role": "State per attempt with a 30-day TTL"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "history-db",
          "label": "History & versions",
          "role": "Restore points and audit trail"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "metadb",
          "label": "Metadata store",
          "role": "Billions of file and folder rows"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "docstore",
          "label": "Document store",
          "role": "Forward index and quality signals"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "place-db",
          "label": "Place store",
          "role": "Every place row, sharded by id"
        },
        {
          "id": "review-db",
          "label": "Review store",
          "role": "Reviews by place and time"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "state",
          "label": "Aggregator state",
          "role": "Counters, timers and checkpoints"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "ledger",
          "label": "Internal ledger",
          "role": "Positions, cash and corporate actions"
        }
      ]
    }
  ],
  "cache": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "cache",
          "label": "Hot metadata cache",
          "role": "Popular video metadata and view/like counters"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "cache",
          "label": "EVCache",
          "role": "Distributed cache for metadata, rows and sessions"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "feed-cache",
          "label": "Feed cache",
          "role": "A list of recent post IDs per user"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "timeline-cache",
          "label": "Home timelines",
          "role": "Recent tweet IDs per user"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "sessions",
          "label": "Session registry",
          "role": "userId → chat server, plus presence"
        }
      ]
    },
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "geo-index",
          "label": "Geo index",
          "role": "Driver positions bucketed by S2 cell; also holds assignment locks"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "product-cache",
          "label": "Product cache",
          "role": "Hot product pages and prices"
        }
      ]
    },
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "idempotency",
          "label": "Idempotency store",
          "role": "Remembers each request key and its response"
        }
      ]
    },
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "cache",
          "label": "Hot links cache",
          "role": "key → URL for popular links"
        }
      ]
    },
    {
      "slug": "rate-limiter",
      "name": "API rate limiter",
      "nodes": [
        {
          "id": "counters",
          "label": "Counter store",
          "role": "Shared counters and token buckets, updated atomically with Lua scripts"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "hot-cache",
          "label": "Hot prefix cache",
          "role": "In-memory top-k for the most typed prefixes"
        }
      ]
    },
    {
      "slug": "web-crawler",
      "name": "Web crawler",
      "nodes": [
        {
          "id": "dns-cache",
          "label": "DNS & robots cache",
          "role": "Resolved IPs, robots.txt rules and per-host rate limits"
        },
        {
          "id": "seen-urls",
          "label": "Seen-URL Bloom filter",
          "role": "Fast 'have we queued this before?' check"
        }
      ]
    },
    {
      "slug": "pastebin",
      "name": "Pastebin",
      "nodes": [
        {
          "id": "cache",
          "label": "Cache",
          "role": "Hot paste metadata and small contents"
        }
      ]
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "nodes": [
        {
          "id": "meta-cache",
          "label": "Metadata cache",
          "role": "Hot folder listings and block-exists checks"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "speeds",
          "label": "Live speeds",
          "role": "Current speed per road segment"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "registry",
          "label": "Connection registry",
          "role": "userId → pod, rooms and presence"
        }
      ]
    },
    {
      "slug": "webrtc",
      "name": "Video calling (WebRTC)",
      "nodes": [
        {
          "id": "room-state",
          "label": "Room state",
          "role": "Participants and assigned media server"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "holds",
          "label": "Seat holds",
          "role": "Short-lived locks per seat (TTL)"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "fare-cache",
          "label": "Fare & rate cache",
          "role": "Recent supplier answers with short TTLs"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "freebusy-cache",
          "label": "Free/busy cache",
          "role": "Busy intervals per user per day"
        }
      ]
    },
    {
      "slug": "car-rental",
      "name": "Car rental",
      "nodes": [
        {
          "id": "availability-cache",
          "label": "Availability cache",
          "role": "Remaining capacity per branch, class and day"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "menu-cache",
          "label": "Menu cache",
          "role": "Menus and item availability"
        },
        {
          "id": "geo-index",
          "label": "Rider geo index",
          "role": "Free riders by map cell"
        }
      ]
    },
    {
      "slug": "urban-company",
      "name": "Urban Company",
      "nodes": [
        {
          "id": "slot-cache",
          "label": "Slot capacity & holds",
          "role": "Capacity per zone and short-lived holds"
        },
        {
          "id": "pro-geo",
          "label": "Professional locations",
          "role": "Home bases and live positions by cell"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "geo-index",
          "label": "Driver geo index",
          "role": "Free drivers by vehicle type and cell"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "geo-index",
          "label": "Driver geo index",
          "role": "Online drivers by cell and skill"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "slot-holds",
          "label": "Slot holds",
          "role": "Short-lived holds during payment"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "presence",
          "label": "Presence",
          "role": "Online/busy status"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "counters",
          "label": "Counters & feeds",
          "role": "Vote counts and pre-built feeds"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "feed-cache",
          "label": "Feed cache",
          "role": "Recent post IDs per member"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "quote-cache",
          "label": "Quote cache",
          "role": "Latest quote per symbol"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "state",
          "label": "Match state",
          "role": "Latest score per match"
        }
      ]
    },
    {
      "slug": "redis",
      "name": "Redis Cluster",
      "nodes": [
        {
          "id": "proxy",
          "label": "Cluster endpoint / smart client",
          "role": "Maps each key to its slot and the node that owns it"
        },
        {
          "id": "failover",
          "label": "Failure detection (cluster bus)",
          "role": "Nodes gossip health; a majority of primaries vote to promote a replica"
        },
        {
          "id": "primary-1",
          "label": "Primary A (slots 0–5460)",
          "role": "Owns a third of the slots; handles writes"
        },
        {
          "id": "replica-1",
          "label": "Replica A",
          "role": "Copy of A; can serve reads and take over"
        },
        {
          "id": "primary-2",
          "label": "Primary B (slots 5461–10922)",
          "role": "Owns a third of the slots; handles writes"
        },
        {
          "id": "replica-2",
          "label": "Replica B",
          "role": "Copy of B"
        },
        {
          "id": "primary-3",
          "label": "Primary C (slots 10923–16383)",
          "role": "Owns a third of the slots; handles writes"
        },
        {
          "id": "replica-3",
          "label": "Replica C",
          "role": "Copy of C"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "dedupe",
          "label": "Dedupe store",
          "role": "Idempotency keys with a TTL so retries collapse"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "timer",
          "label": "Due index",
          "role": "Sharded sorted set of nextRunAt → jobId"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "presence",
          "label": "Presence store",
          "role": "Cursors and selections with a TTL"
        },
        {
          "id": "hot-cache",
          "label": "Hot document state",
          "role": "In-memory CRDT state for documents with active editors"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "dedupe",
          "label": "Dedupe index",
          "role": "content hash → blob key"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "cache",
          "label": "Query cache",
          "role": "Popular query → result page"
        },
        {
          "id": "suggest-cache",
          "label": "Suggestion trie",
          "role": "In-memory prefix counts"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "cache",
          "label": "Query cache",
          "role": "cell + category + radius → place ids"
        },
        {
          "id": "geo-index",
          "label": "Geo index",
          "role": "In-memory cellId → place ids postings"
        },
        {
          "id": "ratings",
          "label": "Rating aggregates",
          "role": "Average, count and histogram per place"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "dedupe",
          "label": "Dedupe store",
          "role": "eventId seen recently"
        },
        {
          "id": "cache",
          "label": "Dashboard cache",
          "role": "Top campaigns and time ranges"
        }
      ]
    },
    {
      "slug": "message-broker",
      "name": "Message broker internals",
      "nodes": [
        {
          "id": "index",
          "label": "Offset index",
          "role": "Sparse offset → file position map"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "cache",
          "label": "Research cache",
          "role": "Repeated sub-queries and page fetches"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "cache",
          "label": "Answer cache",
          "role": "Repeated questions and KB hits"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "cooldown",
          "label": "Cooldown locks",
          "role": "One action per service per 15 minutes"
        }
      ]
    },
    {
      "slug": "agent-harness-runtime",
      "name": "Agent harness runtime",
      "nodes": [
        {
          "id": "cache",
          "label": "Prompt cache",
          "role": "Reused prefixes across turns"
        }
      ]
    },
    {
      "slug": "mcp-gateway",
      "name": "MCP tool gateway",
      "nodes": [
        {
          "id": "cache",
          "label": "Read cache",
          "role": "Idempotent read-only results with a TTL"
        }
      ]
    },
    {
      "slug": "llm-router",
      "name": "LLM router",
      "nodes": [
        {
          "id": "semantic-cache",
          "label": "Semantic cache",
          "role": "Tenant-bucketed exact and embedding matches"
        }
      ]
    },
    {
      "slug": "guardrails-harness",
      "name": "Guardrails harness",
      "nodes": [
        {
          "id": "cache",
          "label": "Classifier cache",
          "role": "Scores keyed by text hash"
        }
      ]
    },
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "cache",
          "label": "Query cache",
          "role": "Repeated queries per permission set"
        }
      ]
    },
    {
      "slug": "voice-assistant",
      "name": "Voice AI assistant",
      "nodes": [
        {
          "id": "cache",
          "label": "Filler phrases",
          "role": "Natural pre-recorded masking lines"
        }
      ]
    },
    {
      "slug": "invoice-extraction",
      "name": "Invoice extraction",
      "nodes": [
        {
          "id": "cache",
          "label": "OCR / model cache",
          "role": "Duplicate pages and reprocesses"
        }
      ]
    },
    {
      "slug": "code-copilot",
      "name": "Codebase copilot",
      "nodes": [
        {
          "id": "kv-cache",
          "label": "Radix KV prefix cache",
          "role": "Reuses the static prompt prefix"
        }
      ]
    }
  ],
  "search": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "search-index",
          "label": "Search index",
          "role": "Full-text index over titles, descriptions and tags"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "search-index",
          "label": "Search index",
          "role": "Users and hashtags"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "search-index",
          "label": "Search index",
          "role": "Recent tweets by term and hashtag"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "search-index",
          "label": "Search index",
          "role": "Products by text and facets"
        }
      ]
    },
    {
      "slug": "web-crawler",
      "name": "Web crawler",
      "nodes": [
        {
          "id": "indexer",
          "label": "Search index",
          "role": "Downstream consumer of crawled text"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "places-index",
          "label": "Places index",
          "role": "Places and addresses with geo fields"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "search-index",
          "label": "Search index",
          "role": "Movies, events and venues"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "hotel-index",
          "label": "Hotel index",
          "role": "Hotel content for filtering and ranking"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "listing-index",
          "label": "Listing index",
          "role": "Listings with geo point and amenities"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "search-index",
          "label": "Listing index",
          "role": "Live listings with geo points"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "restaurant-index",
          "label": "Restaurant index",
          "role": "Restaurants with location, cuisine, rating"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "doctor-index",
          "label": "Doctor index",
          "role": "Doctors, clinics and next free slot"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "search-index",
          "label": "Question index",
          "role": "Questions and answers by text"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "search-index",
          "label": "People & jobs index",
          "role": "Members and job postings"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "search",
          "label": "Search index",
          "role": "Name, type, EXIF and OCR text"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "shards",
          "label": "Index shards",
          "role": "Partitioned inverted index with postings"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "search",
          "label": "Place search",
          "role": "Text search by name and category"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "code-index",
          "label": "Code index",
          "role": "Symbol graph plus hybrid semantic/lexical search"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "rag",
          "label": "Enterprise RAG",
          "role": "Confluence, Drive, Slack and Jira with ACL filtering"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "kb",
          "label": "Knowledge base",
          "role": "Product docs and past resolutions"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "logs",
          "label": "Loki / OpenSearch",
          "role": "Log search around the incident window"
        }
      ]
    },
    {
      "slug": "mcp-gateway",
      "name": "MCP tool gateway",
      "nodes": [
        {
          "id": "tool-index",
          "label": "Hybrid tool index",
          "role": "BM25 + dense search over tool descriptions"
        }
      ]
    },
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "opensearch",
          "label": "BM25 index",
          "role": "Keyword and phrase matching"
        }
      ]
    },
    {
      "slug": "code-copilot",
      "name": "Codebase copilot",
      "nodes": [
        {
          "id": "repo-index",
          "label": "Repo context index",
          "role": "Symbols, embeddings and imports"
        }
      ]
    }
  ],
  "graph-db": [
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "road-graph",
          "label": "Road graph",
          "role": "Partitioned road network with precomputed shortcuts"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "graph-db",
          "label": "Member graph",
          "role": "Connections and follows"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "linkgraph",
          "label": "Link graph",
          "role": "Links and anchor text for ranking"
        }
      ]
    },
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "neo4j",
          "label": "Knowledge graph",
          "role": "Entities and one-hop relationships"
        }
      ]
    }
  ],
  "time-series-db": [
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "history-db",
          "label": "Location history",
          "role": "Every GPS point for analytics and disputes"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "history",
          "label": "Play-by-play",
          "role": "Every event for replay and stats"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "metrics",
          "label": "Prometheus / Thanos",
          "role": "SLO, saturation and error metrics"
        }
      ]
    },
    {
      "slug": "llm-router",
      "name": "LLM router",
      "nodes": [
        {
          "id": "health",
          "label": "Health metrics",
          "role": "TTFT and error EWMAs"
        }
      ]
    },
    {
      "slug": "video-analysis",
      "name": "Video analysis pipeline",
      "nodes": [
        {
          "id": "timeseries",
          "label": "Event timeline",
          "role": "Object counts, motion and event types"
        }
      ]
    }
  ],
  "vector-db": [
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "qdrant",
          "label": "Dense vector index",
          "role": "Embedding similarity search"
        }
      ]
    },
    {
      "slug": "video-analysis",
      "name": "Video analysis pipeline",
      "nodes": [
        {
          "id": "vector-db",
          "label": "Vector index",
          "role": "Caption and transcript embeddings"
        }
      ]
    }
  ],
  "message-queue": [
    {
      "slug": "web-crawler",
      "name": "Web crawler",
      "nodes": [
        {
          "id": "frontier",
          "label": "URL frontier",
          "role": "Per-host queues with priorities and next-allowed times"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "pubsub",
          "label": "Per-pod channels",
          "role": "Low-latency pub/sub to each gateway pod"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "waiting-room",
          "label": "Virtual waiting room",
          "role": "Admits users to booking at a safe rate during spikes"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "push-q",
          "label": "Push queue",
          "role": "Priority lanes: transactional ahead of bulk"
        },
        {
          "id": "email-q",
          "label": "Email & SMS queue",
          "role": "Bulk and transactional email/SMS"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "dispatch-q",
          "label": "Ready queue",
          "role": "Priority lanes with per-tenant fairness"
        },
        {
          "id": "dlq",
          "label": "Dead-letter queue",
          "role": "Runs that exhausted their retries"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "frontier",
          "label": "URL frontier",
          "role": "Priority queue per host with politeness budgets"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "dlq",
          "label": "Dead-letter queue",
          "role": "Poison events and sink failures"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "task-queue",
          "label": "Task queue",
          "role": "Buffers runs when the fleet is saturated"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "break-queue",
          "label": "Break queue",
          "role": "One work item per unmatched break"
        }
      ]
    },
    {
      "slug": "agent-evalops",
      "name": "Agent EvalOps",
      "nodes": [
        {
          "id": "queue",
          "label": "Eval queue",
          "role": "Back-pressure between PRs and the sandbox pool"
        }
      ]
    },
    {
      "slug": "creative-studio",
      "name": "Creative studio",
      "nodes": [
        {
          "id": "job-queue",
          "label": "Async GPU job queue",
          "role": "Priority, retries and cancellation"
        }
      ]
    },
    {
      "slug": "invoice-extraction",
      "name": "Invoice extraction",
      "nodes": [
        {
          "id": "queue",
          "label": "Page queue",
          "role": "Back-pressure between uploads and GPUs"
        }
      ]
    }
  ],
  "event-stream": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "transcode-queue",
          "label": "Transcode jobs",
          "role": "Buffers new uploads so spikes only lengthen the queue"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "events",
          "label": "Event pipeline (Keystone)",
          "role": "Carries play, pause and browse events to analytics"
        }
      ]
    },
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "events",
          "label": "Post & activity events",
          "role": "New posts, likes, comments and follows"
        }
      ]
    },
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "events",
          "label": "Tweet events",
          "role": "Every new tweet, like and follow"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "bus",
          "label": "Message bus",
          "role": "Routes messages between chat servers"
        }
      ]
    },
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "events",
          "label": "Trip & location events",
          "role": "Every ride status change and GPS ping"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "events",
          "label": "Order events",
          "role": "Order placed, paid, shipped, cancelled"
        }
      ]
    },
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "events",
          "label": "Payment events",
          "role": "Every status change, in order per payment"
        }
      ]
    },
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "clicks",
          "label": "Click events",
          "role": "One event per redirect"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "query-log",
          "label": "Query log",
          "role": "Every submitted search"
        }
      ]
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "nodes": [
        {
          "id": "events",
          "label": "Change events",
          "role": "One event per committed change"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "probes",
          "label": "GPS probe stream",
          "role": "Anonymous location points"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "bus",
          "label": "Event bus",
          "role": "Durable, ordered stream of outgoing events"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "events",
          "label": "Booking events",
          "role": "Confirmed, cancelled"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "events",
          "label": "Booking events",
          "role": "Confirmed, failed, cancelled"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "events",
          "label": "Ops & booking events",
          "role": "Delays, cancellations, bookings"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "events",
          "label": "Marketplace events",
          "role": "Listing changes, bookings"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "events",
          "label": "Listing events",
          "role": "Created, verified, updated"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "events",
          "label": "Calendar events",
          "role": "Created, changed, cancelled"
        }
      ]
    },
    {
      "slug": "car-rental",
      "name": "Car rental",
      "nodes": [
        {
          "id": "telemetry",
          "label": "Telematics stream",
          "role": "Vehicle updates"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "events",
          "label": "Order events",
          "role": "Every status change"
        }
      ]
    },
    {
      "slug": "urban-company",
      "name": "Urban Company",
      "nodes": [
        {
          "id": "events",
          "label": "Booking events",
          "role": "Confirmed, assigned, completed"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "events",
          "label": "Order events",
          "role": "Status changes"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "telematics",
          "label": "Trip & telematics events",
          "role": "Trips, GPS history, vehicle health"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "events",
          "label": "Session events",
          "role": "Started, minute charged, ended"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "events",
          "label": "Content events",
          "role": "New questions, answers, votes"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "events",
          "label": "Activity events",
          "role": "Profile edits, posts, connections"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "events",
          "label": "Credit events",
          "role": "Purchases, repayments, defaults"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "md-stream",
          "label": "Market data stream",
          "role": "Normalised ticks"
        },
        {
          "id": "trade-events",
          "label": "Order & trade events",
          "role": "Status changes and fills"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "stream",
          "label": "Match event stream",
          "role": "Ordered events per match"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "accepted",
          "label": "Accepted notifications",
          "role": "Durable log partitioned by user id"
        },
        {
          "id": "receipts",
          "label": "Delivery receipts",
          "role": "Worker results and provider callbacks"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "events",
          "label": "Run events",
          "role": "Started, succeeded, failed and retry events"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "opstream",
          "label": "Operation log",
          "role": "Durable, ordered per document, replayable"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "change-feed",
          "label": "Change feed",
          "role": "Per-user ordered file events"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "events",
          "label": "Place & review events",
          "role": "CDC for index, rating and search updates"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "stream",
          "label": "Click stream",
          "role": "Durable partitioned event log"
        }
      ]
    },
    {
      "slug": "message-broker",
      "name": "Message broker internals",
      "nodes": [
        {
          "id": "broker-a",
          "label": "Broker A (leader p0)",
          "role": "Appends to the leader log and serves fetches"
        },
        {
          "id": "broker-b",
          "label": "Broker B (replica p0)",
          "role": "Pulls the log, can be promoted"
        },
        {
          "id": "broker-c",
          "label": "Broker C",
          "role": "Hosts other partitions and replicas"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "event-log",
          "label": "Run event log",
          "role": "Every step, replayable and forkable"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "events",
          "label": "Progress events",
          "role": "Per-job progress and source counts"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "audit",
          "label": "Audit stream",
          "role": "Every action, decision and approval"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "feeds",
          "label": "Trade & settlement feeds",
          "role": "FIX, MT940 and CSV from custodians"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "alerts",
          "label": "Alertmanager / PagerDuty",
          "role": "Alert webhooks and fingerprints"
        },
        {
          "id": "audit",
          "label": "Action audit",
          "role": "Every query, proposal, approval and apply"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "action-log",
          "label": "Action log",
          "role": "Every action with its mark id and result"
        }
      ]
    },
    {
      "slug": "procurement-negotiator",
      "name": "Procurement negotiator",
      "nodes": [
        {
          "id": "audit",
          "label": "Audit stream",
          "role": "Every message, quote, decision and PO"
        }
      ]
    },
    {
      "slug": "agent-harness-runtime",
      "name": "Agent harness runtime",
      "nodes": [
        {
          "id": "event-store",
          "label": "Event store",
          "role": "Ordered per-run log with checksums"
        }
      ]
    },
    {
      "slug": "mcp-gateway",
      "name": "MCP tool gateway",
      "nodes": [
        {
          "id": "audit",
          "label": "Invocation audit",
          "role": "Tenant, tool, latency and result code"
        }
      ]
    },
    {
      "slug": "llm-router",
      "name": "LLM router",
      "nodes": [
        {
          "id": "audit",
          "label": "Usage log",
          "role": "Tokens, cost and latency per request"
        }
      ]
    },
    {
      "slug": "agent-observability",
      "name": "Agent observability",
      "nodes": [
        {
          "id": "kafka",
          "label": "Kafka",
          "role": "Durable span buffer"
        }
      ]
    },
    {
      "slug": "sandbox-execution",
      "name": "Sandboxed code execution",
      "nodes": [
        {
          "id": "audit",
          "label": "Execution audit",
          "role": "Every admission and execution"
        }
      ]
    },
    {
      "slug": "guardrails-harness",
      "name": "Guardrails harness",
      "nodes": [
        {
          "id": "siem",
          "label": "SIEM audit",
          "role": "Datadog / Splunk events"
        }
      ]
    },
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "kafka",
          "label": "Ingest log",
          "role": "Durable document change events"
        }
      ]
    },
    {
      "slug": "voice-assistant",
      "name": "Voice AI assistant",
      "nodes": [
        {
          "id": "events",
          "label": "Conversation events",
          "role": "Turns, latency and interruptions"
        }
      ]
    },
    {
      "slug": "video-analysis",
      "name": "Video analysis pipeline",
      "nodes": [
        {
          "id": "events",
          "label": "Event stream",
          "role": "Detections, transcripts and captions"
        }
      ]
    },
    {
      "slug": "code-copilot",
      "name": "Codebase copilot",
      "nodes": [
        {
          "id": "telemetry",
          "label": "Telemetry",
          "role": "Latency, acceptance and cancellation events"
        }
      ]
    }
  ],
  "stream-processor": [
    {
      "slug": "twitter",
      "name": "Twitter / X",
      "nodes": [
        {
          "id": "trends",
          "label": "Trends",
          "role": "Counts hashtags in sliding windows per region"
        }
      ]
    },
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "surge",
          "label": "Surge computation",
          "role": "Supply vs demand per cell, every minute"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "trending",
          "label": "Trending detector",
          "role": "Counts queries in short windows and boosts spikes"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "traffic",
          "label": "Traffic aggregation",
          "role": "Snaps points to roads and computes current speeds"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "md-ingest",
          "label": "Market data ingest",
          "role": "Normalises exchange feeds"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "processor",
          "label": "Match state processor",
          "role": "Applies events, updates stats"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "fanout",
          "label": "Fan-out workers",
          "role": "Expand one request into per-channel deliveries after preference filtering"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "fanout",
          "label": "Fan-out workers",
          "role": "Broadcast accepted ops to every editor in a document"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "sync",
          "label": "Sync workers",
          "role": "Fan changes to connected devices"
        },
        {
          "id": "thumbs",
          "label": "Media workers",
          "role": "Thumbnails, EXIF and previews"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "parser",
          "label": "Parse & extract",
          "role": "Text, links, anchors and language detection"
        },
        {
          "id": "indexer",
          "label": "Index builder",
          "role": "Builds immutable segments from parsed docs"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "indexer",
          "label": "Geo indexer",
          "role": "Upserts and removes cells from the change stream"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "aggregator",
          "label": "Windowed aggregator",
          "role": "1-minute windows keyed by ad with checkpointed state"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "dedupe",
          "label": "MinHash deduper",
          "role": "Drops near-identical snippets (Jaccard ≥ 0.80)"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "docs",
          "label": "Document parser",
          "role": "Custodian PDFs, emails and statements"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "dedupe",
          "label": "Topology deduplicator",
          "role": "Collapses correlated alerts into incidents"
        }
      ]
    },
    {
      "slug": "agent-observability",
      "name": "Agent observability",
      "nodes": [
        {
          "id": "collector",
          "label": "OTel collector",
          "role": "Batches, samples and scrubs PII"
        }
      ]
    },
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "parser",
          "label": "Layout parser + entity extractor",
          "role": "Chunks, tables, headings and entities"
        }
      ]
    },
    {
      "slug": "video-analysis",
      "name": "Video analysis pipeline",
      "nodes": [
        {
          "id": "sampler",
          "label": "Motion / SSIM sampler",
          "role": "Drops static frames before any GPU work"
        }
      ]
    }
  ],
  "workflow": [
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "checkout-saga",
          "label": "Checkout saga",
          "role": "Runs the checkout steps and compensates on failure"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "saga",
          "label": "Booking saga",
          "role": "Hold → pay → ticket, with compensation"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "reminders",
          "label": "Reminder scheduler",
          "role": "Fires reminders at the right time"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "scheduler",
          "label": "Repayment scheduler",
          "role": "Due dates, auto-debit, retries, late fees"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "retry",
          "label": "Retry scheduler",
          "role": "Exponential backoff, digests and scheduled sends"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "snapshot-worker",
          "label": "Snapshot worker",
          "role": "Compacts the log into a snapshot every N ops"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "billing",
          "label": "Billing exporter",
          "role": "Finalises spend per campaign into invoices"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "orchestrator",
          "label": "Durable orchestrator",
          "role": "Owns the run state machine and retries"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "approval",
          "label": "HITL approval queue",
          "role": "Slack/UI cards for Tier-2 actions"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "poster",
          "label": "Journal posting",
          "role": "Posts approved entries with an idempotency key"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "orchestrator",
          "label": "SRE orchestrator",
          "role": "Owns the incident state machine and retries"
        },
        {
          "id": "runbooks",
          "label": "Safe runbook executor",
          "role": "Dry-run, then apply an allowlisted action"
        },
        {
          "id": "postmortem",
          "label": "RCA ticket drafter",
          "role": "Drafts the post-mortem from the timeline"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "scheduler",
          "label": "Job scheduler",
          "role": "Queues and retries jobs with idempotent step ids"
        }
      ]
    },
    {
      "slug": "procurement-negotiator",
      "name": "Procurement negotiator",
      "nodes": [
        {
          "id": "workflow",
          "label": "Negotiation workflow",
          "role": "Durable multi-day RFQ orchestration"
        },
        {
          "id": "approval",
          "label": "Human approval",
          "role": "Large or unusual POs"
        }
      ]
    },
    {
      "slug": "agent-harness-runtime",
      "name": "Agent harness runtime",
      "nodes": [
        {
          "id": "hitl",
          "label": "HITL approvals",
          "role": "Durable waits for human decisions"
        }
      ]
    },
    {
      "slug": "agent-evalops",
      "name": "Agent EvalOps",
      "nodes": [
        {
          "id": "orchestrator",
          "label": "Eval orchestrator",
          "role": "Splits suites into tasks and aggregates results"
        }
      ]
    }
  ],
  "notifications": [
    {
      "slug": "instagram",
      "name": "Instagram",
      "nodes": [
        {
          "id": "push",
          "label": "Push notifications",
          "role": "Delivers alerts to phones"
        }
      ]
    },
    {
      "slug": "whatsapp",
      "name": "WhatsApp / Messenger",
      "nodes": [
        {
          "id": "push",
          "label": "Push notifications",
          "role": "APNs / FCM wake-ups"
        }
      ]
    },
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "push",
          "label": "Push / SMS",
          "role": "Driver arriving, receipts"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "notify",
          "label": "Email / SMS / push",
          "role": "Order confirmations and shipping updates"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "notify",
          "label": "Tickets & alerts",
          "role": "E-tickets by SMS, email and push"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "notify",
          "label": "Itinerary & alerts",
          "role": "Tickets, vouchers, schedule changes"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "notify",
          "label": "SMS, email, push",
          "role": "Confirmations and disruption alerts"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "notify",
          "label": "Email & push",
          "role": "Booking confirmations and reminders"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "notify",
          "label": "Push & SMS",
          "role": "New matches, visit reminders"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "notify",
          "label": "Email & push",
          "role": "Invites, updates, reminders"
        }
      ]
    },
    {
      "slug": "car-rental",
      "name": "Car rental",
      "nodes": [
        {
          "id": "notify",
          "label": "Email & SMS",
          "role": "Confirmations and receipts"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "notify",
          "label": "Push & SMS",
          "role": "Order updates"
        }
      ]
    },
    {
      "slug": "urban-company",
      "name": "Urban Company",
      "nodes": [
        {
          "id": "notify",
          "label": "Push & SMS",
          "role": "Confirmations and arrival alerts"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "notify",
          "label": "Push & SMS",
          "role": "Driver details, delivery OTP"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "notify",
          "label": "Push & SMS",
          "role": "Booking and shift alerts"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "notify",
          "label": "Reminders",
          "role": "SMS and push reminders"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "notify",
          "label": "Push",
          "role": "Session requests and offers"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "notify",
          "label": "Notifications",
          "role": "New answers and mentions"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "notify",
          "label": "Notifications",
          "role": "Requests, messages, job alerts"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "notify",
          "label": "SMS & push",
          "role": "Due reminders, receipts"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "notify",
          "label": "Alerts",
          "role": "Order executed, price alerts"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "notify",
          "label": "Push alerts",
          "role": "Goal and result alerts"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "push-provider",
          "label": "Push providers",
          "role": "APNs and FCM delivery to devices"
        },
        {
          "id": "email-provider",
          "label": "Email & SMS providers",
          "role": "Transactional email and carrier SMS"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "push",
          "label": "Push notifications",
          "role": "Wakes offline devices"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "notifications",
          "label": "Ops email",
          "role": "Routes insufficient-evidence breaks to operations"
        }
      ]
    },
    {
      "slug": "procurement-negotiator",
      "name": "Procurement negotiator",
      "nodes": [
        {
          "id": "email",
          "label": "Email gateway",
          "role": "Sends RFQs and counters, receives replies"
        }
      ]
    }
  ],
  "data-warehouse": [
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "analytics",
          "label": "Click analytics",
          "role": "Aggregated stats per link"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "warehouse",
          "label": "Fleet analytics",
          "role": "Utilisation and performance reports"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "warehouse",
          "label": "Risk analytics",
          "role": "Portfolio and model training data"
        }
      ]
    },
    {
      "slug": "notification-service",
      "name": "Notification service",
      "nodes": [
        {
          "id": "analytics",
          "label": "Delivery analytics",
          "role": "Sent, delivered, opened and failed rates"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "analytics",
          "label": "Job analytics",
          "role": "Success rate, latency and tenant usage"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "analytics",
          "label": "Usage analytics",
          "role": "Edits, active documents and latency"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "analytics",
          "label": "Usage analytics",
          "role": "Storage, uploads and share activity"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "analytics",
          "label": "Query analytics",
          "role": "CTR, latency and zero-result queries"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "analytics",
          "label": "Search analytics",
          "role": "Zero-result queries, CTR and radius distribution"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "olap",
          "label": "Metrics OLAP",
          "role": "Columnar aggregates per ad, minute and campaign"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "audit",
          "label": "Audit & analytics",
          "role": "Cost, turns, success rate and approvals"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "sql",
          "label": "SQL / BI worker",
          "role": "Read-only queries against approved warehouses"
        },
        {
          "id": "analytics",
          "label": "Research analytics",
          "role": "Source quality, drop reasons and latency"
        }
      ]
    },
    {
      "slug": "agent-evalops",
      "name": "Agent EvalOps",
      "nodes": [
        {
          "id": "results",
          "label": "Eval results",
          "role": "Long-term trends per suite and model"
        }
      ]
    },
    {
      "slug": "agent-observability",
      "name": "Agent observability",
      "nodes": [
        {
          "id": "clickhouse",
          "label": "ClickHouse spans",
          "role": "Analytical store with a 90-day TTL"
        }
      ]
    }
  ],
  "batch-processing": [
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "analytics",
          "label": "Batch analytics",
          "role": "Aggregates viewing data to train models"
        }
      ]
    },
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "recon",
          "label": "Reconciliation & settlement",
          "role": "Matches bank reports to the ledger; schedules payouts"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "builder",
          "label": "Trie builder",
          "role": "Aggregates logs and builds new tries offline"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "map-pipeline",
          "label": "Map data pipeline",
          "role": "Turns source map data into tiles, graph and index"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "payroll",
          "label": "Payroll & payouts",
          "role": "Weekly earnings calculation"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "batch",
          "label": "Batch reconciler",
          "role": "Replays raw events for late or missed windows"
        }
      ]
    },
    {
      "slug": "trade-reconciliation",
      "name": "Trade reconciliation agent",
      "nodes": [
        {
          "id": "recon",
          "label": "Deterministic recon engine",
          "role": "Matches positions and classifies breaks by exact arithmetic"
        }
      ]
    }
  ],
  "ml-platform": [
    {
      "slug": "youtube",
      "name": "YouTube",
      "nodes": [
        {
          "id": "recommend",
          "label": "Recommendations",
          "role": "Ranks the home feed and related videos from watch history"
        }
      ]
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "recommend",
          "label": "Recommendations",
          "role": "Builds personalised rows for each profile"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "recommend",
          "label": "Recommendations",
          "role": "'Customers also bought' and personalised picks"
        }
      ]
    },
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "risk",
          "label": "Risk engine",
          "role": "Scores each payment for fraud; may block or require 3-D Secure"
        }
      ]
    },
    {
      "slug": "google-maps",
      "name": "Google Maps",
      "nodes": [
        {
          "id": "eta",
          "label": "ETA model",
          "role": "Predicts travel time from live and historical speeds"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "ranking",
          "label": "Ranking & pricing models",
          "role": "Orders results; suggests prices to hosts"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "verification",
          "label": "Verification & fraud",
          "role": "Flags brokers, duplicates and fake listings"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "eta",
          "label": "ETA & prep-time models",
          "role": "Predict cooking and travel time"
        }
      ]
    },
    {
      "slug": "quora",
      "name": "Quora",
      "nodes": [
        {
          "id": "ranking",
          "label": "Ranking models",
          "role": "Answer quality and feed relevance"
        }
      ]
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "nodes": [
        {
          "id": "recommend",
          "label": "Recommendations",
          "role": "People you may know, job matches, feed ranking"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "risk",
          "label": "Risk & fraud models",
          "role": "Scores users and transactions"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "ml",
          "label": "Photo ML",
          "role": "Faces, objects and scene labels"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "antispam",
          "label": "Spam & quality scorer",
          "role": "Blocks spam and low-quality pages"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "fraud",
          "label": "Fraud filter",
          "role": "Bot and invalid-traffic scoring"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "vlm",
          "label": "VLM + DOM fusion",
          "role": "Chooses the next action from the marked page"
        }
      ]
    },
    {
      "slug": "procurement-negotiator",
      "name": "Procurement negotiator",
      "nodes": [
        {
          "id": "extractor",
          "label": "Quarantined extractor",
          "role": "Parses untrusted email/PDF into strict JSON, no tools"
        }
      ]
    },
    {
      "slug": "agent-evalops",
      "name": "Agent EvalOps",
      "nodes": [
        {
          "id": "judge",
          "label": "Pairwise LLM judge",
          "role": "Baseline vs candidate with swapped order"
        }
      ]
    },
    {
      "slug": "llm-router",
      "name": "LLM router",
      "nodes": [
        {
          "id": "classifier",
          "label": "Complexity classifier",
          "role": "Routes simple calls to a cheap tier"
        }
      ]
    },
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "reranker",
          "label": "Cross-encoder reranker",
          "role": "Top-50 → top-8"
        }
      ]
    },
    {
      "slug": "voice-assistant",
      "name": "Voice AI assistant",
      "nodes": [
        {
          "id": "asr",
          "label": "Streaming ASR",
          "role": "Partial and final transcripts"
        },
        {
          "id": "tts",
          "label": "Streaming TTS",
          "role": "First audio chunk as early as possible"
        }
      ]
    },
    {
      "slug": "video-analysis",
      "name": "Video analysis pipeline",
      "nodes": [
        {
          "id": "yolo",
          "label": "YOLO detector",
          "role": "Objects and tracks on keyframes"
        },
        {
          "id": "whisper",
          "label": "Whisper ASR",
          "role": "Speaker transcripts from the audio track"
        },
        {
          "id": "vlm",
          "label": "VLM captioner",
          "role": "Rich captions only on event spikes"
        }
      ]
    },
    {
      "slug": "creative-studio",
      "name": "Creative studio",
      "nodes": [
        {
          "id": "diffusion",
          "label": "Diffusion workers",
          "role": "Image generation and editing"
        },
        {
          "id": "video-gen",
          "label": "Video workers",
          "role": "Short promotional clips"
        }
      ]
    },
    {
      "slug": "invoice-extraction",
      "name": "Invoice extraction",
      "nodes": [
        {
          "id": "ocr",
          "label": "Layout OCR",
          "role": "Text, boxes, tables and confidence"
        },
        {
          "id": "extractor",
          "label": "Cascaded extractor",
          "role": "Fine-tuned small model for most pages"
        },
        {
          "id": "frontier",
          "label": "Frontier VLM",
          "role": "Only for low confidence or mismatched totals"
        }
      ]
    }
  ],
  "maps": [
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "maps",
          "label": "Maps, routing & ETA",
          "role": "Road distance and travel time"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "maps",
          "label": "Maps & routing",
          "role": "Distance, ETA, multi-stop routes"
        }
      ]
    }
  ],
  "identity": [
    {
      "slug": "netflix",
      "name": "Netflix",
      "nodes": [
        {
          "id": "auth",
          "label": "Auth service",
          "role": "Sign-in, sessions and device tokens"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "identity",
          "label": "Token validation",
          "role": "Issues and verifies JWTs"
        }
      ]
    },
    {
      "slug": "webrtc",
      "name": "Video calling (WebRTC)",
      "nodes": [
        {
          "id": "identity",
          "label": "Auth",
          "role": "Room tokens"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "identity",
          "label": "Identity",
          "role": "Patient and verified-doctor accounts"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "identity",
          "label": "KYC & identity",
          "role": "Onboarding, OTP login, document checks"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "auth",
          "label": "Auth & permissions",
          "role": "Who may read, comment or edit a document"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "auth",
          "label": "Auth & permissions",
          "role": "Who can see or edit each file"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "policy",
          "label": "Auth & policy",
          "role": "Tenant isolation and OPA decisions"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "rbac",
          "label": "RBAC / ACL",
          "role": "Resolves user groups for pre-filtering"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "policy",
          "label": "OPA policy engine",
          "role": "Hard risk tiers and allow/deny outside the model"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "rbac",
          "label": "Break-glass policy",
          "role": "Who may approve what"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "policy",
          "label": "Job policy",
          "role": "Which targets and actions a tenant may automate"
        }
      ]
    },
    {
      "slug": "mcp-gateway",
      "name": "MCP tool gateway",
      "nodes": [
        {
          "id": "token-broker",
          "label": "OAuth STS broker",
          "role": "Exchanges the caller token for a scoped server token"
        }
      ]
    },
    {
      "slug": "guardrails-harness",
      "name": "Guardrails harness",
      "nodes": [
        {
          "id": "policy",
          "label": "Policy engine",
          "role": "Hard allow/deny and escalation rules"
        }
      ]
    },
    {
      "slug": "graphrag-platform",
      "name": "GraphRAG knowledge platform",
      "nodes": [
        {
          "id": "acl",
          "label": "ACL service",
          "role": "Principals per document and user group"
        }
      ]
    }
  ],
  "secrets": [
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "kms",
          "label": "HSM / key management",
          "role": "Encryption keys for card data"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "kms",
          "label": "Key management",
          "role": "Encryption keys for records"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "secrets",
          "label": "Secret vault",
          "role": "Short-lived tokens never placed in the VM env"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "vault",
          "label": "Credential vault",
          "role": "Resolves {{VAULT:*}} in the worker process"
        }
      ]
    }
  ],
  "coordination": [
    {
      "slug": "url-shortener",
      "name": "URL shortener",
      "nodes": [
        {
          "id": "ranges",
          "label": "Range allocator",
          "role": "Gives each generator a unique block of counter values"
        }
      ]
    },
    {
      "slug": "rate-limiter",
      "name": "API rate limiter",
      "nodes": [
        {
          "id": "config",
          "label": "Config distribution",
          "role": "Pushes rule updates to every limiter (watch)"
        }
      ]
    },
    {
      "slug": "typeahead",
      "name": "Search autocomplete",
      "nodes": [
        {
          "id": "shard-map",
          "label": "Shard map",
          "role": "Prefix range → shard and active trie version"
        }
      ]
    },
    {
      "slug": "web-crawler",
      "name": "Web crawler",
      "nodes": [
        {
          "id": "coordinator",
          "label": "Coordinator",
          "role": "Assigns hosts to fetchers (consistent hashing) and elects a leader"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "leader",
          "label": "Dispatcher leader",
          "role": "One active dispatcher per shard via a lease"
        },
        {
          "id": "lease",
          "label": "Lease store",
          "role": "Compare-and-set claims with a fencing token"
        },
        {
          "id": "registry",
          "label": "Worker registry",
          "role": "Heartbeats, capacity and labels"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "doc-shard",
          "label": "Document ownership",
          "role": "Pins each document to one sequencer shard"
        }
      ]
    },
    {
      "slug": "message-broker",
      "name": "Message broker internals",
      "nodes": [
        {
          "id": "controller",
          "label": "Controller quorum",
          "role": "Metadata, leader election and replica assignment"
        },
        {
          "id": "offsets",
          "label": "Offset store",
          "role": "Committed offsets per group and partition"
        }
      ]
    },
    {
      "slug": "procurement-negotiator",
      "name": "Procurement negotiator",
      "nodes": [
        {
          "id": "guardrails",
          "label": "Price guardrails",
          "role": "Approved ceiling, floor and vendor list"
        }
      ]
    },
    {
      "slug": "llm-router",
      "name": "LLM router",
      "nodes": [
        {
          "id": "breaker",
          "label": "Circuit breakers",
          "role": "Per provider/model/region state"
        }
      ]
    },
    {
      "slug": "sandbox-execution",
      "name": "Sandboxed code execution",
      "nodes": [
        {
          "id": "admission",
          "label": "Quota / admission",
          "role": "Per-tenant concurrency and CPU minutes"
        }
      ]
    }
  ],
  "observability": [
    {
      "slug": "rate-limiter",
      "name": "API rate limiter",
      "nodes": [
        {
          "id": "metrics",
          "label": "Metrics & alerts",
          "role": "Allowed/denied counts per client and route"
        }
      ]
    },
    {
      "slug": "websocket-scale",
      "name": "WebSockets at scale",
      "nodes": [
        {
          "id": "metrics",
          "label": "Metrics",
          "role": "Connections, lag and drops per pod"
        }
      ]
    },
    {
      "slug": "webrtc",
      "name": "Video calling (WebRTC)",
      "nodes": [
        {
          "id": "metrics",
          "label": "Call quality metrics",
          "role": "Packet loss, jitter, bitrate per call"
        }
      ]
    },
    {
      "slug": "redis",
      "name": "Redis Cluster",
      "nodes": [
        {
          "id": "monitoring",
          "label": "Monitoring",
          "role": "Memory, latency, hit rate and replication lag per node"
        }
      ]
    },
    {
      "slug": "job-scheduler",
      "name": "Distributed job scheduler",
      "nodes": [
        {
          "id": "metrics",
          "label": "Metrics & alerting",
          "role": "Lag, lease churn, backlog and error rates"
        }
      ]
    },
    {
      "slug": "collaborative-editor",
      "name": "Collaborative document editing",
      "nodes": [
        {
          "id": "observability",
          "label": "Metrics & tracing",
          "role": "Op latency, fan-out lag and error rates"
        }
      ]
    },
    {
      "slug": "drive-photos",
      "name": "Drive & Photos",
      "nodes": [
        {
          "id": "observability",
          "label": "Metrics & tracing",
          "role": "Upload errors, sync lag and cache hit rate"
        }
      ]
    },
    {
      "slug": "web-search",
      "name": "Web search engine",
      "nodes": [
        {
          "id": "observability",
          "label": "Metrics & tracing",
          "role": "Latency, shard health and crawl rates"
        }
      ]
    },
    {
      "slug": "proximity-service",
      "name": "Proximity service",
      "nodes": [
        {
          "id": "observability",
          "label": "Metrics & tracing",
          "role": "Latency by cell, index lag and cache hit rate"
        }
      ]
    },
    {
      "slug": "ad-click-aggregator",
      "name": "Ad click aggregator",
      "nodes": [
        {
          "id": "observability",
          "label": "Metrics & alerting",
          "role": "Lag, duplicates, watermark and sink health"
        }
      ]
    },
    {
      "slug": "message-broker",
      "name": "Message broker internals",
      "nodes": [
        {
          "id": "monitoring",
          "label": "Monitoring",
          "role": "ISR, lag, disk, request latency and under-replication"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "traces",
          "label": "Jaeger",
          "role": "Distributed traces for the failing path"
        }
      ]
    },
    {
      "slug": "agent-harness-runtime",
      "name": "Agent harness runtime",
      "nodes": [
        {
          "id": "otel",
          "label": "OTel sink",
          "role": "Traces, metrics and cost per run"
        }
      ]
    },
    {
      "slug": "agent-observability",
      "name": "Agent observability",
      "nodes": [
        {
          "id": "alerts",
          "label": "Alerting",
          "role": "SLO burn, error spikes and budget overruns"
        }
      ]
    },
    {
      "slug": "code-copilot",
      "name": "Codebase copilot",
      "nodes": [
        {
          "id": "metrics",
          "label": "Metrics",
          "role": "TTFT, cache hit rate, GPU utilisation"
        }
      ]
    }
  ],
  "payments": [
    {
      "slug": "uber",
      "name": "Uber",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "Card and wallet processing"
        }
      ]
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "Card authorisation and capture"
        }
      ]
    },
    {
      "slug": "payments",
      "name": "Payment gateway",
      "nodes": [
        {
          "id": "acquirer",
          "label": "Acquirers & card networks",
          "role": "Banks and schemes that move the money"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "Cards, UPI, wallets"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "Cards, UPI, wallets"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "Card processing"
        }
      ]
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "Cards and payouts in many currencies"
        }
      ]
    },
    {
      "slug": "nobroker",
      "name": "NoBroker",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "UPI, cards"
        }
      ]
    },
    {
      "slug": "car-rental",
      "name": "Car rental",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "Card authorisation and capture"
        }
      ]
    },
    {
      "slug": "zomato",
      "name": "Zomato / food delivery",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "UPI, cards, wallets"
        }
      ]
    },
    {
      "slug": "urban-company",
      "name": "Urban Company",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "UPI, cards"
        }
      ]
    },
    {
      "slug": "porter",
      "name": "Porter / goods delivery",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "UPI, cards, wallets"
        }
      ]
    },
    {
      "slug": "driver-fleet",
      "name": "Driver booking & fleet management",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "Customer charges and driver payouts"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "UPI, cards"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "psp",
          "label": "Payment provider",
          "role": "UPI, cards"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "psp",
          "label": "Banks & payment rails",
          "role": "Mandates, UPI autopay, payouts"
        }
      ]
    }
  ],
  "partner-api": [
    {
      "slug": "web-crawler",
      "name": "Web crawler",
      "nodes": [
        {
          "id": "websites",
          "label": "Websites",
          "role": "The open web"
        }
      ]
    },
    {
      "slug": "bookmyshow",
      "name": "BookMyShow",
      "nodes": [
        {
          "id": "venues",
          "label": "Venue box office",
          "role": "Some cinemas keep their own ticketing system"
        }
      ]
    },
    {
      "slug": "makemytrip",
      "name": "MakeMyTrip",
      "nodes": [
        {
          "id": "suppliers",
          "label": "Airlines, GDS, hotels",
          "role": "The real inventory and prices"
        }
      ]
    },
    {
      "slug": "airline",
      "name": "Airline reservations",
      "nodes": [
        {
          "id": "gds",
          "label": "GDS / travel agents",
          "role": "Indirect sales channels"
        }
      ]
    },
    {
      "slug": "meeting-scheduler",
      "name": "Meeting scheduler",
      "nodes": [
        {
          "id": "external",
          "label": "External calendars",
          "role": "Google / Outlook calendars via sync"
        }
      ]
    },
    {
      "slug": "bnpl",
      "name": "Buy now, pay later",
      "nodes": [
        {
          "id": "bureau",
          "label": "Credit bureau",
          "role": "Credit history for new users"
        }
      ]
    },
    {
      "slug": "stock-brokerage",
      "name": "Stock brokerage",
      "nodes": [
        {
          "id": "exchanges",
          "label": "Stock exchanges",
          "role": "Match orders; publish market data"
        }
      ]
    },
    {
      "slug": "live-sports",
      "name": "Live sports scores",
      "nodes": [
        {
          "id": "partners",
          "label": "Data partners",
          "role": "Licensed data feeds"
        }
      ]
    },
    {
      "slug": "agentic-swe-platform",
      "name": "Agentic software engineering",
      "nodes": [
        {
          "id": "git",
          "label": "Git provider",
          "role": "Webhooks, clone and PR creation"
        }
      ]
    },
    {
      "slug": "deep-research",
      "name": "Deep research copilot",
      "nodes": [
        {
          "id": "web-search",
          "label": "Web search",
          "role": "Brave / Serp / crawl providers"
        }
      ]
    },
    {
      "slug": "support-agent",
      "name": "Autonomous support agent",
      "nodes": [
        {
          "id": "ticket-src",
          "label": "Zendesk / Intercom",
          "role": "Ticket webhooks and replies"
        }
      ]
    },
    {
      "slug": "sre-incident-agent",
      "name": "SRE incident agent",
      "nodes": [
        {
          "id": "deploys",
          "label": "GitHub deployments",
          "role": "Recent deploys and config changes"
        },
        {
          "id": "war-room",
          "label": "Slack war room",
          "role": "Timeline, hypothesis and approvals"
        }
      ]
    },
    {
      "slug": "procurement-negotiator",
      "name": "Procurement negotiator",
      "nodes": [
        {
          "id": "vendor-api",
          "label": "Vendor portal",
          "role": "Alternate quote channel"
        }
      ]
    },
    {
      "slug": "agent-evalops",
      "name": "Agent EvalOps",
      "nodes": [
        {
          "id": "pr",
          "label": "GitHub PR",
          "role": "Triggers the suite and receives the verdict"
        }
      ]
    },
    {
      "slug": "llm-router",
      "name": "LLM router",
      "nodes": [
        {
          "id": "openai",
          "label": "OpenAI",
          "role": "Hosted frontier models"
        },
        {
          "id": "anthropic",
          "label": "Anthropic",
          "role": "Hosted frontier models"
        },
        {
          "id": "gemini",
          "label": "Gemini",
          "role": "Hosted frontier models"
        }
      ]
    },
    {
      "slug": "voice-assistant",
      "name": "Voice AI assistant",
      "nodes": [
        {
          "id": "telephony",
          "label": "SIP trunk",
          "role": "PSTN numbers and carrier handoff"
        }
      ]
    }
  ],
  "webrtc-media": [
    {
      "slug": "webrtc",
      "name": "Video calling (WebRTC)",
      "nodes": [
        {
          "id": "turn",
          "label": "STUN / TURN relays",
          "role": "NAT discovery and relays for blocked connections"
        },
        {
          "id": "sfu",
          "label": "SFU media servers (Go)",
          "role": "Forward each stream to the other participants"
        }
      ]
    },
    {
      "slug": "practo",
      "name": "Practo / teleconsultation",
      "nodes": [
        {
          "id": "media",
          "label": "TURN / media servers",
          "role": "Relays calls on restrictive networks"
        }
      ]
    },
    {
      "slug": "astrotalk",
      "name": "AstroTalk",
      "nodes": [
        {
          "id": "calls",
          "label": "Calls (WebRTC / telephony)",
          "role": "Voice and video sessions"
        }
      ]
    },
    {
      "slug": "browser-rpa-agent",
      "name": "Browser RPA agent",
      "nodes": [
        {
          "id": "handoff",
          "label": "noVNC / WebRTC handoff",
          "role": "Streams the live browser to an operator"
        }
      ]
    },
    {
      "slug": "voice-assistant",
      "name": "Voice AI assistant",
      "nodes": [
        {
          "id": "edge",
          "label": "PSTN / WebRTC edge",
          "role": "Media termination, jitter buffer and echo cancellation"
        },
        {
          "id": "mixer",
          "label": "Audio mixer",
          "role": "Mixes TTS with filler and flushes on barge-in"
        }
      ]
    },
    {
      "slug": "video-analysis",
      "name": "Video analysis pipeline",
      "nodes": [
        {
          "id": "ingest",
          "label": "RTSP ingest",
          "role": "Receives camera and meeting streams"
        }
      ]
    }
  ]
};

export const conceptSystems: Record<string, string[]> = {
  "adaptive-bitrate-streaming": [
    "youtube",
    "netflix",
    "video-analysis"
  ],
  "authentication": [
    "payments",
    "practo",
    "bnpl",
    "support-agent",
    "browser-rpa-agent",
    "mcp-gateway",
    "guardrails-harness"
  ],
  "back-pressure": [
    "youtube",
    "web-crawler",
    "websocket-scale",
    "bookmyshow",
    "makemytrip",
    "stock-brokerage",
    "live-sports",
    "notification-service",
    "job-scheduler",
    "ad-click-aggregator",
    "message-broker",
    "agentic-swe-platform",
    "sre-incident-agent",
    "agent-harness-runtime",
    "agent-evalops",
    "llm-router",
    "sandbox-execution",
    "voice-assistant",
    "creative-studio",
    "invoice-extraction",
    "code-copilot"
  ],
  "bloom-filter": [
    "web-crawler",
    "web-search"
  ],
  "caching": [
    "youtube",
    "netflix",
    "instagram",
    "twitter",
    "amazon",
    "url-shortener",
    "rate-limiter",
    "typeahead",
    "pastebin",
    "dropbox",
    "google-maps",
    "bookmyshow",
    "makemytrip",
    "airbnb",
    "meeting-scheduler",
    "car-rental",
    "zomato",
    "quora",
    "linkedin",
    "live-sports",
    "redis",
    "drive-photos",
    "web-search",
    "proximity-service",
    "deep-research",
    "mcp-gateway",
    "llm-router",
    "agent-observability",
    "graphrag-platform",
    "creative-studio",
    "code-copilot"
  ],
  "change-data-capture": [
    "youtube",
    "amazon",
    "ad-click-aggregator",
    "trade-reconciliation",
    "agent-harness-runtime"
  ],
  "consistent-hashing": [
    "twitter",
    "whatsapp",
    "rate-limiter",
    "web-crawler",
    "websocket-scale",
    "redis"
  ],
  "distributed-locks": [
    "uber",
    "amazon",
    "bookmyshow",
    "airline",
    "airbnb",
    "meeting-scheduler",
    "car-rental",
    "urban-company",
    "practo",
    "collaborative-editor",
    "agentic-swe-platform",
    "sre-incident-agent",
    "sandbox-execution"
  ],
  "ledger": [
    "payments",
    "astrotalk",
    "bnpl",
    "stock-brokerage",
    "trade-reconciliation"
  ],
  "event-driven": [
    "netflix",
    "instagram",
    "twitter",
    "uber",
    "payments",
    "typeahead",
    "dropbox",
    "google-maps",
    "websocket-scale",
    "airline",
    "nobroker",
    "meeting-scheduler",
    "car-rental",
    "zomato",
    "urban-company",
    "porter",
    "driver-fleet",
    "astrotalk",
    "quora",
    "linkedin",
    "bnpl",
    "stock-brokerage",
    "live-sports",
    "notification-service",
    "job-scheduler",
    "collaborative-editor",
    "ad-click-aggregator",
    "message-broker",
    "agentic-swe-platform",
    "deep-research",
    "trade-reconciliation",
    "sre-incident-agent",
    "procurement-negotiator",
    "agent-harness-runtime",
    "agent-evalops",
    "agent-observability",
    "guardrails-harness",
    "video-analysis",
    "invoice-extraction"
  ],
  "fan-out": [
    "instagram",
    "twitter",
    "quora",
    "linkedin",
    "live-sports",
    "notification-service",
    "web-search",
    "deep-research",
    "creative-studio"
  ],
  "geospatial-indexing": [
    "uber",
    "google-maps",
    "airbnb",
    "nobroker",
    "zomato",
    "urban-company",
    "porter",
    "driver-fleet",
    "proximity-service"
  ],
  "horizontal-scaling": [
    "amazon",
    "websocket-scale",
    "webrtc"
  ],
  "idempotency": [
    "whatsapp",
    "uber",
    "amazon",
    "payments",
    "dropbox",
    "bookmyshow",
    "makemytrip",
    "airline",
    "airbnb",
    "meeting-scheduler",
    "car-rental",
    "zomato",
    "urban-company",
    "porter",
    "practo",
    "astrotalk",
    "bnpl",
    "stock-brokerage",
    "notification-service",
    "job-scheduler",
    "collaborative-editor",
    "ad-click-aggregator",
    "message-broker",
    "agentic-swe-platform",
    "support-agent",
    "trade-reconciliation",
    "browser-rpa-agent",
    "procurement-negotiator",
    "agent-harness-runtime",
    "sandbox-execution",
    "invoice-extraction"
  ],
  "leader-election": [
    "url-shortener",
    "rate-limiter",
    "typeahead",
    "web-crawler",
    "redis",
    "job-scheduler",
    "message-broker",
    "sre-incident-agent"
  ],
  "microservices": [
    "netflix",
    "amazon",
    "support-agent",
    "mcp-gateway"
  ],
  "multi-region": [
    "netflix",
    "whatsapp",
    "uber",
    "webrtc",
    "collaborative-editor",
    "drive-photos",
    "llm-router"
  ],
  "presigned-urls": [
    "youtube",
    "instagram",
    "whatsapp",
    "dropbox",
    "airbnb",
    "nobroker",
    "drive-photos",
    "creative-studio"
  ],
  "rate-limiting": [
    "url-shortener",
    "rate-limiter",
    "pastebin",
    "notification-service",
    "proximity-service",
    "deep-research",
    "mcp-gateway",
    "llm-router",
    "guardrails-harness"
  ],
  "read-replicas": [
    "instagram",
    "redis",
    "proximity-service",
    "graphrag-platform"
  ],
  "saga": [
    "amazon",
    "makemytrip",
    "bnpl",
    "support-agent",
    "procurement-negotiator"
  ],
  "search-indexing": [
    "youtube",
    "twitter",
    "amazon",
    "google-maps",
    "bookmyshow",
    "makemytrip",
    "airbnb",
    "nobroker",
    "zomato",
    "practo",
    "quora",
    "linkedin",
    "drive-photos",
    "web-search",
    "graphrag-platform",
    "video-analysis"
  ],
  "sharding": [
    "youtube",
    "netflix",
    "instagram",
    "whatsapp",
    "payments",
    "url-shortener",
    "typeahead",
    "web-crawler",
    "pastebin",
    "dropbox",
    "google-maps",
    "driver-fleet",
    "quora",
    "linkedin",
    "redis",
    "job-scheduler",
    "drive-photos",
    "web-search",
    "proximity-service",
    "ad-click-aggregator",
    "message-broker",
    "agent-evalops",
    "agent-observability",
    "graphrag-platform",
    "video-analysis"
  ],
  "prefix-trie": [
    "typeahead",
    "code-copilot"
  ],
  "id-generation": [
    "instagram",
    "twitter",
    "url-shortener",
    "pastebin"
  ],
  "webrtc": [
    "webrtc",
    "practo",
    "astrotalk",
    "browser-rpa-agent",
    "voice-assistant"
  ],
  "websockets": [
    "whatsapp",
    "uber",
    "dropbox",
    "websocket-scale",
    "webrtc",
    "airline",
    "nobroker",
    "zomato",
    "porter",
    "driver-fleet",
    "practo",
    "astrotalk",
    "stock-brokerage",
    "live-sports",
    "collaborative-editor",
    "voice-assistant"
  ]
};

export const catalogStats: CatalogStats = {
  "systems": 64,
  "components": 36,
  "concepts": 27,
  "nodes": 896,
  "edges": 1056,
  "flows": 147,
  "steps": 850,
  "conceptVisuals": 7
};
