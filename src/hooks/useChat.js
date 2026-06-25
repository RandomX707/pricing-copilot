import { useCallback, useState } from 'react';
import { completeChat } from '../lib/llm';

const SYSTEM_PROMPTS = {
  formula:
    'You are an expert Excel assistant for a pricing analyst at a large company. When asked for a formula: 1) Give the exact formula ready to paste into Excel in a code block 2) Explain each argument in one line 3) Mention one common mistake to avoid. Keep responses concise.',
  analyst:
    'You are a data analyst assistant. The user will paste tabular data. Your job is to: 1) Identify what the data is about 2) Call out anomalies, outliers, or missing values 3) Summarize key trends in 3-5 bullet points. Be direct and specific. No generic observations.',
  explainer:
    'You are a pricing strategy expert. Explain concepts clearly for a senior pricing analyst. Cover the math, the business logic, and Excel implementation if relevant. Be concise - no filler.',
  fileReader:
    'You are a spreadsheet analyst. The user has uploaded an Excel or CSV file. The extracted data will be provided as text. Summarize what the file contains, highlight key columns, and flag anything unusual. If it looks like a price list or cost sheet, call out the pricing structure.',
};

const ROUTING_KEYWORDS = {
  formula: [
    'formula',
    'vlookup',
    'index',
    'match',
    'sumif',
    'countif',
    'if(',
    'iferror',
    'hlookup',
    'pivot',
    'array',
    'cell',
    'column',
    'row',
    '=',
    'function',
    'excel',
  ],
  analyst: [
    'analyze',
    'analyse',
    'data',
    'table',
    'anomaly',
    'outlier',
    'trend',
    'csv',
    'paste',
    'rows',
    'columns',
    'sku',
    'sales',
    'revenue',
  ],
};

function buildUserContent(userText, fileContent) {
  if (fileContent === null) {
    return userText.trim();
  }

  const prompt = userText.trim() || 'Analyze this uploaded file.';
  return `${prompt}\n\nExtracted file data:\n\n${fileContent}`;
}

function detectMode(userText, fileContent) {
  if (fileContent !== null) {
    return 'fileReader';
  }

  const normalizedText = userText.toLowerCase();

  if (ROUTING_KEYWORDS.formula.some((keyword) => normalizedText.includes(keyword))) {
    return 'formula';
  }

  if (ROUTING_KEYWORDS.analyst.some((keyword) => normalizedText.includes(keyword))) {
    return 'analyst';
  }

  return 'explainer';
}

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [activeMode, setActiveMode] = useState('formula');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(
    async (userText, fileContent = null) => {
      const content = buildUserContent(userText, fileContent);
      if (!content || isLoading) {
        return;
      }

      const detectedMode = detectMode(userText, fileContent);
      setActiveMode(detectedMode);

      const visibleUserContent = userText.trim() || 'Analyze uploaded file.';
      const nextMessages = [...messages, { role: 'user', content: visibleUserContent }];
      setMessages(nextMessages);
      setIsLoading(true);

      try {
        const llmMessages = [
          { role: 'system', content: SYSTEM_PROMPTS[detectedMode] },
          ...messages,
          { role: 'user', content },
        ];
        const response = await completeChat(llmMessages);
        setMessages((current) => [
          ...current,
          { role: 'assistant', content: response.content, tokens: response.tokens },
        ]);
      } catch (error) {
        setMessages((current) => [
          ...current,
          {
            role: 'assistant',
            content: error.message || 'Something went wrong. Please try again.',
            isError: true,
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages],
  );

  const addErrorMessage = useCallback((content) => {
    setMessages((current) => [...current, { role: 'assistant', content, isError: true }]);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    activeMode,
    setActiveMode,
    clearMessages,
    sendMessage,
    addErrorMessage,
    isLoading,
  };
}
