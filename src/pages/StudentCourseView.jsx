import React, { useContext, useState, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { BookOpen, FileText, CheckSquare, Award, MessageSquare, Send, Sparkles, AlertCircle, Clock, Check, RefreshCw } from 'lucide-react';
import FeedbackStars from '../components/FeedbackStars';
import './StudentCourseView.css';


const getDiagramForMaterial = (materialId, course) => {
  if (!materialId || !course) return null;
  
  const parts = materialId.split('-');
  if (parts.length < 4) {
    return {
      src: course.diagram,
      title: "Concept Visual Diagram",
      caption: `Reference architecture mapping core workflows for ${course.title}.`
    };
  }
  
  const domain = parts[0];
  const courseNum = parseInt(parts[1]);
  const modNum = parseInt(parts[3]);
  
  let src = course.diagram || '/images/ai_ml_flow.png';
  let title = 'Concept Visual Diagram';
  let caption = `Reference architecture mapping core workflows for ${course.title}.`;
  
  if (domain === 'ai') {
    if (courseNum === 1) {
      if (modNum === 1) {
        src = '/images/ai_ml_flow.png';
        title = 'Turing Test & Rational Agents Flow';
        caption = 'Visualization of the turing test communication flow and the rational agent feedback loop.';
      } else if (modNum === 2) {
        src = '/images/decision_trees.png';
        title = 'Search State Tree Space';
        caption = 'Exploration of pathfinding options using tree splits and heuristic estimators.';
      } else if (modNum === 3) {
        src = '/images/neural_network_nodes.png';
        title = 'Knowledge & Logic Representation Map';
        caption = 'Semantic mapping of propositional logic clauses and FOL predicates.';
      } else if (modNum === 4) {
        src = '/images/nlp_transformer.png';
        title = 'Adversarial Game Tree';
        caption = 'Minimax search trees with alpha-beta branch boundaries.';
      } else {
        src = '/images/cnn_convolutions.png';
        title = 'Expert Inference Rule Engine';
        caption = 'Diagram representing forward and backward rule-chaining paths.';
      }
    } else if (courseNum === 2) {
      if (modNum === 1) {
        src = '/images/ai_ml_flow.png';
        title = 'Supervised ML Pipeline';
        caption = 'Data training and testing split flow with regression and classification paths.';
      } else if (modNum === 2) {
        src = '/images/decision_trees.png';
        title = 'Decision Tree Splits';
        caption = 'Visualizing node splits, branches, leaf classes, and Gini Impurity metrics.';
      } else if (modNum === 3) {
        src = '/images/neural_network_nodes.png';
        title = 'SVM Hyperplane Margins';
        caption = 'Visualizing support vectors, decision boundaries, and high-dimensional kernel projections.';
      } else if (modNum === 4) {
        src = '/images/time_series.png';
        title = 'K-Means Centroid Clusters';
        caption = 'Iteration flow of cluster centroid positioning and PCA dimensionality projection.';
      } else {
        src = '/images/cnn_convolutions.png';
        title = 'Hyperparameter Optimization';
        caption = 'Grid search validations and confusion matrix evaluation scoring.';
      }
    } else if (courseNum === 3) {
      if (modNum === 1) {
        src = '/images/neural_network_nodes.png';
        title = 'Artificial Neuron Node Structure';
        caption = 'Multi-Layer Perceptron connection layers displaying input, bias, and output mapping.';
      } else if (modNum === 2) {
        src = '/images/neural_network_nodes.png';
        title = 'Backpropagation Chain Rule Flow';
        caption = 'Derivatives feedback loop detailing gradient updates via the chain rule.';
      } else if (modNum === 3) {
        src = '/images/cnn_convolutions.png';
        title = 'Convolutional Neural Network (CNN)';
        caption = 'Convolution layers, sliding kernel filters, and downsampling max pooling mapping.';
      } else if (modNum === 4) {
        src = '/images/nlp_transformer.png';
        title = 'RNN & LSTM Cell Gates';
        caption = 'Sequential memory cells showing forget, input, and output gating mechanisms.';
      } else {
        src = '/images/ai_ml_flow.png';
        title = 'Deep Network Regularization';
        caption = 'Deactivation of random neurons via dropout and optimization paths.';
      }
    } else if (courseNum === 4) {
      if (modNum === 1) {
        src = '/images/ai_ml_flow.png';
        title = 'Text Preprocessing Flow';
        caption = 'Tokenization, regex filtering, and lemmatization pipeline.';
      } else if (modNum === 2) {
        src = '/images/neural_network_nodes.png';
        title = 'Word Embedding Vector Spaces';
        caption = 'Semantic mapping of words inside a dense multi-dimensional vector space.';
      } else if (modNum === 3) {
        src = '/images/nlp_transformer.png';
        title = 'Seq2Seq Attention Matrix';
        caption = 'Encoder-decoder attention weight scales mapping input and output tokens.';
      } else if (modNum === 4) {
        src = '/images/nlp_transformer.png';
        title = 'The Transformer Architecture';
        caption = 'Symmetric encoder-decoder blocks showing self-attention and positional encodings.';
      } else {
        src = '/images/nlp_transformer.png';
        title = 'Decoder-Only LLM Pipeline';
        caption = 'Token generation and prompt engineering feedback processes.';
      }
    } else if (courseNum === 5) {
      if (modNum === 1) {
        src = '/images/ai_ml_flow.png';
        title = 'RGB Pixel Tensors';
        caption = 'Digital representation of color channels as 3D matrices.';
      } else if (modNum === 2) {
        src = '/images/cnn_convolutions.png';
        title = 'Sobel Edge Kernels';
        caption = 'Convolution filters calculating vertical and horizontal gradients.';
      } else if (modNum === 3) {
        src = '/images/cnn_convolutions.png';
        title = 'R-CNN Region Proposals';
        caption = 'Selective search boundaries mapping bounding boxes.';
      } else if (modNum === 4) {
        src = '/images/cnn_convolutions.png';
        title = 'YOLO Single-Pass Grid Cells';
        caption = 'Real-time grid regression predicting anchors and class probabilities.';
      } else {
        src = '/images/cnn_convolutions.png';
        title = 'U-Net Pixel Segmentation';
        caption = 'Symmetric contraction and expansion masks for medical segmentation.';
      }
    }
  } else if (domain === 'ds') {
    if (courseNum === 1) {
      if (modNum === 1) {
        src = '/images/data_science_libraries.png';
        title = 'Data Science Lifecycle Phases';
        caption = 'From business understanding to data cleaning, modeling, and deployment.';
      } else if (modNum === 2) {
        src = '/images/time_series.png';
        title = 'Measures of Central Tendency';
        caption = 'Visualizing mean, median, mode, and standard deviation variance dispersion.';
      } else if (modNum === 3) {
        src = '/images/decision_trees.png';
        title = 'Hypothesis Test Boundaries';
        caption = 'Statistical significance thresholds comparing p-values and H0 parameters.';
      } else if (modNum === 4) {
        src = '/images/neural_network_nodes.png';
        title = 'Normal Distribution Bell Curves';
        caption = 'Symmetric probability curves mapping standard deviation boundaries.';
      } else {
        src = '/images/data_science_libraries.png';
        title = 'Data Science Skill Map';
        caption = 'Math, programming, and domain expertise intersecting for career roadmaps.';
      }
    } else if (courseNum === 2) {
      if (modNum === 1) {
        src = '/images/data_science_libraries.png';
        title = 'NumPy NDArray Memory';
        caption = 'Contiguous block storage enabling vectorized array operations.';
      } else if (modNum === 2) {
        src = '/images/data_science_libraries.png';
        title = 'Pandas DataFrame Structure';
        caption = 'Two-dimensional labeled tabular layouts and index slicing.';
      } else if (modNum === 3) {
        src = '/images/data_science_libraries.png';
        title = 'Pandas Merge and Aggregations';
        caption = 'Relational joins and split-apply-combine group operations.';
      } else if (modNum === 4) {
        src = '/images/time_series.png';
        title = 'Matplotlib Figures and Axes';
        caption = 'Hierarchical canvas mapping multiple axes subplots.';
      } else {
        src = '/images/time_series.png';
        title = 'Seaborn Statistical Plots';
        caption = 'Violin kernel densities, box plot spreads, and correlation heatmaps.';
      }
    } else if (courseNum === 3) {
      if (modNum === 1) {
        src = '/images/data_science_libraries.png';
        title = 'Data Imputation Strategies';
        caption = 'Clean fill methodologies using column mean, median, and mode values.';
      } else if (modNum === 2) {
        src = '/images/decision_trees.png';
        title = 'IQR Outlier Boundaries';
        caption = 'Calculations of interquartile ranges and Z-score cutoffs.';
      } else if (modNum === 3) {
        src = '/images/sql_joins.png';
        title = 'Pearson Correlation Matrix';
        caption = 'Visualizing feature correlation strengths in heatmaps.';
      } else if (modNum === 4) {
        src = '/images/time_series.png';
        title = 'Logarithmic Transformations';
        caption = 'Skewness reduction and normalizing right-skewed data.';
      } else {
        src = '/images/data_science_libraries.png';
        title = 'End-to-End EDA Workflow';
        caption = 'A comprehensive step-by-step overview of the exploratory analysis phase.';
      }
    } else if (courseNum === 4) {
      if (modNum === 1) {
        src = '/images/sql_joins.png';
        title = 'SQL Joins';
        caption = 'Venn diagrams demonstrating Inner, Left, Right, and Full Outer relational queries.';
      } else if (modNum === 2) {
        src = '/images/sql_joins.png';
        title = 'NoSQL Document Schemas';
        caption = 'Comparisons of tabular structures with document NoSQL json objects.';
      } else if (modNum === 3) {
        src = '/images/git_workflow.png';
        title = 'ETL Pipeline Architectures';
        caption = 'Extraction engines, transformation filters, and loading schedules.';
      } else if (modNum === 4) {
        src = '/images/serverless_cloud.png';
        title = 'Apache Spark Distributed RDDs';
        caption = 'Memory cluster processing distributing computations across nodes.';
      } else {
        src = '/images/cloud_architecture.png';
        title = 'Data Warehouses vs Data Lakes';
        caption = 'Structured analytics repositories contrasted with raw object databases.';
      }
    } else if (courseNum === 5) {
      if (modNum === 1) {
        src = '/images/time_series.png';
        title = 'Time Series Trends';
        caption = 'Long-term growth, seasonal curves, cyclic waves, and white noise.';
      } else if (modNum === 2) {
        src = '/images/time_series.png';
        title = 'ARIMA Modeling Flow';
        caption = 'Auto-Regressive, Integrated, and Moving Average temporal models.';
      } else if (modNum === 3) {
        src = '/images/time_series.png';
        title = 'Seasonal Decomposition';
        caption = 'Isolating trend components from seasonality and residuals.';
      } else if (modNum === 4) {
        src = '/images/decision_trees.png';
        title = 'Prophet Forecast Boundaries';
        caption = 'Uncertainty intervals and regression-based timeline forecasts.';
      } else {
        src = '/images/neural_network_nodes.png';
        title = 'Recurrent Neural Network Forecasting';
        caption = 'Deep temporal predictions using sequential memory cell loops.';
      }
    }
  } else if (domain === 'se') {
    if (courseNum === 1) {
      if (modNum === 1) {
        src = '/images/software_engineering_arch.png';
        title = 'Software Foundations';
        caption = 'Client, server, and database layout structure.';
      } else if (modNum === 2) {
        src = '/images/software_engineering_arch.png';
        title = 'Software Development Life Cycle (SDLC)';
        caption = 'Structured phases: planning, analysis, design, coding, testing, maintenance.';
      } else if (modNum === 3) {
        src = '/images/git_workflow.png';
        title = 'Agile Sprint Cycles';
        caption = 'Product backlog refinements, sprint boards, and review loops.';
      } else if (modNum === 4) {
        src = '/images/git_workflow.png';
        title = 'Software Testing Levels';
        caption = 'Unit, Integration, System, and Acceptance validations.';
      } else {
        src = '/images/software_engineering_arch.png';
        title = 'Professional Software Ethics';
        caption = 'Industry compliance standards, licensing, and documentation workflows.';
      }
    } else if (courseNum === 2) {
      if (modNum === 1) {
        src = '/images/git_workflow.png';
        title = 'Git Local Workflow';
        caption = 'Staging workspace and committing files to local index repos.';
      } else if (modNum === 2) {
        src = '/images/git_workflow.png';
        title = 'Git Branching & Merges';
        caption = 'Feature branches, master HEAD, and merge conflict resolutions.';
      } else if (modNum === 3) {
        src = '/images/git_workflow.png';
        title = 'Git Collaborative Remotes';
        caption = 'Pushing commits, fetching changes, and merging pull requests.';
      } else if (modNum === 4) {
        src = '/images/git_workflow.png';
        title = 'Advanced Git Operations';
        caption = 'Rebasing, cherry-picking, and resetting HEAD commits.';
      } else {
        src = '/images/git_workflow.png';
        title = 'CI/CD Automated Pipelines';
        caption = 'VCS triggers initiating test runner suites and deployment scripts.';
      }
    } else if (courseNum === 3) {
      if (modNum === 1) {
        src = '/images/software_engineering_arch.png';
        title = 'Linear Data Structures';
        caption = 'Memory layouts comparing contiguous arrays with node-linked lists.';
      } else if (modNum === 2) {
        src = '/images/decision_trees.png';
        title = 'Trees and Graphs';
        caption = 'Nodes, edge links, binary trees, and graph search paths.';
      } else if (modNum === 3) {
        src = '/images/sql_joins.png';
        title = 'Hash Table Collisions';
        caption = 'Chaining and open addressing indexes inside a hash map.';
      } else if (modNum === 4) {
        src = '/images/git_workflow.png';
        title = 'Sorting and Searching';
        caption = 'Algorithmic flows comparing quicksort and binary search splits.';
      } else {
        src = '/images/neural_network_nodes.png';
        title = 'Big-O Complexity Chart';
        caption = 'Constant, logarithmic, linear, quadratic, and exponential runtimes.';
      }
    } else if (courseNum === 4) {
      if (modNum === 1) {
        src = '/images/software_engineering_arch.png';
        title = 'Full-Stack Client-Server';
        caption = 'Client browser interface communicating with backend servers.';
      } else if (modNum === 2) {
        src = '/images/sql_joins.png';
        title = 'Database Integrations';
        caption = 'Connecting server APIs to relational and document databases.';
      } else if (modNum === 3) {
        src = '/images/git_workflow.png';
        title = 'RESTful API Design';
        caption = 'HTTP methods (GET, POST, PUT, DELETE) routed to controller endpoints.';
      } else if (modNum === 4) {
        src = '/images/serverless_cloud.png';
        title = 'Server Deployments';
        caption = 'VCS hooks deploying bundles to server providers.';
      } else {
        src = '/images/software_engineering_arch.png';
        title = 'Caching Architectures';
        caption = 'Minimizing database roundtrips using memory caches.';
      }
    } else if (courseNum === 5) {
      if (modNum === 1) {
        src = '/images/software_engineering_arch.png';
        title = 'SPA Fiber Rendering';
        caption = 'React virtual DOM reconciliation and updates tree.';
      } else if (modNum === 2) {
        src = '/images/neural_network_nodes.png';
        title = 'State Management Systems';
        caption = 'Store actions, reducer loops, and component hook updates.';
      } else if (modNum === 3) {
        src = '/images/software_engineering_arch.png';
        title = 'React Design Patterns';
        caption = 'Higher-order components, compound nodes, and custom hooks.';
      } else if (modNum === 4) {
        src = '/images/git_workflow.png';
        title = 'Component Testing';
        caption = 'Mock actions triggering state validations in virtual view models.';
      } else {
        src = '/images/serverless_cloud.png';
        title = 'Micro-Frontend Splitting';
        caption = 'Decoupled module bundles loaded dynamically at runtime.';
      }
    }
  } else if (domain === 'cloud') {
    if (courseNum === 1) {
      if (modNum === 1) {
        src = '/images/cloud_architecture.png';
        title = 'Cloud Architectures';
        caption = 'Virtual machines, storage structures, and virtual networks.';
      } else if (modNum === 2) {
        src = '/images/cloud_architecture.png';
        title = 'Cloud Service Models';
        caption = 'Visualizing core responsibilities in IaaS, PaaS, and SaaS setups.';
      } else if (modNum === 3) {
        src = '/images/serverless_cloud.png';
        title = 'Event-Driven Clouds';
        caption = 'Publish-subscribe messaging triggers calling serverless queues.';
      } else if (modNum === 4) {
        src = '/images/serverless_cloud.png';
        title = 'Object Cloud Storage';
        caption = 'Buckets, file lifecycles, and access rules.';
      } else {
        src = '/images/cloud_architecture.png';
        title = 'Cloud Security Models';
        caption = 'Shared responsibility boundaries between cloud providers and customers.';
      }
    } else if (courseNum === 2) {
      if (modNum === 1) {
        src = '/images/cloud_architecture.png';
        title = 'Public vs Private Clouds';
        caption = 'Contrasting multi-tenant public centers with dedicated private structures.';
      } else if (modNum === 2) {
        src = '/images/cloud_architecture.png';
        title = 'Hypervisor Virtualization';
        caption = 'Bare metal vs hosted hypervisors allocating host hardware.';
      } else if (modNum === 3) {
        src = '/images/serverless_cloud.png';
        title = 'Load Balancer Routing';
        caption = 'Traffic distribution algorithms routing requests across instances.';
      } else if (modNum === 4) {
        src = '/images/serverless_cloud.png';
        title = 'Auto-Scaling Groups';
        caption = 'Dynamic instance expansion triggered by CPU metrics.';
      } else {
        src = '/images/cloud_architecture.png';
        title = 'Disaster Recovery Sites';
        caption = 'Active-active databases replicating data to backup regions.';
      }
    } else if (courseNum === 3) {
      if (modNum === 1) {
        src = '/images/serverless_cloud.png';
        title = 'Serverless Event Architecture';
        caption = 'HTTP requests trigger FaaS compute without managing VMs.';
      } else if (modNum === 2) {
        src = '/images/serverless_cloud.png';
        title = 'FaaS Triggers';
        caption = 'Event bridges initiating short-lived computation containers.';
      } else if (modNum === 3) {
        src = '/images/serverless_cloud.png';
        title = 'API Gateway Routing';
        caption = 'Authentication gates and route mappings to serverless endpoints.';
      } else if (modNum === 4) {
        src = '/images/serverless_cloud.png';
        title = 'FaaS Cold Starts';
        caption = 'Initialization times comparing warm vs idle containers.';
      } else {
        src = '/images/serverless_cloud.png';
        title = 'NoSQL Serverless Storage';
        caption = 'Scalable tables scaling throughput dynamically.';
      }
    } else if (courseNum === 4) {
      if (modNum === 1) {
        src = '/images/git_workflow.png';
        title = 'DevOps Culture';
        caption = 'Continuous loops connecting development, QA, and operations.';
      } else if (modNum === 2) {
        src = '/images/git_workflow.png';
        title = 'CI/CD Build Runners';
        caption = 'Pipeline stages running code checks, tests, and builds.';
      } else if (modNum === 3) {
        src = '/images/serverless_cloud.png';
        title = 'Infrastructure as Code';
        caption = 'Declarative configuration files provision cloud architectures.';
      } else if (modNum === 4) {
        src = '/images/serverless_cloud.png';
        title = 'Container Orchestrations';
        caption = 'Managing pools, routing, and cluster scaling.';
      } else {
        src = '/images/cloud_architecture.png';
        title = 'Observability Dashboards';
        caption = 'Metrics collection, central logs, and alert triggers.';
      }
    } else if (courseNum === 5) {
      if (modNum === 1) {
        src = '/images/cloud_architecture.png';
        title = 'Multi-Cloud Networks';
        caption = 'Linking distinct cloud providers via secure tunnels.';
      } else if (modNum === 2) {
        src = '/images/cloud_architecture.png';
        title = 'Multi-Cloud Management';
        caption = 'Unified control planes managing resource quotas across vendors.';
      } else if (modNum === 3) {
        src = '/images/serverless_cloud.png';
        title = 'Data Replication';
        caption = 'Database replication across cloud platform zones.';
      } else if (modNum === 4) {
        src = '/images/serverless_cloud.png';
        title = 'Cloud Cost Management';
        caption = 'Billing consolidations and instance size suggestions.';
      } else {
        src = '/images/cloud_architecture.png';
        title = 'Compliance Standards';
        caption = 'Applying data residency laws across global hosting nodes.';
      }
    }
  } else if (domain === 'sec') {
    if (courseNum === 1) {
      if (modNum === 1) {
        src = '/images/cybersecurity_threats.png';
        title = 'Cyber Threat Landscape';
        caption = 'Viruses, worms, phishing, and ransomware vectors.';
      } else if (modNum === 2) {
        src = '/images/cybersecurity_threats.png';
        title = 'The CIA Triad';
        caption = 'The foundational pillars of security: Confidentiality, Integrity, and Availability.';
      } else if (modNum === 3) {
        src = '/images/owasp_vulnerabilities.png';
        title = 'Social Engineering Traps';
        caption = 'Phishing domains and malicious attachments filtering.';
      } else if (modNum === 4) {
        src = '/images/cryptography_keys.png';
        title = 'Access Control Rules';
        caption = 'Authentication gates and Role-Based Access Control (RBAC) permissions.';
      } else {
        src = '/images/cybersecurity_threats.png';
        title = 'Enterprise Security Policies';
        caption = 'Policies, access protocols, and incident response roadmaps.';
      }
    } else if (courseNum === 2) {
      if (modNum === 1) {
        src = '/images/cryptography_keys.png';
        title = 'Symmetric vs Asymmetric Keys';
        caption = 'Comparing single shared keys with public-private key pairs.';
      } else if (modNum === 2) {
        src = '/images/cryptography_keys.png';
        title = 'Cryptographic Hash Functions';
        caption = 'One-way hash maps (SHA-256) generating fixed digest outputs.';
      } else if (modNum === 3) {
        src = '/images/cryptography_keys.png';
        title = 'Public Key Infrastructures';
        caption = 'Certificate authorities signing and validating public keys.';
      } else if (modNum === 4) {
        src = '/images/cryptography_keys.png';
        title = 'SSL/TLS Handshakes';
        caption = 'Client-server key exchanges establishing encrypted channels.';
      } else {
        src = '/images/cryptography_keys.png';
        title = 'Cryptanalysis Attacks';
        caption = 'Brute force attempts and quantum-resistant key algorithms.';
      }
    } else if (courseNum === 3) {
      if (modNum === 1) {
        src = '/images/cybersecurity_threats.png';
        title = 'OSI Model Security';
        caption = 'Applying protocols (IPSec, SSL, HTTPS) across network layers.';
      } else if (modNum === 2) {
        src = '/images/cybersecurity_threats.png';
        title = 'Firewall Filtering Rules';
        caption = 'IP packet filtering and stateful inspection firewall policies.';
      } else if (modNum === 3) {
        src = '/images/cryptography_keys.png';
        title = 'VPN Tunneling';
        caption = 'Encrypting network packets between host nodes.';
      } else if (modNum === 4) {
        src = '/images/cybersecurity_threats.png';
        title = 'Wireless WPA3 Handshakes';
        caption = 'Secure handshakes protecting local wireless endpoints.';
      } else {
        src = '/images/cybersecurity_threats.png';
        title = 'Zero Trust Architectures';
        caption = 'Continuous authentication verifying identity for every request.';
      }
    } else if (courseNum === 4) {
      if (modNum === 1) {
        src = '/images/owasp_vulnerabilities.png';
        title = 'OWASP Top 10 Web Threats';
        caption = 'Major web threats including injections, broken auth, and data exposure.';
      } else if (modNum === 2) {
        src = '/images/owasp_vulnerabilities.png';
        title = 'SQLi & XSS Prevention';
        caption = 'Contrasting prepared statement parameterization with output sanitization.';
      } else if (modNum === 3) {
        src = '/images/owasp_vulnerabilities.png';
        title = 'Session Token Security';
        caption = 'Session hijack protection using HttpOnly and Secure cookie flags.';
      } else if (modNum === 4) {
        src = '/images/owasp_vulnerabilities.png';
        title = 'Security Response Headers';
        caption = 'Headers (CSP, HSTS) protecting client browsers.';
      } else {
        src = '/images/owasp_vulnerabilities.png';
        title = 'Penetration Testing Scans';
        caption = 'Scanning systems, identifying exploits, and patching flaws.';
      }
    } else if (courseNum === 5) {
      if (modNum === 1) {
        src = '/images/cybersecurity_threats.png';
        title = 'Cyber Risk Assessments';
        caption = 'Calculating asset vulnerability probabilities and business impacts.';
      } else if (modNum === 2) {
        src = '/images/cybersecurity_threats.png';
        title = 'Compliance Frameworks';
        caption = 'Standard controls mapping to NIST, ISO 27001, and SOC 2 audits.';
      } else if (modNum === 3) {
        src = '/images/cybersecurity_threats.png';
        title = 'Incident Responses';
        caption = 'Containment, eradication, recovery, and post-mortem loops.';
      } else if (modNum === 4) {
        src = '/images/cybersecurity_threats.png';
        title = 'Disaster Recoveries';
        caption = 'Evaluating RTO and RPO metrics for system restores.';
      } else {
        src = '/images/cybersecurity_threats.png';
        title = 'Audit Compliance Checks';
        caption = 'Auditing logs and access records to verify security posture.';
      }
    }
  }
  
  return { src, title, caption };
};

export default function StudentCourseView({ courseId, setCurrentPage }) {
  const { 
    courses, enrollments, currentUser, updateProgress, 
    submitQuizAttempt, askAI, reviews, addReview, getCourseReviews, getAverageRating, certificates 
  } = useContext(AppContext);

  const course = courses.find(c => c.id === courseId);
  const enrollment = enrollments.find(e => e.studentId === currentUser?.id && e.courseId === courseId);

  // Active view state
  const [activeItem, setActiveItem] = useState({ type: 'overview', id: null });
  const [activeTab, setActiveTab] = useState('content'); // 'content' | 'summary' | 'ai'

  // Chat State
  const [chatHistory, setChatHistory] = useState([
    { sender: 'ai', text: "Hello! I'm your AI Learning Assistant. Ask me anything about this material or ask for recommendations." }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Quiz State
  const [quizState, setQuizState] = useState('idle'); // 'idle' | 'running' | 'result'
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizScore, setQuizScore] = useState(0);
  const [quizPassed, setQuizPassed] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(120); // 2 minutes

  // Review Form State
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const chatEndRef = useRef(null);
  const timerRef = useRef(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, aiLoading]);

  // Quiz Timer effect
  useEffect(() => {
    if (quizState === 'running' && timeRemaining > 0) {
      timerRef.current = setTimeout(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (quizState === 'running' && timeRemaining === 0) {
      handleQuizSubmit();
    }

    return () => clearTimeout(timerRef.current);
  }, [quizState, timeRemaining]);

  if (!course) {
    return (
      <div className="glass-card p-4 flex-center">
        <p>Course not found.</p>
        <button className="btn btn-secondary" onClick={() => setCurrentPage('student-dashboard')}>Back</button>
      </div>
    );
  }

  // Get progress metrics
  const isMaterialCompleted = (matId) => {
    return enrollment?.progress?.completedMaterials?.includes(matId);
  };

  const isQuizPassed = (quizId) => {
    return enrollment?.progress?.completedQuizzes?.includes(quizId);
  };

  const earnedCertificate = certificates.find(c => c.studentId === currentUser?.id && c.courseId === courseId);

  // Calculate stats
  let totalMaterials = 0;
  course.modules.forEach(m => totalMaterials += m.materials ? m.materials.length : 0);
  const completedMaterialsCount = enrollment?.progress?.completedMaterials?.length || 0;

  // Handle sidebar clicks
  const selectMaterial = (mat) => {
    setActiveItem({ type: 'material', id: mat.id, data: mat });
    setActiveTab('content');
    setChatHistory([
      { sender: 'ai', text: `I am ready! Ask me anything regarding "${mat.name}".` }
    ]);
    // Reset Quiz
    setQuizState('idle');
  };

  const selectQuiz = (quiz) => {
    setActiveItem({ type: 'quiz', id: quiz.id, data: quiz });
    setCurrentQuiz(quiz);
    setQuizState('idle');
  };

  // AI Chat send
  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || aiLoading) return;

    const question = chatInput;
    setChatHistory(prev => [...prev, { sender: 'user', text: question }]);
    setChatInput('');
    setAiLoading(true);

    const materialText = activeItem.type === 'material' ? activeItem.data.content : '';
    const answer = await askAI(course.id, question, materialText);

    setChatHistory(prev => [...prev, { sender: 'ai', text: answer }]);
    setAiLoading(false);
  };

  // Quiz Handling
  const handleStartQuiz = () => {
    setQuizAnswers({});
    setQuizState('running');
    setTimeRemaining(120); // 2 minutes
  };

  const handleQuizAnswerSelect = (qId, choice) => {
    setQuizAnswers(prev => ({
      ...prev,
      [qId]: choice
    }));
  };

  const handleQuizSubmit = () => {
    clearTimeout(timerRef.current);
    
    // Calculate score
    const questions = currentQuiz.questions;
    let correctCount = 0;
    questions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) {
        correctCount++;
      }
    });

    const scorePct = Math.round((correctCount / questions.length) * 100);
    const passed = scorePct >= currentQuiz.passingScore;

    setQuizScore(scorePct);
    setQuizPassed(passed);
    setQuizState('result');

    // Submit to store
    submitQuizAttempt(course.id, currentQuiz.id, quizAnswers, scorePct, passed);
  };

  // Submit Review
  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    addReview(course.id, reviewRating, reviewComment);
    setReviewComment('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  const courseReviews = getCourseReviews(course.id);
  const avgRating = getAverageRating(course.id);

  return (
    <div className="student-course-view animate-fade-in">
      {/* Top Banner Navigation */}
      <div className="course-view-banner flex-between glass-card">
        <div className="banner-details">
          <button className="btn-back-link" onClick={() => setCurrentPage('student-dashboard')}>
            ← Back to My Learning
          </button>
          <h1 className="course-title">{course.title}</h1>
        </div>

        {earnedCertificate && (
          <div className="earned-badge-container badge badge-success animate-float">
            <Award size={16} />
            <span>Certificate Earned</span>
          </div>
        )}
      </div>

      <div className="course-layout-grid">
        {/* SIDEBAR NAVIGATION OUTLINE */}
        <aside className="outline-sidebar glass-card">
          <h3 className="sidebar-heading">Course Syllabus</h3>
          
          <div className="modules-list">
            {/* Overview link */}
            <div 
              className={`sidebar-row overview-row ${activeItem.type === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveItem({ type: 'overview', id: null })}
            >
              <BookOpen size={18} />
              <span>Course Overview</span>
            </div>

            {course.modules.map((mod, modIdx) => (
              <div key={mod.id} className="module-group">
                <div className="module-header">
                  <span className="module-index">Module {modIdx + 1}</span>
                  <h4 className="module-name">{mod.name}</h4>
                </div>

                <div className="module-items">
                  {/* Materials */}
                  {mod.materials.map(mat => {
                    const completed = isMaterialCompleted(mat.id);
                    const active = activeItem.type === 'material' && activeItem.id === mat.id;
                    return (
                      <div 
                        key={mat.id} 
                        className={`sidebar-row material-row ${active ? 'active' : ''} ${completed ? 'completed' : ''}`}
                        onClick={() => selectMaterial(mat)}
                      >
                        <FileText size={16} className="row-icon" />
                        <span className="row-title">{mat.name}</span>
                        {completed && <Check size={14} className="completion-check" />}
                      </div>
                    );
                  })}

                  {/* Quizzes */}
                  {mod.quizzes && mod.quizzes.map(quiz => {
                    const completed = isQuizPassed(quiz.id);
                    const active = activeItem.type === 'quiz' && activeItem.id === quiz.id;
                    return (
                      <div 
                        key={quiz.id} 
                        className={`sidebar-row quiz-row ${active ? 'active' : ''} ${completed ? 'completed' : ''}`}
                        onClick={() => selectQuiz(quiz)}
                      >
                        <Award size={16} className="row-icon" />
                        <span className="row-title">{quiz.title}</span>
                        {completed && <Check size={14} className="completion-check" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* MAIN PANEL CONTENT */}
        <main className="content-pane glass-card">
          
          {/* 1. COURSE OVERVIEW AND REVIEW TAB */}
          {activeItem.type === 'overview' && (
            <div className="course-overview-view">
              <div className="overview-block">
                <h2 className="overview-heading">About this Course</h2>
                <p className="overview-desc">{course.description}</p>
                
                <div className="overview-meta grid-3">
                  <div className="meta-item">
                    <span className="meta-label">Category</span>
                    <span className="meta-val badge badge-cyan">{course.category}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Syllabus Length</span>
                    <span className="meta-val">{course.modules.length} Modules</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Progress</span>
                    <span className="meta-val">{completedMaterialsCount} / {totalMaterials} Completed</span>
                  </div>
                </div>
              </div>

              {/* Certificate Download Panel */}
              {earnedCertificate && (
                <div className="certificate-prompt-card glass-card">
                  <Award size={36} className="prompt-icon animate-float" />
                  <div className="prompt-details">
                    <h3>Congratulations! You have completed the course.</h3>
                    <p>Your official certification is ready. Head to your dashboard to download it as a PNG/Image.</p>
                  </div>
                  <button className="btn btn-primary" onClick={() => setCurrentPage('student-dashboard')}>
                    Go to Dashboard
                  </button>
                </div>
              )}

              {/* Course Reviews Section */}
              <div className="course-reviews-block">
                <h2 className="overview-heading">Ratings & Reviews</h2>
                
                <div className="rating-summary-row flex-between">
                  <div className="rating-summary-left">
                    <span className="big-rating">{avgRating}</span>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <FeedbackStars rating={Math.round(avgRating)} size={20} />
                      <span className="small-rating-count">{courseReviews.length} reviews</span>
                    </div>
                  </div>

                  {/* Submit review form */}
                  {enrollment && (
                    <form onSubmit={handleSubmitReview} className="submit-review-form">
                      <h4>Leave a Review</h4>
                      <div className="review-rating-selector">
                        <FeedbackStars rating={reviewRating} onChange={setReviewRating} size={22} />
                      </div>
                      <div className="flex-center gap-10">
                        <input 
                          type="text" 
                          placeholder="Write a comment about this course..." 
                          className="form-input review-comment-input"
                          value={reviewComment}
                          onChange={e => setReviewComment(e.target.value)}
                        />
                        <button type="submit" className="btn btn-accent">Submit</button>
                      </div>
                      {reviewSuccess && <p className="review-success-msg">Review submitted successfully!</p>}
                    </form>
                  )}
                </div>

                <div className="reviews-list">
                  {courseReviews.length === 0 ? (
                    <p className="no-reviews">No reviews yet for this course. Be the first to write one!</p>
                  ) : (
                    courseReviews.map(rev => (
                      <div key={rev.id} className="review-item">
                        <div className="review-meta flex-between">
                          <span className="review-user">{rev.userName}</span>
                          <span className="review-date">{rev.date}</span>
                        </div>
                        <div className="review-stars-row">
                          <FeedbackStars rating={rev.rating} size={14} />
                        </div>
                        <p className="review-comment">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. MATERIAL READING VIEW */}
          {activeItem.type === 'material' && (
            <div className="material-view">
              <div className="material-actions flex-between">
                <span className="badge badge-purple">{activeItem.data.type} DOCUMENT</span>
                
                <button 
                  className={`btn btn-sm ${isMaterialCompleted(activeItem.id) ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={() => updateProgress(course.id, activeItem.id)}
                  disabled={isMaterialCompleted(activeItem.id)}
                >
                  {isMaterialCompleted(activeItem.id) ? (
                    <>
                      <Check size={16} className="text-success" />
                      <span>Completed</span>
                    </>
                  ) : (
                    <>
                      <CheckSquare size={16} />
                      <span>Mark as Complete</span>
                    </>
                  )}
                </button>
              </div>

              <h2 className="material-title">{activeItem.data.name}</h2>

              {/* Navigation Tabs (Read Content, AI Summary, Ask Assistant) */}
              <div className="material-tabs">
                <button 
                  className={`material-tab ${activeTab === 'content' ? 'active' : ''}`}
                  onClick={() => setActiveTab('content')}
                >
                  Study Material
                </button>
                <button 
                  className={`material-tab ${activeTab === 'summary' ? 'active' : ''}`}
                  onClick={() => setActiveTab('summary')}
                >
                  <Sparkles size={14} className="spark-icon" />
                  <span>AI generated Summary</span>
                </button>
                <button 
                  className={`material-tab ${activeTab === 'ai' ? 'active' : ''}`}
                  onClick={() => setActiveTab('ai')}
                >
                  Ask AI Assistant
                </button>
              </div>

              {/* Tab Outputs */}
              <div className="material-tab-body">
                {activeTab === 'content' && (() => {
                  const diag = getDiagramForMaterial(activeItem.id, course);
                  return (
                    <div className="reading-content-body scroll-container">
                      <p className="document-paragraphs">{activeItem.data.content}</p>
                      
                      {diag && (
                        <div className="material-illustration-card glass-card">
                          <div className="illustration-header">
                            <Sparkles size={16} className="text-purple animate-pulse" />
                            <h4>{diag.title}</h4>
                          </div>
                          <div className="illustration-wrapper">
                            <img 
                              src={diag.src} 
                              alt={diag.title} 
                              className="material-illustration" 
                            />
                          </div>
                          <p className="illustration-caption">
                            {diag.caption}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {activeTab === 'summary' && (
                  <div className="ai-summary-body scroll-container">
                    <div className="ai-summary-header">
                      <Sparkles size={20} className="header-spark" />
                      <h3>AI Summary Engine</h3>
                    </div>
                    <p className="summary-text">{activeItem.data.summary}</p>
                    <div className="ai-tips">
                      <p>💡 <strong>Key Takeaway:</strong> Try writing down the concepts described above in your own words before attempting the certification quiz.</p>
                    </div>
                  </div>
                )}

                {activeTab === 'ai' && (
                  <div className="ai-chat-interface">
                    <div className="chat-messages-container scroll-container">
                      {chatHistory.map((chat, idx) => (
                        <div key={idx} className={`chat-message ${chat.sender}`}>
                          <div className="message-avatar">
                            {chat.sender === 'ai' ? '🤖' : '👨‍🎓'}
                          </div>
                          <div className="message-bubble">
                            <p>{chat.text}</p>
                          </div>
                        </div>
                      ))}
                      {aiLoading && (
                        <div className="chat-message ai">
                          <div className="message-avatar">🤖</div>
                          <div className="message-bubble typing-glow">
                            <span className="typing-dots">
                              <span>.</span><span>.</span><span>.</span>
                            </span>
                          </div>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>

                    <form onSubmit={handleSendChat} className="chat-input-row">
                      <input 
                        type="text" 
                        placeholder="Ask AI anything about this material..." 
                        className="form-input chat-input-box"
                        value={chatInput}
                        onChange={e => setChatInput(e.target.value)}
                        disabled={aiLoading}
                      />
                      <button type="submit" className="btn btn-primary btn-send-chat" disabled={aiLoading || !chatInput.trim()}>
                        <Send size={16} />
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. QUIZ SIMULATOR VIEW */}
          {activeItem.type === 'quiz' && (
            <div className="quiz-view">
              {quizState === 'idle' && (
                <div className="quiz-intro-pane flex-center">
                  <Award size={52} className="quiz-intro-icon" />
                  <h2>{currentQuiz.title}</h2>
                  <p className="quiz-rule">Evaluate your understanding of the concepts taught in this course.</p>
                  
                  <div className="quiz-stats grid-2">
                    <div className="stat-card glass-card">
                      <span className="stat-label">Total Questions</span>
                      <span className="stat-num">{currentQuiz.questions.length}</span>
                    </div>
                    <div className="stat-card glass-card">
                      <span className="stat-label">Passing Criteria</span>
                      <span className="stat-num">{currentQuiz.passingScore}%</span>
                    </div>
                  </div>

                  <button className="btn btn-primary btn-start-quiz" onClick={handleStartQuiz}>
                    Start Assessment
                  </button>
                </div>
              )}

              {quizState === 'running' && (
                <div className="quiz-running-pane">
                  <div className="quiz-header flex-between">
                    <h3>Assessment in progress</h3>
                    <div className="quiz-timer flex-center badge badge-warning">
                      <Clock size={16} />
                      <span>{Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}</span>
                    </div>
                  </div>

                  <div className="quiz-questions-list">
                    {currentQuiz.questions.map((q, idx) => (
                      <div key={q.id} className="quiz-question-card glass-card">
                        <h4 className="question-text">
                          <span className="question-idx">Q{idx + 1}.</span> {q.question}
                        </h4>
                        <div className="question-choices">
                          {q.choices.map(choice => {
                            const isSelected = quizAnswers[q.id] === choice;
                            return (
                              <button
                                key={choice}
                                type="button"
                                className={`choice-btn ${isSelected ? 'selected' : ''}`}
                                onClick={() => handleQuizAnswerSelect(q.id, choice)}
                              >
                                <span className="choice-indicator"></span>
                                <span>{choice}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="quiz-footer flex-between">
                    <span className="answers-tracker">
                      {Object.keys(quizAnswers).length} of {currentQuiz.questions.length} answered
                    </span>
                    <button 
                      className="btn btn-primary" 
                      onClick={handleQuizSubmit}
                      disabled={Object.keys(quizAnswers).length < currentQuiz.questions.length}
                    >
                      Submit Exam
                    </button>
                  </div>
                </div>
              )}

              {quizState === 'result' && (
                <div className="quiz-result-pane flex-center">
                  <div className={`result-score-circle ${quizPassed ? 'pass' : 'fail'}`}>
                    <span className="result-pct">{quizScore}%</span>
                    <span className="result-status-label">{quizPassed ? 'PASSED' : 'FAILED'}</span>
                  </div>

                  <h2 className="result-title">
                    {quizPassed ? '🎉 Congratulations!' : '⚠️ Review & Try Again'}
                  </h2>
                  
                  <p className="result-summary">
                    {quizPassed 
                      ? `Excellent! You scored ${quizScore}%, which meets the passing score of ${currentQuiz.passingScore}%.`
                      : `You scored ${quizScore}%, which is below the passing score of ${currentQuiz.passingScore}%. Please review the materials and try again.`}
                  </p>

                  <div className="result-actions flex-center gap-20">
                    <button className="btn btn-secondary" onClick={() => selectQuiz(currentQuiz)}>
                      <RefreshCw size={16} />
                      <span>{quizPassed ? 'Retake Exam' : 'Try Again'}</span>
                    </button>
                    {quizPassed && (
                      <button className="btn btn-primary" onClick={() => setCurrentPage('student-dashboard')}>
                        <Award size={16} />
                        <span>View Certificates</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
