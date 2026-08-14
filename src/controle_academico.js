// ATENÇÃO: Este código possui falhas intencionais de lógica e formatação!

function aprovarAluno(media, frequencia) {
  var status = "";
  if (media >= 7 && frequencia >= 75) {
    status = "Aprovado";
  } else if (media >= 5 && frequencia >= 75) {
    status = "Exame";
  } else {
    status = "Reprovado";
  }
  return status;
}

function calcularMediaFinal(nota1, nota2, nota3) {
  var mediaFinal = (nota1 + nota2 + nota3) / 3;
  return mediaFinal;
}

module.exports = { aprovarAluno, calcularMediaFinal };
