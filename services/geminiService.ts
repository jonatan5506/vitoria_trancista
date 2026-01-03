export const generateRetentionMessage = async (clientName: string, lastSession: string | undefined) => {
  // Mock response to avoid API key requirement
  return `Olá ${clientName}, como estão suas tranças? A Rainha aqui está com saudades! Notei que já faz um tempinho que não renovamos seu visual no Studio Trigueira Braids. Que tal agendarmos um horário? 👑✨`;
};

export const generateConfirmationMessage = async (clientName: string, date: string, time: string, meetLink: string) => {
  // Mock response to avoid API key requirement
  return `Olá ${clientName}, seu momento de rainha está confirmado! Vitória Trigueira te espera no Studio Trigueira Braids dia ${date} às ${time}. 👑✨`;
};
