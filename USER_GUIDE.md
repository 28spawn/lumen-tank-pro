# Lumen Firmware & Lumen Companion — Guia de Instalação e Uso / Installation & Usage Guide

---

# 🇧🇷 Instruções de Instalação e Uso (Português)

## 1. Requisitos
- **Sistema:** Windows x64.
- **Cabo:** Cabo USB de **dados** (cabos apenas de carregamento não funcionam).
- **Drivers:** Drivers USB-MIDI / USB-SCSI do M-VAVE Tank Pro instalados.
- **Outros softwares:** Feche qualquer outro aplicativo que use MIDI (como M-EFCS, DAWs ou outros editores) antes de conectar.
- **Permissões:** Para gravação, leitura de crash log, backup completo de flash (8 MiB) ou restauração via modo **WL83 UBOOT Recovery**, o Windows pode solicitar aprovação de **Administrador**.

---

## 2. Como Abrir o Lumen Companion
1. Extraia a pasta completa do aplicativo (mantenha todos os arquivos juntos na mesma pasta).
2. Execute `Lumen Companion.exe` (localizado em `dist/Lumen Companion/Lumen Companion.exe`).
3. Na tela inicial, clique em **Find my pedal** para conectar ao Tank Pro via USB-MIDI (ou use **Try the offline demo** para explorar a interface sem o pedal conectado).
   - Para escolher as portas MIDI manualmente ou reconectar, clique no indicador de conexão (**Pedal chip**) no canto superior esquerdo e abra **Choose MIDI ports myself** (`Tank Pro` ou `USB-Midi`).
   - Você pode alternar o tema visual pelo botão **Dark mode** na barra superior.

---

## 3. Backup Antes da Instalação (Recomendado)
Antes de instalar a firmware customizada, faça backup dos dados do pedal:
1. Conecte o Tank Pro via USB.
2. Abra a aba **Pedal** → subaba **Backup & archive**.
3. Escolha uma ou ambas as opções:
   - **Back up an original pedal → Start device backup:** Salva os 120 presets, configurações globais, modelos do usuário e a firmware original correspondente (funciona apenas com o pedal rodando a firmware original/stock).
   - **Full flash backup (8 MiB · read-only) → Read full flash:** Faz uma leitura completa da flash de 8 MiB. O Companion reinicia o pedal em modo recovery (pode pedir permissão de Administrador); desligue e ligue o pedal ao finalizar.
- *Nota:* Para fazer backup e restaurar presets da **firmware Lumen**, use o botão **Back up / restore** na aba **Rig**.

---

## 4. Instalação (Flash) da Firmware Customizada Lumen

> [!CAUTION]
> **NÃO formate nem modifique manualmente a partição/unidade WL83** durante o procedimento de gravação (mesmo que o Windows peça para formatar o disco). Formatar ou alterar a partição WL83 manualmente pode **inutilizar (brickar) o dispositivo**. Todas as modificações e gravações devem ser feitas **automaticamente pelo Lumen Companion**.

1. Abra a aba **Pedal** → subaba **Firmware**.
2. Na seção **Install firmware**, siga os 3 passos:
   - **1. Choose the image:** Selecione o arquivo de imagem PRCT pré-compilada (`.bin` ou `.prct`).
   - **2. Check it → Validate image:** O app verifica a integridade do diretório PRCT e dos CRCs antes de gravar qualquer dado.
   - **3. Upload → Upload firmware:** Inicia a gravação.
     - O app seleciona automaticamente **USB MIDI OTA** (quando cabe no limite de 560 KiB) ou **WL83 UBOOT Recovery (USB-SCSI)** (para imagens maiores).
3. **Não desconecte o cabo USB nem feche o aplicativo** durante a transferência (o app bloqueia o fechamento enquanto houver gravação ativa).
4. Ao concluir, clique em **Find my pedal** para reconectar o editor à nova firmware.

---

## 5. Como Restaurar a Firmware Original (Stock v40)
> **Como entrar no Modo de Recuperação (WL83 UBOOT Recovery):** Com o pedal desligado, segure os botões **`HOME` + `SAVE`** ao ligar o Tank Pro (na inicialização) até ele entrar em modo **WL83 UBOOT Recovery**.

1. Feche outros apps MIDI e conecte apenas um Tank Pro em modo **WL83 UBOOT Recovery**.
2. Abra a aba **Pedal** → subaba **Firmware**.
3. Na seção **Go back to original**, clique em **Restore stock v40** (pode exigir permissão de Administrador).
4. O aplicativo verificará a região de boot, comparará os setores graváveis com a imagem stock v40 e gravará/verificará as diferenças.
   - Você também pode baixar uma cópia local do arquivo stock em **Saved firmware images → Save stock v40 file**.

---

## 6. Visão Geral das Abas do Lumen Companion

O aplicativo possui **7 abas principais** (**Rig**, **Shows**, **Tones**, **Drums**, **Controls**, **Output** e **Pedal**), além de controles fixos no cabeçalho (**Tuner**, **Live**, **Undo/Redo**, **BPM/Tap** e **Save**). **Todas as alterações vão para o pedal em tempo real**, mas só ficam gravadas permanentemente após clicar em **Save**.

