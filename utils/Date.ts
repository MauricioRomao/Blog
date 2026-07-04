export const pegarData = () => {
  const data = new Date();
  const mes = data.getMonth() + 1;
  const dia = data.getDate();      

  return { mes, dia };
};
