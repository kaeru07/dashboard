import { XPost } from '@/lib/types/xpost';

export const mockXPosts: XPost[] = [
  {
    id: 'mock-1',
    account: '@AnthropicAI',
    displayName: 'AnthropicAI',
    content:
      'Claude is now available in more regions. We\'re committed to making AI accessible globally while maintaining our focus on safety and reliability.',
    url: 'https://x.com/AnthropicAI',
    publishedAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
  },
  {
    id: 'mock-2',
    account: '@claudeai',
    displayName: 'claudeai',
    content:
      'New feature: Claude can now work with longer documents and maintain context across extended conversations. Try it out and let us know what you think!',
    url: 'https://x.com/claudeai',
    publishedAt: new Date(Date.now() - 1000 * 60 * 80).toISOString(),
  },
  {
    id: 'mock-3',
    account: '@claude_code',
    displayName: 'claude_code',
    content:
      'Claude Code now supports more IDEs and editors. Whether you\'re on VS Code, JetBrains, or the terminal, we\'ve got you covered.',
    url: 'https://x.com/claude_code',
    publishedAt: new Date(Date.now() - 1000 * 60 * 140).toISOString(),
  },
  {
    id: 'mock-4',
    account: '@AnthropicAI',
    displayName: 'AnthropicAI',
    content:
      'Our research on Constitutional AI continues to evolve. We believe building AI that is safe, beneficial, and honest is one of the most important challenges of our time.',
    url: 'https://x.com/AnthropicAI',
    publishedAt: new Date(Date.now() - 1000 * 60 * 200).toISOString(),
  },
  {
    id: 'mock-5',
    account: '@bcherny',
    displayName: 'bcherny',
    content:
      'Thinking about the tradeoffs between different approaches to type inference in large codebases. Thread below...',
    url: 'https://x.com/bcherny',
    publishedAt: new Date(Date.now() - 1000 * 60 * 270).toISOString(),
  },
];