1. **Rig:** Presets, cenas, roteamento, cadeia de sinal, EQ interativo do preset, blocos e backup/restauração de presets Lumen.
2. **Shows:** Até 8 setlists com até 64 músicas por lista, notas de ensaio (até 120 caracteres), ações de footswitch, exportar/importar JSON e modo palco (**Live view**).
3. **Tones:** Instalar, listar e remover efeitos `.ofx` (até 32 slots, 16 KiB cada), amps **`.nam` A2-Lite nativo** (sem precisar de conversão), **`.am4` / `.am5`** (conversão `.am5` usada para rodar **dual GRU amp**), `namCache` `.bin`, e IRs de gabinete (`.wav` convertidos para 48 kHz, 4096 taps, mono ou estéreo).
4. **Drums:** Bateria eletrônica e metrônomo (6 vozes), grooves de fábrica, slots de usuário salvos no pedal e sequenciador de passos (**Step sequencer**).
5. **Controls:** Visão completa de footswitches (**FS1–FS4**), **MIDI CC** (com Learn) e **Pedal de Expressão**, por preset ou globais.
6. **Output:** Perfis globais de saída (**Studio**, **Headphones**, **FRFR**, **Venue**), EQ de 3 bandas, cortes Low/High Cut, bypass global de gabinete e EQ na gravação USB.
7. **Pedal:** Subabas **Firmware** (instalar Lumen, restaurar stock v40, diagnósticos/crash log, setup RP2040 Transporter e driver **Lumen ASIO**) e **Backup & archive** (backup original, full flash 8 MiB e arquivo local de presets).

---

## 7. Passo a Passo: Como Acessar Recursos, Ativar e Desativar Funções

### Conectar, reconectar ou trocar a porta MIDI
- **Conectar:** Clique em **Find my pedal**.
- **Escolher porta manualmente / Atualizar / Desconectar:** Clique no **Pedal chip** no canto superior esquerdo → **Refresh**, **Disconnect** ou **Choose MIDI ports myself** (**List ports** → selecione Input/Output → **Connect**).
- **Testar sem o pedal:** Clique em **Offline demo / Try the offline demo** (modo simulado; nada é enviado ao pedal).

### Usar o Afinador (Tuner)
- Clique em **Tuner** no cabeçalho superior.
- A janela mostra a nota detectada, o desvio em cents (`−50 ¢` a `+50 ¢`) com ponteiro visual e leituras de cordas soltas.

### Ativar ou desativar um efeito (Bypass)
1. Na aba **Rig**, clique no bloco desejado na cadeia de sinal.
2. Clique no botão **On** no topo do inspetor do bloco (ou pressione **`B`**).
   - Blocos desativados ficam com borda tracejada.

### Adicionar, trocar, mover, copiar ou remover blocos
- **Adicionar:** Use a visualização **Add effects** (ou clique no bloco **`+`**) e escolha o modelo.
- **Ver todos os blocos em ordem:** Clique em **Edit blocks**.
- **Trocar modelo:** Selecione o bloco e use o seletor de modelo no inspetor.
- **Mover posição:** Arraste o bloco na cadeia ou clique no menu **`⋯`** do bloco → **Move left** / **Move right**.
- **Copiar / Colar bloco:** Menu **`⋯`** → **Copy block** (`Ctrl+C`) / **Paste block** (`Ctrl+V`).
- **Presets de bloco (locais no PC):** Menu **`⋯`** → **Block presets** → digite o nome e clique em **Save** (salvo por modelo neste computador).
- **Remover bloco:** Menu **`⋯`** → **Remove block** (ou tecla `Delete`).
- **EQ do preset:** Ao selecionar um bloco de EQ, você pode arrastar os pontos diretamente na curva gráfica (**Preset EQ curve**) ou usar os controles abaixo.

### Alterar o roteamento (Serial / Split A-B / Dual Output)
1. Na aba **Rig**, clique no botão **Routing** acima da cadeia de sinal.
2. Escolha o layout (**Serial**, splits **2-4-2**, **3-4-1**, **1-4-3**, **5-5-2**, ou saídas duplas **6‖6**, **2-5‖5**, **4-4‖4**).
3. Em layouts divididos, ajuste **A/B mix** e **crossover**.

### Controles na Tela da Cadeia de Sinal (No Pedal)
- **Footswitches (FS1–FS4):** Na tela de configuração da cadeia de sinal, os footswitches trocam de **cena**.
- **Toque curto no botão de efeito (não selecionado):** Move o cursor para aquele efeito.
- **Toque curto no botão de efeito (já selecionado):** Alterna (gira) entre as **páginas de menu/parâmetros** do efeito.
- **Pressionar e segurar o botão de efeito:** Abre o **menu de seleção** de modelos daquele efeito.

### Novas funções no pedal

Estes passos são para o próprio pedal. Cada título diz para qual pedal ele vale.

