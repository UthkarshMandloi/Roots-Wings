export type MentorMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export async function askMentor(messages: MentorMessage[]) {
  const lastMessage = messages[messages.length - 1]?.content ?? "";

  return {
    content:
      lastMessage.length > 0
        ? `I notice a curiosity signal around "${lastMessage.slice(0, 56)}". Try one tiny experiment, then reflect on whether it gave you energy, focus, or confidence.`
        : "Tell me what you enjoyed recently and I will suggest a world to explore.",
    provider: process.env.OPENAI_API_KEY ? "openai-ready" : "mock"
  };
}
