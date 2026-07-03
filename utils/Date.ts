export const pegarData = () => {
  const data = new Date();
  const mes = data.getMonth() + 1; // +1 porque Janeiro é 0
  const dia = data.getDate();      // Pega o dia do mês (1-31)

  return { mes, dia };
};