#### Tela de EQ (Tank Pro)
1. Abra **Settings → Output EQ**.
2. Gire PARA para andar pelos pontos: LOW CUT, bandas 1 a 8, HIGH CUT e depois OUTPUT. Ou pressione uma tecla de efeito para ir direto a um ponto: WAH é o corte de graves, as oito teclas seguintes são as bandas, e REV é o corte de agudos.
3. K1 muda o ganho, K2 a frequência e K3 o Q (largura) da banda escolhida. Um corte tem só a frequência.
4. Pressione PARA para ligar ou desligar o EQ.
5. Segure uma tecla de efeito para devolver o ponto ao padrão.
6. Pressione **HOME** para sair.

#### Tela de EQ (Pocket Amp)
1. Abra **Settings → Output EQ**.
2. Pressione PARA para ir ao próximo ponto. Segure PARA para voltar.
3. Pressione a tecla abaixo de um valor para escolhê-lo, depois gire PARA para mudá-lo.
4. Segure a tecla abaixo de um valor para devolvê-lo ao padrão.
5. A quarta tecla liga ou desliga o EQ.
6. Pressione **HOME** para sair.

#### Preset EQ (Tank Pro)
1. Abra a página de EQ. Na tela Play, a tecla EQ abre o Preset EQ quando a cadeia não tem efeito de EQ. Caso contrário, abra **Settings → Output EQ**.
2. Segure PARA para alternar entre o Preset EQ e o Global EQ.
3. Ajuste a curva como na tela de EQ.
4. Salve o preset para manter o Preset EQ com ele.
5. O Preset EQ atua só na guitarra, antes da bateria e do looper.

#### Medidor LUFS (Tank Pro)
1. Abra a página de EQ com **Settings → Output EQ**.
2. Leia o número no topo. É a sonoridade em LUFS do que sai do pedal, sem contar o knob de volume.
3. A leitura fica quando você para de tocar. Ela recomeça com outro preset ou cena.
4. Bateria ou loop que estejam tocando pausam enquanto a página está aberta, e voltam quando você sai.

#### Bloco Graphic EQ (Tank Pro)
1. Em **Slot Edit**, em um slot vazio, pressione **EQ**, gire PARA até **Graphic EQ** e pressione PARA.
2. Cada toque curto em **EQ** no bloco vai para a próxima das suas quatro páginas de knobs.
3. Segure **EQ** no bloco para abrir a página gráfica.
4. Pressione uma tecla de efeito, ou gire PARA, para escolher uma banda. Segure uma tecla de efeito para deixar essa banda plana.
5. K1 ajusta o ganho da banda. K2 ajusta o nível. K3 escolhe 10 bandas, Guitar 6 ou Bass 7.
6. Pressione PARA para ligar ou desligar o bloco.
7. Pressione **HOME** para voltar, e **SAVE** para salvar o preset.

#### Level match (Tank Pro)
1. Abra **Settings → Level match**.
2. Pressione PARA para gravar. Toque os acordes abertos de mi, dó, sol e ré com a força de sempre. A gravação para depois de 5 segundos.
3. Escolha o alvo com K1, ou carregue um preset de que você gosta e escolha **This preset is the target**.
4. Pressione PARA em **Match this preset** ou em **Match all presets**. Segure PARA em qualquer um dos dois para voltar a 0 dB.
5. **Match all presets** mostra a lista das mudanças. PARA salva todas. HOME pergunta se você quer salvar ou descartar.
6. Se você sair com uma mudança não salva, o pedal pergunta **Save the new level?**. PARA salva. HOME não salva.

#### Saved blocks (Tank Pro)
1. Em **Slot Edit**, segure o footswitch A sobre um bloco para salvá-lo, sozinho ou com os blocos seguintes.
2. Dê um nome ao bloco. PARA escolhe a letra, K1 posiciona, SAVE confirma e HOME volta.
3. Para usar um bloco salvo, segure o footswitch A em um slot vazio para ver seus blocos salvos.

#### Saved blocks (Pocket Amp)
1. No editor de efeito, segure **VOL+** em um bloco para abrir **Saved blocks**.
2. **Save from here** guarda esse bloco, ou ele e quantos blocos seguintes você escolher.
3. **Put in** coloca um bloco salvo a partir do slot escolhido. Os blocos de trás andam para a frente.
4. **Delete** apaga um bloco salvo, depois de perguntar mais uma vez.
5. Em um slot vazio, os blocos salvos também aparecem na lista de tipos de efeito.

#### Footswitches por preset (Tank Pro)
1. Abra **CTRL SWITCHES**. Pressione PARA para mudar o modo até aparecer **THIS PRESET**, logo depois de Stomp.
2. Gire PARA para selecionar um switch. Gire K1 para escolher a ação dele.
3. Pressione **SAVE** para devolver esse switch à ação do Stomp. Salve o preset para manter as mudanças.
4. Para um switch momentary, escolha Effect 1 a 4 com K1. Depois segure esse footswitch nesta página para alternar entre Toggle e Momentary.
5. Para expressão virtual, escolha Exp FX 1 a 4 com K1. Segure PARA para abrir a Virtual Expression. Gire PARA para escolher uma opção e K1 para mudá-la. Pressione **HOME** para voltar.

