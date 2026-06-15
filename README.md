# Acerte o Número - App Mobile P3 FATEC Itaquera Prof Jonatas 

Projeto desenvolvido como parte da avaliação da disciplina de Mobile (P3), focado em componentização, gerenciamento de estados e estilização customizada.
Funcionalidades (Regras de Negócio)

  Geração Aleatória: O aplicativo sorteia um número de 0 a 9 a cada nova partida.

  Sistema de Vidas: O jogador possui estritamente 3 tentativas para acertar.

  Feedback Dinâmico: Mensagens em tempo real informam quantas tentativas restam ou se o palpite foi inválido.

  Fim de Jogo: Em caso de derrota (0 tentativas), o número secreto é revelado obrigatoriamente.

  Restart Rápido: Botão dedicado para reiniciar a partida e os estados sem precisar fechar o aplicativo.

# Tecnologias Utilizadas

  React Native: Framework principal para construção da interface.

  Expo: Ferramenta para facilitar o build, testes e execução em múltiplas plataformas.

  JavaScript: Linguagem base da lógica do jogo.

  React Hooks: Utilização intensiva de useState para gerenciar a memória do jogo (tentativas, número sorteado, status da partida).

# Arquitetura do Projeto

O código foi estruturado seguindo boas práticas de componentização, separando a lógica de telas dos elementos visuais reutilizáveis:
```
/p3
├── App.js                 # Ponto de entrada do aplicativo
├── /screens
│   └── GameScreen.js      # Tela principal agrupando a lógica e o layout do jogo
└── /components
    ├── CustomInput.js     # Componente de campo de texto com estilo próprio
    └── CustomButton.js    # Componente de botão nativo customizado
```
# Como Executar o Projeto

O aplicativo é 100% compatível tanto com navegadores web quanto com dispositivos móveis através do Expo Go.
Pré-requisitos

Certifique-se de ter o Node.js (versão 20 LTS ou superior) instalado na sua máquina.
Passo a passo
  Clonando o projeto: `git clone https://github.com/DynamicBR/P3-Mobile-ReactNative.git p3`
  
  Entre na pasta `p3` e instale as dependências: `npm install`

  Abra o terminal na pasta `p3` do projeto e execute: `npx expo start`

   Escolha como deseja rodar:

   Para Web: Pressione a tecla `w` no terminal para abrir o app no seu navegador padrão.

   Para Mobile (Expo Go): Baixe o aplicativo "Expo Go" na Play Store (Android) ou App Store (iOS). Abra o app no celular e escaneie o QR Code que apareceu no seu terminal. Certifique-se de que o celular e o computador estejam na mesma rede Wi-Fi.

Desenvolvido para a avaliação P3 Programação para Dispositivos Móveis.
