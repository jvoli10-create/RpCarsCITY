# Arrancada 3D — app Android (Capacitor)

Este pacote é um ACRÉSCIMO: extraia na MESMA pasta do jogo v46 (onde está Arrancada_3D.html).
Nenhum arquivo do jogo é alterado; o app usa uma cópia (pasta `www/`) com 2 ajustes:
three.js local (funciona sem internet) e botão ATUALIZAR escondido (no app, atualiza-se instalando um APK novo).

O app: ícone próprio, abre direto sem navegador, tela cheia imersiva, paisagem fixa, tela sempre ligada,
mesmos carros/gráficos/controles touch. Salvamentos ficam no próprio app.

## Caminho A — sem instalar nada (recomendado): GitHub Actions
1. Crie um repositório PRIVADO em github.com e envie TODA esta pasta (jogo + este acréscimo; o arquivo mais pesado tem 27 MB, o limite é 100 MB).
   Dica: use "Add file → Upload files" arrastando as pastas, ou git.
2. Aba **Actions → "Gerar APK (teste)" → Run workflow** (leva ~10 min).
3. Ao terminar, baixe **Arrancada3D-APK** (zip com `app-debug.apk`).
4. No celular: abra o APK, permita "instalar apps desconhecidos" e instale.

## Caminho B — no seu PC (Node 20 + Android Studio/JDK 17 + Android SDK)
```
npm install
npm run android:add
npm run android:apk
```
APK em `android/app/build/outputs/apk/debug/app-debug.apk`.
Para abrir no Android Studio: `npx cap open android`.

## Importante
- É um APK de TESTE (assinado com chave debug). Para Play Store seria preciso chave própria (fica para depois).
- iPhone: o iOS exige Mac + Xcode + conta Apple para instalar app nativo; não incluído. No iPhone use Safari → Adicionar à Tela de Início.
- Primeira abertura: o jogo carrega ~157 MB de modelos 3D; em celular fraco pode levar alguns segundos.