#### Switches MIDI por preset (Tank Pro e Pocket Amp)
1. Abra **Settings → MIDI**.
2. Vá a uma das linhas **Learn**, pressione PARA, mexa o controle no seu dispositivo MIDI e escolha a ação.
3. Vá a um dos quatro primeiros controles aprendidos e segure PARA. Escolha a ação dele para este preset. A linha mostra THIS PRESET.
4. Segure PARA nele de novo para desfazer.
5. Salve o preset.

### Usar, capturar e gerenciar Cenas (Scenes)
1. Na aba **Rig**, clique na cena desejada na barra superior (ou pressione **`Alt+1`–`Alt+8`**).
2. Clique no menu **`⋯`** da cena para:
   - **Capture to scene:** Salva o estado atual na cena.
   - **Rename / Colour:** Altera nome (até 15 caracteres) e cor da cena.
   - **Copy to / Move earlier / Move later / Clear:** Copia, reordena ou limpa a cena.
3. **Importante:** Clique em **Save** (`Ctrl+S`) para gravar o preset e manter as alterações de cena.

### Salvar, renomear, copiar, reverter ou apagar Presets
- **Salvar no slot atual:** Clique em **Save** (`Ctrl+S`).
- **Salvar em outro slot:** Clique na seta **`▾`** ao lado de Save → **Save as…** (`Ctrl+Shift+S`).
- **Descartar alterações:** Seta **`▾`** → **Go back to the saved preset**.
- **Desfazer / Refazer:** Botões **`↶` / `↷`** ou `Ctrl+Z` / `Ctrl+Shift+Z` (limpo ao trocar de preset ou cena).
- **Renomear, Copiar ou Apagar:** No navegador de presets à esquerda (com filtros **All**, **Empty**, **★**, **Recent** e busca), clique no menu **`⋯`** do preset → **Rename…**, **Copy to another place…** ou **Delete from pedal…** (permanente).

### Configurar Footswitches (FS1–FS4), MIDI CC e Pedal de Expressão
- **Pelo bloco (Rig):** Selecione o bloco e clique em **Assign footswitch** para mapear **FS1–FS4** (press, hold ou release).
- **Pelo parâmetro (Rig):** Clique em **Assign** abaixo de qualquer controle para escolher **Footswitch**, **MIDI CC** (com **Learn**) ou **Expression pedal**.
- **Modo Stomp:** No **Live view** (`Ctrl+L`), use **Stomp layout** para atribuir FS1–FS4 a 4 blocos (salve o preset depois).
- **Visão completa e controles globais:** Abra a aba **Controls**, alterne entre **This preset** e **All presets** para editar todas as ações (bypass, parâmetro, cena, preset, tap, looper, bateria, envio MIDI), curva/zona morta de expressão e rótulos dos switches (até 7 caracteres). Salve controles globais com **Save global controls**.

### Usar a Bateria Eletrônica (Drums)
1. Abra a aba **Drums**.
2. Escolha um padrão em **Factory grooves** ou **User slots (saved on pedal)**.
3. Clique em **▶ Preview in browser** (simulação no navegador) ou **▶ Play on pedal** (toca no Tank Pro).
4. Use **Fill-in** (virada de 1 compasso nos passos 13–16 + Crash no tempo 1), ajuste **BPM** (40–240) / **Tap**, **Level** (0–100%) e **Swing** (0–50%).
5. Para editar ritmos próprios: use o **Step sequencer**, clique em **Copy & edit** para copiar um groove para um slot de usuário (ou **Clear slot** para limpar), e clique em **Save** para gravar no pedal. Use **Show on pedal** para abrir a tela da bateria no pedal e **Read from pedal** para sincronizar.

### Instalar e remover Plugins (`.ofx`), Amps e IRs (Tones)
1. Abra a aba **Tones**.
2. Arraste os arquivos ou clique em **Browse** na área **Install to pedal**, confira a prévia e clique em **Install**.
3. **Remover efeitos `.ofx`, amps e IRs:** Na lista de itens instalados no pedal, clique em **Delete** no item desejado (ou **Remove category** para remover todos os `.ofx` de uma categoria). *(Guarde os arquivos originais no computador caso queira reinstalá-los; presets que usam itens removidos terão esses blocos afetados.)*

### Importar NAM, NAN e CABs pelo M-EFCS
Você também pode importar modelos **`.nam`**, **`.nan`** e **CAB IRs** usando o aplicativo **M-EFCS**:
1. Feche o Lumen Companion (para liberar a porta USB-MIDI) e conecte o Tank Pro ao **M-EFCS**.
2. Vá em **Import** e selecione o arquivo desejado (`.nam`, `.nan` ou CAB IR).
3. Salve no **primeiro slot** — a firmware Lumen direciona e grava automaticamente no **próximo slot livre** de amp/NAM ou CAB customizado, sem sobrescrever os slots já ocupados.

### Ativar/desativar Bypass Global de Gabinete, EQ na Gravação USB e Perfis de Saída
1. Abra a aba **Output**.
2. Selecione o perfil ativo: **Studio**, **Headphones**, **FRFR** ou **Venue** (aplicado a todos os presets).
3. Ajuste nível, **Low Cut**, **High Cut** e o **EQ de 3 bandas** (abas **Left / Right** para rigs de saída dupla).
4. Ative ou desative **Bypass cabinets** (desliga simulação de gabinete globalmente) e **EQ in USB recording** (inclui ou remove o EQ global na gravação USB).
5. Clique em **Save** para gravar (ou **Reset** para restaurar os 4 perfis).

