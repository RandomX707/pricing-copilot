const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const NVIDIA_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';

const PROVIDERS = {
  groq: {
    name: 'Groq',
    endpoint: GROQ_URL,
    model: 'llama-3.1-8b-instant',
    apiKey: import.meta.env.VITE_GROQ_API_KEY,
  },
  nvidia: {
    name: 'NVIDIA NIM',
    endpoint: NVIDIA_URL,
    model: 'meta/llama-3.1-8b-instruct',
    apiKey: import.meta.env.VITE_NVIDIA_API_KEY,
  },
};

function isRetryable(error) {
  return error?.isNetworkError || error?.status === 429 || error?.status >= 500;
}

async function callProvider(provider, messages) {
  if (!provider.apiKey) {
    const error = new Error('Missing API key');
    error.status = 401;
    throw error;
  }

  let response;
  try {
    response = await fetch(provider.endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${provider.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: provider.model,
        messages,
        temperature: 0.2,
      }),
    });
  } catch (cause) {
    const error = new Error('Network error');
    error.isNetworkError = true;
    error.cause = cause;
    throw error;
  }

  if (!response.ok) {
    const error = new Error(`Provider request failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content?.trim();
  const tokens = Number.isFinite(data?.usage?.total_tokens) ? data.usage.total_tokens : null;

  if (!content) {
    const error = new Error('Provider returned an empty response');
    error.status = 502;
    throw error;
  }

  console.log(`${provider.name} handled this PricingCopilot call`);
  return { content, tokens };
}

export async function completeChat(messages) {
  if (!PROVIDERS.groq.apiKey) {
    throw new Error('API key not configured. Add VITE_GROQ_API_KEY to your .env file.');
  }

  try {
    return await callProvider(PROVIDERS.groq, messages);
  } catch (groqError) {
    if (!isRetryable(groqError)) {
      throw groqError;
    }

    try {
      return await callProvider(PROVIDERS.nvidia, messages);
    } catch {
      throw new Error('Both Groq and NVIDIA APIs are unavailable. Please try again later.');
    }
  }
}
