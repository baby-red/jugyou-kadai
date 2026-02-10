"use strict";

// 正解を保存するための変数
let correctDays = 0;

// 1. 誕生日から正解の日数を計算して変数に代入する関数
function setCorrectAnswer() {
    const birthDateInput = document.getElementById("birthday").value;
    const setupMessage = document.getElementById("setupMessage");
    const quizSection = document.getElementById("quizSection");

    // バリデーション（入力チェック）
    if (!birthDateInput) {
        setupMessage.textContent = "誕生日を入力してください。";
        return;
    }

    const birthDate = new Date(birthDateInput);
    const today = new Date();
    
    // 日数の計算
    const diffTime = today - birthDate;
    correctDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (correctDays < 0) {
        setupMessage.textContent = "未来の日は設定できません。";
    } else {
        setupMessage.textContent = "準備完了！下のクイズに挑戦してね。";
        quizSection.style.display = "block"; // クイズ画面を表示
        console.log("正解(デバッグ用): " + correctDays); // 開発者ツールのコンソールで正解が見れます
    }
}

// 2. 入力された値と正解を比較する関数
function checkGuess() {
    const guessInput = document.getElementById("guessInput");
    const quizResult = document.getElementById("quizResult");
    
    // 入力された値を数値に変換
    const userGuess = parseInt(guessInput.value);

    if (isNaN(userGuess)) {
        quizResult.textContent = "数字を入力してください。";
        return;
    }

    // 正解と入力値の「差」を計算
    // Math.abs は絶対値（マイナスをプラスにする）を返す関数です
    const difference = Math.abs(userGuess - correctDays);

    // 条件分岐で比較
    if (userGuess === correctDays) {
        quizResult.innerHTML = `<span class="correct">正解！ ${correctDays.toLocaleString()} 日でした！</span>`;
    } 
    else if (difference <= 10) {
        quizResult.innerHTML = `<span class="hint" style="color: orange;">おしい！かなり近いです！（あと10日以内）</span>`;
    }
    else if (userGuess < correctDays) {
        quizResult.innerHTML = `<span class="hint">もっと【大きい】ですよ！</span>`;
    } 
    else {
        quizResult.innerHTML = `<span class="hint">もっと【小さい】ですよ！</span>`;
    }
}