### Usar Setlists e Modo Palco (Live View)
1. **Setlists:** Na aba **Shows**, crie/selecione um setlist (`+`), adicione músicas (preset, cena, BPM, notas e ações de footswitch) e clique em **Save setlist to pedal**. Use **Export / Import (JSON)** para backup local.
2. **Live view:** Clique em **Live** no topo (ou pressione **`Ctrl+L`**). Clique nos blocos **FS1–FS4** ou pressione as teclas **`1`–`4`** (`Shift` para segurar/hold).

### Diagnósticos, Driver Lumen ASIO e RP2040 Recovery (Pedal → Firmware)
- **Read diagnostics:** Lê log de boot e contadores de um pedal Lumen em execução.
- **Read crash log:** Para um pedal que não inicia (reinicia em recovery, requer permissão de Administrador; desligue e ligue o pedal depois).
- **Lumen ASIO driver:** Clique em **Install Lumen ASIO** para instalar o driver ASIO no Windows (ou **Remove Lumen ASIO** para remover).
- **RP2040 recovery setup:** Clique em **Flash RP2040 Transporter** para a configuração única de um XIAO RP2040 novo.

### Atalhos de Teclado
- `Ctrl+S` / `Ctrl+Shift+S`: Salvar / Salvar como
- `Ctrl+Z` / `Ctrl+Shift+Z`: Desfazer / Refazer
- `Ctrl+C` / `Ctrl+V`: Copiar / Colar bloco
- `Ctrl+L`: Abrir Live view
- `Ctrl+F`: Buscar
- `B`: Ativar/desativar (Bypass) o bloco selecionado
- `Delete`: Remover bloco selecionado
- `Esc`: Voltar para todos os blocos
- `Alt+1` – `Alt+8`: Trocar de cena

---

# 🇺🇸 Installation & Usage Instructions (English)

## 1. Requirements
- **OS:** Windows x64.
- **Cable:** A **data-capable** USB cable (charge-only cables will not work).
- **Drivers:** M-VAVE Tank Pro USB-MIDI / USB-SCSI drivers installed.
- **Other software:** Close all other MIDI applications (M-EFCS, DAWs, or other editors) before connecting.
- **Permissions:** Flashing via **WL83 UBOOT Recovery**, reading crash logs, full flash backups (8 MiB), or restoring stock v40 may prompt for Windows **Administrator** approval.

---

## 2. Launching Lumen Companion
1. Extract the entire application folder (keep all files together in the same directory).
2. Run `Lumen Companion.exe` (`dist/Lumen Companion/Lumen Companion.exe`).
3. On the start screen, click **Find my pedal** to connect via USB-MIDI (or choose **Try the offline demo** to explore the UI without a pedal).
   - To pick MIDI ports manually or reconnect, click the **Pedal chip** in the top-left corner and expand **Choose MIDI ports myself** (`Tank Pro` or `USB-Midi`).
   - Toggle the visual theme using **Dark mode** in the top bar.

---

## 3. Backup Before Installing (Recommended)
Before flashing custom firmware, back up your pedal:
1. Connect your Tank Pro via USB.
2. Open the **Pedal** tab → **Backup & archive** sub-tab.
3. Choose one or both options:
   - **Back up an original pedal → Start device backup:** Saves the 120 presets, global settings, user models, and matching factory firmware (works only when the pedal is running stock firmware).
   - **Full flash backup (8 MiB · read-only) → Read full flash:** Reads the full 8 MiB flash. Companion restarts the pedal into recovery mode (may ask for Administrator approval); power cycle the pedal after the read finishes.
- *Note:* For **Lumen firmware** presets, use **Back up / restore** on the **Rig** screen.

---

## 4. Installing (Flashing) Custom Lumen Firmware

> [!CAUTION]
> **Do NOT format or manually modify the WL83 partition/drive** during the flash procedure (even if Windows prompts you to format the disk). Formatting or modifying the WL83 partition manually can **brick the device**. All modifications and flashing must be performed **automatically by the Lumen Companion**.

1. Open the **Pedal** tab → **Firmware** sub-tab.
2. Under **Install firmware**, follow the 3 steps:
   - **1. Choose the image:** Select the prebuilt PRCT firmware image (`.bin` or `.prct`).
   - **2. Check it → Validate image:** Verifies the PRCT directory and CRCs before writing anything.
   - **3. Upload → Upload firmware:** Starts flashing.
     - Automatically selects **USB MIDI OTA** (when the payload fits within 560 KiB) or **WL83 UBOOT Recovery (USB-SCSI)** (for larger builds).
3. **Do not unplug the USB cable or close the app** during flashing (the app prevents closing while a transfer is active).
4. Once finished, click **Find my pedal** to reconnect to the new firmware.

---

## 5. Restoring Stock Firmware (v40)
> **How to enter Recovery Mode (WL83 UBOOT Recovery):** With the pedal powered off, hold **`HOME` + `SAVE`** while powering on the Tank Pro (at startup) until it enters **WL83 UBOOT Recovery** mode.

