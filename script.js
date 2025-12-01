// --- ゲームの状態変数 ---
let currentValue = 100; // 現在の基数
let correctAnswer = 93; // 100 - 7
let isAnswered = false; // 解答済みか、または答えを見たか

// --- DOM要素の取得 ---
const currentValueSpan = document.getElementById('current-value');
const answerInput = document.getElementById('answer-input');
const submitButton = document.getElementById('submit-button');
const answerButton = document.getElementById('answer-button');
const nextButton = document.getElementById('next-button');
const messageArea = document.getElementById('message-area');

// --- 関数定義 ---

/**
 * 画面と状態を初期設定する
 */
function initializeGame() {
    currentValue = 100;
    correctAnswer = 93;
    updateUI();
}

/**
 * 画面表示を更新する
 */
function updateUI() {
    currentValueSpan.textContent = currentValue;
    answerInput.value = ''; // 入力欄をクリア
    
    // ボタンの状態制御
    submitButton.disabled = isAnswered;
    answerButton.disabled = isAnswered;
    nextButton.disabled = !isAnswered;

    if (!isAnswered) {
        messageArea.textContent = '答えを入力してください';
        messageArea.className = 'message';
    }
}

/**
 * 解答をチェックする
 */
function checkAnswer() {
    const userInput = parseInt(answerInput.value, 10);
    
    // NaN (未入力や不正な入力) のチェック
    if (isNaN(userInput)) {
        messageArea.textContent = '数字を入力してください';
        messageArea.className = 'message incorrect';
        return;
    }

    isAnswered = true; // 解答ボタンを押したら、とりあえず解答済みにする
    
    if (userInput === correctAnswer) {
        messageArea.textContent = '🎉 正解です！素晴らしい！';
        messageArea.className = 'message correct';
    } else {
        messageArea.textContent = `❌ 残念。正解は ${correctAnswer} でした。`;
        messageArea.className = 'message incorrect';
    }
    updateUI();
}

/**
 * 答えを表示する
 */
function showAnswer() {
    isAnswered = true;
    messageArea.textContent = `💡 正解は ${correctAnswer} です。`;
    messageArea.className = 'message answer-shown';
    updateUI();
}

/**
 * 次の問題に進む
 */
function nextQuestion() {
    // 現在の正解を次の問題の基数にする
    currentValue = correctAnswer; 
    // 次の正解を計算
    correctAnswer = currentValue - 7;
    
    // 状態をリセット
    isAnswered = false; 
    
    // 0を下回ったらゲーム終了
    if (currentValue <= 0) {
        messageArea.textContent = 'お疲れ様でした！また挑戦しましょう！';
        messageArea.className = 'message primary';
        // 全ボタンを無効化
        submitButton.disabled = true;
        answerButton.disabled = true;
        nextButton.disabled = true;
    } else {
        updateUI();
    }
}

// --- イベントリスナーの登録 ---

// ページロード時にゲームを初期化
window.onload = initializeGame;

// ボタンクリックイベント
submitButton.addEventListener('click', checkAnswer);
answerButton.addEventListener('click', showAnswer);
nextButton.addEventListener('click', nextQuestion);

// Enterキーでの解答を可能にする
answerInput.addEventListener('keydown', (event) => {
    // 解答待ち状態かつEnterキーが押されたら
    if (event.key === 'Enter' && !submitButton.disabled) {
        checkAnswer();
    }
});