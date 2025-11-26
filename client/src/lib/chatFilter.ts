const badWords = [
  'badword1', 'badword2', 'offensive', 'inappropriate',
  'hate', 'discriminate', 'abuse'
];

const replacements: Record<string, string> = {
  'badword1': '****',
  'badword2': '****',
  'offensive': '*****',
  'inappropriate': '*****',
};

export function filterChatMessage(message: string): string {
  let filtered = message;
  
  for (const word of badWords) {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    filtered = filtered.replace(regex, replacements[word] || '****');
  }

  // Limit message length
  if (filtered.length > 500) {
    filtered = filtered.substring(0, 497) + '...';
  }

  // Remove excessive caps lock
  const upperCount = (filtered.match(/[A-Z]/g) || []).length;
  if (upperCount > filtered.length * 0.7) {
    filtered = filtered.toLowerCase();
  }

  return filtered.trim();
}

export function isValidChatMessage(message: string): boolean {
  if (!message || message.trim().length === 0) return false;
  if (message.length > 500) return false;
  return true;
}