1. Close other MIDI apps and connect a single Tank Pro in **WL83 UBOOT Recovery** mode.
2. Open the **Pedal** tab → **Firmware** sub-tab.
3. Under **Go back to original**, click **Restore stock v40** (may require Administrator rights).
4. The app verifies the boot region, compares writable sectors against stock v40, and writes/verifies the differences.
   - You can also save a local copy of the stock image via **Saved firmware images → Save stock v40 file**.

---

## 6. Lumen Companion Screen Overview

The app has **7 main tabs** (**Rig**, **Shows**, **Tones**, **Drums**, **Controls**, **Output**, and **Pedal**), plus persistent header controls (**Tuner**, **Live**, **Undo/Redo**, **BPM/Tap**, and **Save**). **Edits are sent to the pedal live**, but you must click **Save** to store them permanently.

1. **Rig:** Presets, scenes, routing, signal chain, interactive preset EQ curve, block inspector, and Lumen preset backup/restore.
2. **Shows:** Up to 8 setlists with up to 64 songs each, rehearsal notes (up to 120 chars), footswitch actions, JSON export/import, and **Live view**.
3. **Tones:** Install, list, and delete `.ofx` effects (up to 32 slots, 16 KiB each), **native `.nam` A2-Lite** amps (no conversion needed), **`.am4` / `.am5`** amps (`.am5` conversion is used to run **dual GRU amps**), `namCache` `.bin`, and cabinet IRs (`.wav` converted to 48 kHz, 4096 taps, mono or stereo).
4. **Drums:** 6-voice drum machine and metronome, factory grooves, user slots saved on the pedal, and a **Step sequencer**.
5. **Controls:** Full overview of **FS1–FS4**, **MIDI CC** (with Learn), and **Expression pedal** mappings (per-preset or global).
6. **Output:** Global output profiles (**Studio**, **Headphones**, **FRFR**, **Venue**), 3-band EQ, Low/High Cut, global cabinet bypass, and USB recording EQ routing.
7. **Pedal:** **Firmware** sub-tab (install Lumen, restore stock v40, diagnostics/crash log, RP2040 Transporter setup, **Lumen ASIO** driver) and **Backup & archive** sub-tab (stock backup, 8 MiB full flash backup, local preset archive).

---

## 7. Step-by-Step: How to Access Features, Enable & Disable Options

### Connect, reconnect, or change MIDI ports
- **Connect:** Click **Find my pedal**.
- **Manual port selection / Refresh / Disconnect:** Click the **Pedal chip** in the top-left corner → **Refresh**, **Disconnect**, or **Choose MIDI ports myself** (**List ports** → select Input/Output → **Connect**).
- **Explore without a pedal:** Click **Offline demo / Try the offline demo** (simulated mode; nothing reaches a pedal).

### Use the Tuner
- Click **Tuner** in the top header.
- Displays the detected note, cents offset (`−50 ¢` to `+50 ¢`) with a visual needle, and open-string readings.

### Enable or disable an effect block (Bypass)
1. On the **Rig** screen, click the block in the signal chain.
2. Click **On** in the block inspector header (or press **`B`**).
   - Bypassed blocks appear with a dashed border.

### Add, change, move, copy, or remove blocks
- **Add:** Use the **Add effects** view (or click the **`+`** block) and pick a model.
- **View all blocks in signal order:** Click **Edit blocks**.
- **Swap model:** Select the block and use the model picker in the inspector.
- **Reorder:** Drag the block in the chain or open the block's **`⋯`** menu → **Move left** / **Move right**.
- **Copy / Paste block:** **`⋯`** menu → **Copy block** (`Ctrl+C`) / **Paste block** (`Ctrl+V`).
- **Block presets (saved locally on PC):** **`⋯`** menu → **Block presets** → enter a name and click **Save** (stored per model on this computer).
- **Remove block:** **`⋯`** menu → **Remove block** (or press `Delete`).
- **Preset EQ curve:** When an EQ block is selected, drag points directly on the frequency response curve or use the knobs below.

### Change Routing (Serial / A-B Split / Dual Output)
1. On the **Rig** screen, click **Routing** above the signal chain.
2. Choose a layout (**Serial**, splits **2-4-2**, **3-4-1**, **1-4-3**, **5-5-2**, or dual outputs **6‖6**, **2-5‖5**, **4-4‖4**).
3. For split layouts, adjust **A/B mix** and **crossover**.

### Signal Chain Screen Controls (On the Pedal)
- **Footswitches (FS1–FS4):** While on the signal chain configuration screen, the footswitches switch **scenes**.
- **Single press on an effect button (not selected):** Moves the cursor to that effect.
- **Single press on an effect button (already selected):** Rotates through that effect's **menu/parameter pages**.
- **Press and hold an effect button:** Opens the **model selection menu** for that effect.

### New functions on the pedal

These steps are for the pedal itself. Each heading says which pedal it is for.

