const { aprovarAluno, calcularMediaFinal } = require('../src/controle_academico');

describe('Módulo de Controle Acadêmico - Testes Unitários', () => {
  
  test('Deve retornar "Aprovado" para média 8 e frequência 80', () => {
    //Implementar a asserção aqui
    const resultado = aprovarAluno(8, 80);
    expect(resultado).toBe('Aprovado');
  });

  test('Deve retornar "Exame" para média 6 e frequência 80', () => {
    const resultado = aprovarAluno(6, 80);
    expect(resultado).toBe('Exame');
  });

  test('Deve retornar "Reprovado" para média 4 e frequência 70', () => {
    const resultado = aprovarAluno(4, 70);
    expect(resultado).toBe('Reprovado');
  }); 
  test('Deve calcular a média corretamente para as notas 6, 7 e 8', () => {
    const media = calcularMediaFinal(6, 7, 8);
    // Qual deveria ser o resultado esperado?
    expect(media).toBe(7); 
  });

});