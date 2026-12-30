import {toolText} from '../public/js/tools-text.js';
export const QUICK_STEPS = {
  memory: [
    ['按「開始遊戲」記住牌面，再一次翻兩張找出配對。','設定可更換照片與難度；想和朋友一起玩時，選「雙人 PK」。'],
    ['Start the game, memorize the cards, then turn over two at a time to find pairs.','Use settings for your own photos and difficulty. Choose two-player PK to play with a friend.'],
    ['ゲームを開始して絵を覚え、2枚ずつめくって同じ絵を探します。','設定で写真や難易度を変更できます。友達と遊ぶ時は2人対戦を選びます。'],
    ['게임을 시작해 카드를 기억하고 두 장씩 뒤집어 짝을 찾으세요.','설정에서 사진과 난이도를 바꾸세요. 친구와 하려면 2인 대결을 선택하세요.']
  ],
  "picker": [
    [
      "貼上每行一人的名單，設定這輪要抽幾人。",
      "按「開始抽籤」。抽完可再抽、復原上一輪或複製得主。"
    ],
    [
      "Paste one name per line and set how many winners to draw.",
      "Select Start draw. Then draw again, undo the last round or copy the winners."
    ],
    [
      "名前を1行に1人ずつ入力し、当選人数を決めます。",
      "抽選を開始します。続けて抽選、前の回の取り消し、当選者のコピーができます。"
    ],
    [
      "이름을 한 줄에 한 명씩 넣고 당첨 인원을 정하세요.",
      "추첨을 시작하세요. 다음 회차 추첨, 이전 회차 취소, 당첨자 복사가 가능해요."
    ]
  ],
  "groups": [
    [
      "貼上名單，選擇組數或每組人數上限，再開始分組。",
      "點結果中的名字可移動或交換隊員；需要計分時可帶入計分板。"
    ],
    [
      "Paste names, choose the number of teams or a maximum team size, then make teams.",
      "Select a name in the results to move or swap players. Send teams to the scoreboard when needed."
    ],
    [
      "名簿を入力し、組数または1組の最大人数を選んで分けます。",
      "結果の名前から移動・交換できます。必要ならスコアボードに引き継げます。"
    ],
    [
      "명단을 넣고 팀 수 또는 팀당 최대 인원을 정한 다음 팀을 나누세요.",
      "결과에서 이름을 눌러 이동·교환하세요. 필요하면 점수판으로 팀을 보낼 수 있어요."
    ]
  ],
  "scoreboard": [
    [
      "直接按隊伍的 ＋／− 記分，點比分可輸入正確分數。",
      "展開隊伍設定可換名字、顏色與加減分幅度；投影時再開全螢幕。"
    ],
    [
      "Use + / − to score, or select a score to enter the correct value.",
      "Open team settings to change names, colors and scoring increments. Use fullscreen when presenting."
    ],
    [
      "各チームの＋／−で記録し、得点を押すと数値を直接修正できます。",
      "チーム設定で名前・色・加点幅を変更できます。投影時は全画面にします。"
    ],
    [
      "팀의 ＋／−로 점수를 기록하고 점수를 누르면 직접 수정할 수 있어요.",
      "팀 설정에서 이름·색상·점수 단위를 바꾸세요. 발표할 때 전체 화면을 사용하세요."
    ]
  ],
  "timer": [
    [
      "選分鐘數或自訂倒數，再按開始。",
      "多階段活動可展開時間安排；計時中可暫停、加減時間或換階段。"
    ],
    [
      "Choose a preset or a custom countdown, then start.",
      "For a schedule, open the time settings. While timing, pause, adjust time or move to the next stage."
    ],
    [
      "分数を選ぶかカウントダウン時間を指定し、開始します。",
      "複数段階は時間設定で追加します。計測中は一時停止・時間調整・段階変更ができます。"
    ],
    [
      "기본 시간이나 직접 설정한 시간을 선택하고 시작하세요.",
      "여러 단계는 시간 설정에서 추가하세요. 진행 중 일시 정지·시간 조정·단계 이동이 가능해요."
    ]
  ],
  "bingo": [
    [
      "輸入項目、設定格數與卡片數，套用後產生卡片。",
      "隨機或手動叫號，查看連線；要發給參加者時可列印卡片。"
    ],
    [
      "Enter items, choose the grid and card count, then apply to generate cards.",
      "Call items at random or manually and check completed lines. Print cards for participants if needed."
    ],
    [
      "項目・マス数・カード枚数を設定して適用します。",
      "ランダムまたは手動で呼び出し、完成した列を確認します。参加者用に印刷もできます。"
    ],
    [
      "항목·격자·카드 수를 설정하고 적용해 카드를 만드세요.",
      "무작위 또는 수동으로 항목을 부르고 완성된 줄을 확인하세요. 참가자용 카드도 인쇄할 수 있어요."
    ]
  ],
  "tournament": [
    [
      "輸入隊伍，選淘汰賽或單循環賽，再套用賽程。",
      "在各場比賽輸入比分。要修正結果時，先確認後續對戰是否受到影響。"
    ],
    [
      "Enter teams, choose knockout or round robin, then apply the schedule.",
      "Enter each match score. Before changing a result, check how it affects later matches."
    ],
    [
      "チームを入力し、トーナメントか総当たりを選んで適用します。",
      "各試合の得点を入力します。結果を修正する前に、後続の試合への影響を確認してください。"
    ],
    [
      "팀을 입력하고 토너먼트 또는 리그전을 선택해 일정을 적용하세요.",
      "각 경기 점수를 입력하세요. 결과를 수정할 때 후속 경기에 미치는 영향을 확인하세요."
    ]
  ],
  "quiz": [
    [
      "設定題目與隊伍後套用，由主持人倒數、揭曉並判分。",
      "現場可開展示視窗；跨裝置作答則使用下方的朋友連線。"
    ],
    [
      "Set questions and teams, then apply. The host runs the timer, reveals answers and awards points.",
      "Use the display window for an audience, or Friends online below for answers from other devices."
    ],
    [
      "問題とチームを設定して適用し、司会者が計時・正解表示・採点を進めます。",
      "会場では表示ウィンドウを開き、別端末で回答する場合は下部のオンライン機能を使います。"
    ],
    [
      "문제와 팀을 설정해 적용한 뒤 진행자가 시간·정답 공개·채점을 진행하세요.",
      "현장에서는 표시 창을, 다른 기기로 답할 때는 아래 온라인 연결을 사용하세요."
    ]
  ],
  "seating": [
    [
      "輸入名單與座位配置，套用後安排座位。",
      "點座位可指定或交換人員；固定重要座位後再隨機安排其他人。"
    ],
    [
      "Enter names and the seating layout, then apply.",
      "Select seats to assign or swap people. Lock important seats before randomizing the others."
    ],
    [
      "名簿と座席の配置を入力して適用します。",
      "席を選ぶと指定・交換できます。重要な席を固定してから残りをランダムに配置できます。"
    ],
    [
      "명단과 좌석 배치를 입력해 적용하세요.",
      "좌석을 눌러 사람을 지정·교환하세요. 중요한 좌석은 고정하고 나머지를 무작위 배치할 수 있어요."
    ]
  ],
  "dice": [
    [
      "選擲骰或抽卡，設定每一面內容後套用。",
      "擲骰時可點骰子固定；抽卡時可設定是否放回。"
    ],
    [
      "Choose dice or cards, enter the faces, then apply.",
      "Click dice to hold them for the next roll. For cards, choose whether drawn cards return to the deck."
    ],
    [
      "サイコロかカードを選び、各面を設定して適用します。",
      "サイコロは押すと固定できます。カードは引いた後に戻すかを設定できます。"
    ],
    [
      "주사위 또는 카드를 선택하고 각 면을 설정해 적용하세요.",
      "주사위는 눌러 고정할 수 있어요. 카드는 뽑은 뒤 다시 넣을지 설정하세요."
    ]
  ],
  "qr": [
    [
      "選擇內容種類並填入資料，再產生 QR Code。",
      "用手機試掃預覽，確認內容正確後下載。"
    ],
    [
      "Choose a content type, enter your data and generate the QR code.",
      "Scan the preview with a phone to check the contents, then download."
    ],
    [
      "内容の種類を選んで入力し、QRコードを生成します。",
      "スマートフォンで読み取り確認をしてからダウンロードします。"
    ],
    [
      "내용 종류를 선택하고 정보를 입력해 QR 코드를 만드세요.",
      "휴대폰으로 미리보기를 스캔해 내용을 확인한 다음 다운로드하세요."
    ]
  ],
  "image": [
    [
      "加入圖片，選取要處理的照片並調整裁切位置。",
      "設定輸出尺寸、格式與品質，處理後比較結果並下載。"
    ],
    [
      "Add images, select a photo and adjust its crop.",
      "Set the output size, format and quality. Process, compare the results and download."
    ],
    [
      "画像を追加し、対象を選んで切り抜き位置を調整します。",
      "出力サイズ・形式・品質を決めて処理し、結果を比較して保存します。"
    ],
    [
      "이미지를 추가하고 사진을 선택해 자를 위치를 조정하세요.",
      "출력 크기·형식·품질을 정해 처리하고 결과를 비교한 뒤 다운로드하세요."
    ]
  ],
  "badges": [
    [
      "每行填一份「姓名 | 副標」，選平面或折疊款式後更新預覽。",
      "確認尺寸與分頁，列印時使用 100% 比例；也可以下載圖片。"
    ],
    [
      "Enter one “Name | Subtitle” per line, choose flat or folded and refresh the preview.",
      "Check dimensions and pages. Print at 100% scale or download images."
    ],
    [
      "1行に「名前 | 副題」を入力し、平面か折りたたみを選んでプレビューを更新します。",
      "寸法と改ページを確認し、倍率100%で印刷するか画像を保存します。"
    ],
    [
      "한 줄에 “이름 | 부제”를 입력하고 평면·접이식 중 선택해 미리보기를 갱신하세요.",
      "크기와 페이지를 확인하고 100% 배율로 인쇄하거나 이미지를 다운로드하세요."
    ]
  ],
  "certificates": [
    [
      "輸入得獎者、獎項與內文，更新預覽。",
      "檢查名字與版面，再列印或下載；需要時可加入 Logo 與簽名。"
    ],
    [
      "Enter recipients, the award and message, then refresh the preview.",
      "Check names and layout before printing or downloading. Add a logo or signature if needed."
    ],
    [
      "受賞者・賞名・本文を入力し、プレビューを更新します。",
      "名前と配置を確認して印刷・保存します。ロゴや署名も追加できます。"
    ],
    [
      "수상자·상 이름·본문을 입력하고 미리보기를 갱신하세요.",
      "이름과 배치를 확인한 뒤 인쇄·다운로드하세요. 로고와 서명도 추가할 수 있어요."
    ]
  ],
  "whiteboard": [
    [
      "選畫筆或形狀直接畫；加入文字或圖片可補充內容。",
      "移動模式可調整物件，復原可撤回操作；完成後匯出圖片或設定檔。"
    ],
    [
      "Choose a pen or shape and draw. Add text or images as needed.",
      "Use move mode to rearrange objects and Undo to reverse a change. Export an image or settings when finished."
    ],
    [
      "ペンや図形を選んで描き、文字や画像を追加します。",
      "移動モードで配置を調整し、元に戻すで取り消せます。完成後は画像か設定を保存します。"
    ],
    [
      "펜이나 도형을 선택해 그리고 글자·이미지를 추가하세요.",
      "이동 모드로 배치를 바꾸고 실행 취소로 되돌리세요. 완료 후 이미지나 설정을 내보내세요."
    ]
  ],
  "puzzle": [
    [
      "直接玩範例，或先自訂照片與拼圖格數。",
      "點兩塊拼圖或拖曳交換；卡住時可查看參考圖或使用提示。"
    ],
    [
      "Play the sample or customize the photo and grid first.",
      "Tap two pieces or drag to swap them. Use the reference image or a hint when stuck."
    ],
    [
      "サンプルで遊ぶか、写真と分割数を設定します。",
      "2枚を押すかドラッグで交換します。困った時は見本やヒントを使います。"
    ],
    [
      "예제로 시작하거나 사진과 격자를 설정하세요.",
      "두 조각을 누르거나 끌어 교환하세요. 막히면 참고 그림이나 힌트를 사용하세요."
    ]
  ],
  "reveal": [
    [
      "直接玩範例，或設定自己的圖片、答案與揭露速度。",
      "看圖片逐步顯示後猜答案；揭曉答案不會加分。"
    ],
    [
      "Play the sample or set your own pictures, answers and reveal speed.",
      "Guess as the picture is revealed. Revealing the answer does not award points."
    ],
    [
      "サンプルで遊ぶか、画像・答え・表示速度を設定します。",
      "徐々に見える画像から答えます。答えの表示では加点されません。"
    ],
    [
      "예제로 시작하거나 이미지·정답·공개 속도를 설정하세요.",
      "점차 나타나는 그림을 보고 답하세요. 정답 공개는 점수를 주지 않아요."
    ]
  ],
  "sequence": [
    [
      "開始後先看亮起的順序，等待作答提示。",
      "輪到你時依序點選；可在自訂設定調整速度與難度。"
    ],
    [
      "Start and watch the order of the flashes. Wait for your turn.",
      "Repeat the sequence when prompted. Adjust speed and difficulty in settings."
    ],
    [
      "開始して光る順番を見て、回答の合図を待ちます。",
      "合図が出たら同じ順に押します。速度と難易度は設定で調整できます。"
    ],
    [
      "시작한 뒤 빛나는 순서를 보고 차례를 기다리세요.",
      "내 차례에 같은 순서로 누르세요. 설정에서 속도와 난이도를 조정할 수 있어요."
    ]
  ],
  "reaction": [
    [
      "直接開始數字挑戰，或在設定切換成找圖案。",
      "數字從 1 依序點；圖案模式點與目標相同的圖案。"
    ],
    [
      "Start the number challenge, or switch to picture matching in settings.",
      "Tap numbers in order from 1. In picture mode, tap an image matching the target."
    ],
    [
      "数字チャレンジを始めるか、設定で絵探しに切り替えます。",
      "数字は1から順に、絵探しではお手本と同じ絵を押します。"
    ],
    [
      "숫자 도전을 시작하거나 설정에서 그림 찾기로 바꾸세요.",
      "숫자는 1부터 순서대로, 그림 모드는 목표와 같은 그림을 누르세요."
    ]
  ],
  "differences": [
    [
      "直接玩內建關卡，或自訂兩張圖片並標記差異。",
      "點任一圖片中不同的地方；需要時使用提示。"
    ],
    [
      "Play the built-in level, or add two pictures and mark their differences.",
      "Tap a difference in either picture. Use hints when needed."
    ],
    [
      "内蔵ステージで遊ぶか、2枚の画像を追加して違いを指定します。",
      "どちらかの画像の違う場所を押します。必要ならヒントを使います。"
    ],
    [
      "기본 단계로 시작하거나 이미지 두 장을 넣고 다른 곳을 표시하세요.",
      "어느 이미지든 다른 곳을 누르세요. 필요하면 힌트를 사용하세요."
    ]
  ],
  "charades": [
    [
      "設定隊伍與題庫，讓表演者查看題目後開始。",
      "主持人按答對或跳過，時間到換隊；其他人不要偷看題目。"
    ],
    [
      "Set teams and prompts. Let the performer see the prompt, then start.",
      "The host marks correct answers or skips. Change teams when time ends; keep prompts hidden from guessers."
    ],
    [
      "チームとお題を設定し、演じる人だけがお題を見て開始します。",
      "司会者が正解・スキップを操作し、時間終了で交代します。回答者にお題を見せないでください。"
    ],
    [
      "팀과 문제를 정하고 연기자만 문제를 본 뒤 시작하세요.",
      "진행자가 정답·넘기기를 누르고 시간이 끝나면 팀을 바꾸세요. 맞히는 사람에게 문제를 보여 주지 마세요."
    ]
  ],
  "drawing": [
    [
      "同裝置遊玩時，畫圖者先看題目，再隱藏題目開始畫。",
      "跨裝置遊玩可使用下方朋友連線，分享房間連結邀請其他人。"
    ],
    [
      "On one device, let the artist see the prompt, hide it, then draw.",
      "For multiple devices, use Friends online below and share the room link."
    ],
    [
      "同じ端末では描く人だけがお題を見て、隠してから描きます。",
      "別端末では下部のオンライン機能から部屋のリンクを共有します。"
    ],
    [
      "한 기기에서는 그리는 사람만 문제를 본 뒤 숨기고 그림을 그리세요.",
      "여러 기기에서는 아래 온라인 연결에서 방 링크를 공유하세요."
    ]
  ],
  "materials": [
    [
      "建立素材包，加入圖片與名稱，再保存。",
      "到遊戲的自訂內容選「從素材庫選取」。換裝置前先匯出素材包。"
    ],
    [
      "Create a pack, add images and names, then save.",
      "Choose the pack from a game’s custom content settings. Export it before moving to another device."
    ],
    [
      "素材パックを作り、画像と名前を追加して保存します。",
      "ゲームのカスタム内容から素材を選びます。別端末に移る前に書き出してください。"
    ],
    [
      "소재 팩을 만들고 이미지·이름을 추가한 뒤 저장하세요.",
      "게임의 사용자 지정 콘텐츠에서 팩을 선택하세요. 다른 기기로 옮기기 전에 내보내세요."
    ]
  ],
  "workspace": [
    [
      "建立活動，在活動中加入要使用的工具。",
      "工具設定完成後保存到活動；下次從這裡開啟，或開展示視窗給觀眾看。"
    ],
    [
      "Create an event and add the tools you need.",
      "Save each tool’s settings to the event. Reopen it here later or open a display window for your audience."
    ],
    [
      "活動を作成し、使うツールを追加します。",
      "各ツールの設定を活動に保存します。ここから再開したり、観客向けの表示ウィンドウを開けます。"
    ],
    [
      "활동을 만들고 필요한 도구를 추가하세요.",
      "각 도구의 설정을 활동에 저장하세요. 다음에 여기서 다시 열거나 관객용 표시 창을 여세요."
    ]
  ]
};
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function quickStart(kind, language) {
  const steps = QUICK_STEPS[kind]?.[({'zh-Hant':0,en:1,ja:2,ko:3})[language] ?? 0];
  if (!steps) return '';
  return '<div class="tool-quick-start"><h3>' + escape(toolText('uxQuickStart',language)) + '</h3><ol>' +
    steps.map(step => '<li>' + escape(step) + '</li>').join('') + '</ol></div>';
}
export function enhanceGuides(body, kind, language) {
  if (kind === 'game') return body.replace('<div class="game-help-grid">', quickStart('memory',language) + '<div class="game-help-grid">');
  if (!QUICK_STEPS[kind]) return body;
  const guideAt = body.indexOf('class="tool-guide"');
  if (guideAt < 0) return body;
  const howKey = kind === 'scoreboard' ? 'boardHow' : kind === 'workspace' ? 'workspaceIntro' : kind + 'How';
  const paragraph = '<p>' + escape(toolText(howKey,language)) + '</p>';
  const guide = body.slice(guideAt).replace(paragraph, quickStart(kind,language) +
    '<details class="guide-options"><summary>' + escape(toolText('uxFullInstructions',language)) + '</summary>' + paragraph + '</details>');
  return body.slice(0,guideAt) + guide;
}