#### EQ screen (Tank Pro)
1. Open **Settings → Output EQ**.
2. Turn PARA to move along the points: LOW CUT, bands 1 to 8, HIGH CUT, then OUTPUT. Or press an effect key to jump to a point: WAH is the low cut, the next eight keys are the bands, and REV is the high cut.
3. K1 changes the gain, K2 the frequency and K3 the Q (width) of the chosen band. A cut has only a frequency.
4. Press PARA to turn the EQ on or off.
5. Hold an effect key to set its point back.
6. Press **HOME** to leave.

#### EQ screen (Pocket Amp)
1. Open **Settings → Output EQ**.
2. Press PARA to go to the next point. Hold PARA to go back.
3. Press the key below a value to pick it, then turn PARA to change it.
4. Hold the key below a value to set it back.
5. The fourth key turns the EQ on or off.
6. Press **HOME** to leave.

#### Preset EQ (Tank Pro)
1. Open the EQ page. From Play, the EQ key opens the Preset EQ when the chain has no EQ effect. Otherwise open **Settings → Output EQ**.
2. Hold PARA to switch between the Preset EQ and the Global EQ.
3. Shape the curve as on the EQ screen.
4. Save the preset to keep the Preset EQ with it.
5. The Preset EQ works on the guitar only, before the drums and the looper.

#### LUFS meter (Tank Pro)
1. Open the EQ page with **Settings → Output EQ**.
2. Read the number at the top. It is the loudness in LUFS of what leaves the pedal, with the volume knob left out.
3. The reading stays when you stop playing. It starts again with another preset or scene.
4. Drums or a loop that are playing pause while the page is open, and go on when you leave.

#### Graphic EQ block (Tank Pro)
1. In **Slot Edit**, on an empty slot, press **EQ**, turn PARA to **Graphic EQ**, and press PARA.
2. Each short press of **EQ** on the block goes to the next of its four knob pages.
3. Hold **EQ** on the block to open the graphic page.
4. Press an effect key, or turn PARA, to pick a band. Hold an effect key to set that band flat.
5. K1 sets the band's gain. K2 sets the level. K3 chooses 10 bands, Guitar 6 or Bass 7.
6. Press PARA to turn the block on or off.
7. Press **HOME** to go back, and **SAVE** to save the preset.

#### Level match (Tank Pro)
1. Open **Settings → Level match**.
2. Press PARA to record. Strum open E, C, G and D chords as hard as you play. It stops after 5 seconds.
3. Set the target with K1, or load a preset you like and choose **This preset is the target**.
4. Press PARA on **Match this preset** or **Match all presets**. Hold PARA on either one to go back to 0 dB.
5. **Match all presets** shows a list of the changes. PARA saves them all. HOME asks whether to save or discard them.
6. If you leave with a change you have not saved, the pedal asks **Save the new level?** PARA saves it. HOME does not save it.

#### Saved blocks (Tank Pro)
1. In **Slot Edit**, hold footswitch A on a block to save it, alone or with the blocks after it.
2. Name the block. PARA picks a letter, K1 places it, SAVE confirms, and HOME goes back.
3. To use a saved block, hold footswitch A on an empty slot to see your saved blocks.

#### Saved blocks (Pocket Amp)
1. In the effect editor, hold **VOL+** on a block to open **Saved blocks**.
2. **Save from here** keeps that block, or that block and as many after it as you pick.
3. **Put in** places a saved block from the chosen slot on. The blocks behind it move up.
4. **Delete** removes a saved block, after asking once more.
5. In an empty slot, saved blocks are also in the list of effect types.

#### Footswitches per preset (Tank Pro)
1. Open **CTRL SWITCHES**. Press PARA to change the mode until **THIS PRESET** appears, right after Stomp.
2. Turn PARA to select a switch. Turn K1 to choose its action.
3. Press **SAVE** to return that switch to its Stomp action. Save the preset to keep your changes.
4. For a momentary switch, choose Effect 1 to 4 with K1. Then hold that footswitch on this page to switch between Toggle and Momentary.
5. For virtual expression, choose Exp FX 1 to 4 with K1. Hold PARA to open Virtual Expression. Turn PARA to pick a setting and K1 to change it. Press **HOME** to go back.

#### MIDI switches per preset (Tank Pro and Pocket Amp)
1. Open **Settings → MIDI**.
2. Go to one of the **Learn** rows, press PARA, move the control on your MIDI device, then choose its action.
3. Go to one of the first four learned controls and hold PARA. Choose its action for this preset. The row shows THIS PRESET.
4. Hold PARA on it again to undo.
5. Save the preset.

### Use, capture, and manage Scenes
1. On the **Rig** screen, click a scene in the top strip (or press **`Alt+1`–`Alt+8`**).
2. Click the scene **`⋯`** menu to:
   - **Capture to scene:** Snapshot the current sound into the scene.
   - **Rename / Colour:** Set name (up to 15 characters) and colour.
   - **Copy to / Move earlier / Move later / Clear:** Copy, reorder, or clear the scene.
3. **Important:** Click **Save** (`Ctrl+S`) to save the preset and persist scene changes.

