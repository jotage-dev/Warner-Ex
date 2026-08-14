Após realizar as instruções, foi encontrado alguns erros, o primeiro erro era o seguinte, 
que nao foi possivel localizar algumas pendencias da blibioteca eslint, para sanar este erro, foi instalado uma versao mais recente
atraves do comando </code>npm i @eslint/js</code>, após a instalação rodamos o comande de configuração do ESlint
npm init @eslint/config@latest, para criar o arquivo o .eslintrc.json, apos isso os modulos pendentes foram gerados, e o comando npm run lint, foi executado com sucesso

Dentro do arquivo controle_academico.js, foi encontrado o erro de sintaxe e logica, como a formatação correta do calcula, para gerar a logica para calcular a media,
e com este erro o teste estava nao estava passando, e apos corrigir o que era nota1 + nota2 + nota3 / 3; para (nota1 + nota2 + nota3) / 3;
o teste foi executado com sucesso.
