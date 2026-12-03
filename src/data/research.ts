export const dissertation = {
  title: "Conversation-Aware Hate Speech Detection",
  institution: "Dublin Business School",
  programme: "MSc Artificial Intelligence",
  year: "2026–2027",
  status: "Research in progress",
  description:
    "Investigating how conversational context can improve the interpretation and classification of replies to hateful social media content.",
  problem:
    "Reply-only classification may overlook the relationship between a reply and its original comment, making it difficult to distinguish endorsement, condemnation and neutral responses.",
  aim:
    "Evaluate the contribution of conversational context to hate speech detection and investigate adaptive context selection.",
  keywords: [
    "Natural Language Processing",
    "Machine Learning",
    "Deep Learning",
    "Conversational Context",
    "Text Classification",
    "Responsible AI",
  ],
};

export const researchObjectives = [
  {
    number: "01",
    title: "Comparative model evaluation",
    description:
      "Compare traditional machine learning, neural network and transformer-based approaches.",
  },
  {
    number: "02",
    title: "Conversational context",
    description:
      "Investigate the contribution of original comments and replies to classification performance.",
  },
  {
    number: "03",
    title: "Adaptive context selection",
    description:
      "Explore whether selecting relevant contextual information can improve classification.",
  },
];

export const methodology = [
  {
    title: "Data preparation",
    description:
      "Dataset selection, cleaning, label analysis and exploratory data analysis.",
  },
  {
    title: "Text representation",
    description:
      "Prepare text features, embeddings and tokenised conversational inputs.",
  },
  {
    title: "Model development",
    description:
      "Develop and compare six classification approaches.",
  },
  {
    title: "Context integration",
    description:
      "Evaluate reply-only and context-aware input configurations.",
  },
  {
    title: "Experimental evaluation",
    description:
      "Compare classification metrics and analyse model errors.",
  },
  {
    title: "Research artefact",
    description:
      "Develop an interface for demonstrating the research approach.",
  },
];

export const evaluationMetrics = [
  {
    name: "Accuracy",
    description:
      "The proportion of correctly classified examples.",
  },
  {
    name: "Precision",
    description:
      "The proportion of predicted positive examples that are correct.",
  },
  {
    name: "Recall",
    description:
      "The proportion of actual positive examples correctly identified.",
  },
  {
    name: "Macro F1-score",
    description:
      "The average class-level F1-score, giving equal weight to each class.",
  },
];

export const conversationExamples = [
  {
    id: "endorse",
    label: "Endorsing",
    reply: "I agree with that hateful statement.",
    explanation:
      "The reply expresses support for the original hateful statement.",
  },
  {
    id: "condemn",
    label: "Condemning",
    reply: "That statement is hateful and unacceptable.",
    explanation:
      "The reply challenges or rejects the original hateful statement.",
  },
  {
    id: "neutral",
    label: "Neutral",
    reply: "When was this comment posted?",
    explanation:
      "The reply does not explicitly endorse or condemn the original statement.",
  },
];