### Save, rename, copy, revert, or delete Presets
- **Save to current slot:** Click **Save** (`Ctrl+S`).
- **Save to another slot:** Click the **`▾`** arrow next to Save → **Save as…** (`Ctrl+Shift+S`).
- **Discard edits:** **`▾`** arrow → **Go back to the saved preset**.
- **Undo / Redo:** **`↶` / `↷`** buttons or `Ctrl+Z` / `Ctrl+Shift+Z` (cleared on preset or scene change).
- **Rename, Copy, or Delete:** In the preset browser on the left (with **All**, **Empty**, **★**, **Recent** filters and search), click the preset's **`⋯`** menu → **Rename…**, **Copy to another place…**, or **Delete from pedal…** (permanent).

### Configure Footswitches (FS1–FS4), MIDI CC & Expression Pedal
- **From a block (Rig):** Select the block and click **Assign footswitch** to map **FS1–FS4** (press, hold, or release).
- **From a parameter (Rig):** Click **Assign** below any knob to map a **Footswitch**, **MIDI CC** (with **Learn**), or **Expression pedal**.
- **Stomp layout:** In **Live view** (`Ctrl+L`), use **Stomp layout** to map FS1–FS4 to four chosen blocks (save the preset to keep it).
- **Full overview & global controls:** Open the **Controls** tab, switch between **This preset** and **All presets** to manage all actions (bypass, parameter, scene, preset, tap, looper, drums, outgoing MIDI), expression curves/dead zones, and switch labels (up to 7 characters). Save global mappings with **Save global controls**.

### Use the Drum Machine (Drums)
1. Open the **Drums** tab.
2. Pick a groove from **Factory grooves** or **User slots (saved on pedal)**.
3. Click **▶ Preview in browser** (local browser preview) or **▶ Play on pedal** (plays on the Tank Pro).
4. Use **Fill-in** (1-bar fill on steps 13–16 + Crash on Beat 1), adjust **BPM** (40–240) / **Tap**, **Level** (0–100%), and **Swing** (0–50%).
5. To create custom beats: use the **Step sequencer**, click **Copy & edit** to copy a groove into a user slot (or **Clear slot**), and click **Save** to store it on the pedal. Use **Show on pedal** to open the drum screen on the pedal and **Read from pedal** to sync.

### Install and remove `.ofx` Plugins, Amps & IRs (Tones)
1. Open the **Tones** tab.
2. Drag and drop files or click **Browse** under **Install to pedal**, review the preview, and click **Install**.
3. **Remove `.ofx` effects, amps, and IRs:** In the installed items list, click **Delete** on the item you want to remove (or **Remove category** to remove all `.ofx` effects in a category). *(Keep the original files on your computer if you may want to reinstall them; presets referencing deleted items will be affected.)*

### Import NAM, NAN & CABs via M-EFCS
You can also import **`.nam`**, **`.nan`**, and **CAB IR** files directly through **M-EFCS**:
1. Close Lumen Companion (so the USB-MIDI port is free) and connect your Tank Pro to **M-EFCS**.
2. Go to **Import** and select your `.nam`, `.nan`, or CAB IR file.
3. Save to the **first slot** — Lumen OS automatically routes and stores it into the **next free custom amp/NAM or CAB slot** without overwriting your existing custom slots.

### Enable/disable Global Cabinet Bypass, USB Recording EQ & Output Profiles
1. Open the **Output** tab.
2. Select the active profile: **Studio**, **Headphones**, **FRFR**, or **Venue** (applies globally to all presets).
3. Adjust level, **Low Cut**, **High Cut**, and the **3-band EQ** (**Left / Right** tabs for dual-output rigs).
4. Toggle **Bypass cabinets** (globally disables cab simulation) and **EQ in USB recording** (includes or excludes global EQ in USB recording).
5. Click **Save** to store changes (or **Reset** to restore all four profiles).

### Access Setlists & Live View
1. **Setlists:** In the **Shows** tab, select or create a setlist (`+`), add songs (preset, scene, BPM, notes, footswitch actions), and click **Save setlist to pedal**. Use **Export / Import (JSON)** for local backups.
2. **Live view:** Click **Live** in the header (or press **`Ctrl+L`**). Click **FS1–FS4** tiles or press keys **`1`–`4`** (`Shift` for hold).

### Diagnostics, Lumen ASIO Driver & RP2040 Recovery (Pedal → Firmware)
- **Read diagnostics:** Reads boot log and counters from a running Lumen pedal.
- **Read crash log:** For a pedal that will not run (restarts into recovery, requires Administrator rights; power cycle afterwards).
- **Lumen ASIO driver:** Click **Install Lumen ASIO** to install the Windows ASIO driver (or **Remove Lumen ASIO** to uninstall).
- **RP2040 recovery setup:** Click **Flash RP2040 Transporter** for one-time setup of a fresh XIAO RP2040.

### Keyboard Shortcuts
- `Ctrl+S` / `Ctrl+Shift+S`: Save / Save as
- `Ctrl+Z` / `Ctrl+Shift+Z`: Undo / Redo
- `Ctrl+C` / `Ctrl+V`: Copy / Paste block
- `Ctrl+L`: Open Live view
- `Ctrl+F`: Search
- `B`: Bypass selected block
- `Delete`: Remove selected block
- `Esc`: Back to all blocks
- `Alt+1` – `Alt+8`: Switch scenes
