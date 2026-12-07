// HTML 요소 가져오기
const themeCards = document.querySelectorAll(".theme-card");

const themeSection = document.querySelector(".theme-section");
const playerSection = document.querySelector("#playerSection");

const playerTitle = document.querySelector("#playerTitle");
const playerImage = document.querySelector("#playerImage");

const backButton = document.querySelector("#backButton");

const playButton = document.querySelector("#playButton");
const stopButton = document.querySelector("#stopButton");

const timerButton = document.querySelector("#timerButton");
const timerPanel = document.querySelector("#timerPanel");

const timerHours = document.querySelector("#timerHours");
const timerMinutes = document.querySelector("#timerMinutes");

const timerStatus = document.querySelector("#timerStatus");

const startTimerButton = document.querySelector("#startTimerButton");
const cancelTimerButton = document.querySelector("#cancelTimerButton");


// 음악 재생 객체
const themeAudio = new Audio();

themeAudio.loop = true;


// 타이머 변수
let timerInterval = null;
let remainingSeconds = 0;


// 테마별 정보
const themes = {
    jazz: {
        title: "JAZZ",
        image: "images/jazz.jpg",
        audio: "audio/jazz.mp3"
    },

    forest: {
        title: "FOREST",
        image: "images/forest.jpg",
        audio: "audio/forest.mp3"
    },

    fireplace: {
        title: "FIREPLACE",
        image: "images/fireplace.jpg",
        audio: "audio/fireplace.mp3"
    },

    rain: {
        title: "RAIN",
        image: "images/rain.jpg",
        audio: "audio/rain.mp3"
    },

    library: {
        title: "LIBRARY",
        image: "images/library.jpg",
        audio: "audio/library.mp3"
    },

    ocean: {
        title: "OCEAN",
        image: "images/ocean.jpg",
        audio: "audio/ocean.mp3"
    }
};


// 테마 카드에 사진 표시
themeCards.forEach(function (card) {

    const selectedTheme = card.dataset.theme;
    const theme = themes[selectedTheme];

    const themeImage = card.querySelector(".theme-image");

    themeImage.style.backgroundImage = `url("${theme.image}")`;

});


// 테마 선택
themeCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const selectedTheme = card.dataset.theme;
        const theme = themes[selectedTheme];

        playerTitle.textContent = theme.title;

        playerImage.style.backgroundImage = `url("${theme.image}")`;

        themeSection.hidden = true;
        playerSection.hidden = false;

        // 기존 음악 정지
        themeAudio.pause();

        // 선택한 테마 음악 재생
        themeAudio.src = theme.audio;
        themeAudio.currentTime = 0;

        themeAudio.play().catch(function (error) {
            console.log("음악 재생에 실패했습니다.", error);
        });

    });

});


// 음악 재생
playButton.addEventListener("click", function () {

    themeAudio.play().catch(function (error) {
        console.log("음악 재생에 실패했습니다.", error);
    });

});


// 음악 정지
stopButton.addEventListener("click", function () {

    themeAudio.pause();

});


// 타이머 화면 열기 / 닫기
timerButton.addEventListener("click", function () {

    timerPanel.hidden = !timerPanel.hidden;

});


// 남은 시간 표시
function updateTimerDisplay() {

    const hours = Math.floor(remainingSeconds / 3600);

    const minutes = Math.floor((remainingSeconds % 3600) / 60);

    const seconds = remainingSeconds % 60;

    const timeText =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    timerStatus.textContent = "남은 시간 " + timeText;

}


// 타이머 시작
startTimerButton.addEventListener("click", function () {

    const hours = Number(timerHours.value);
    const minutes = Number(timerMinutes.value);

    // 입력값 확인
    if (
        timerHours.value === "" ||
        timerMinutes.value === "" ||
        !Number.isInteger(hours) ||
        !Number.isInteger(minutes) ||
        hours < 0 ||
        hours > 99 ||
        minutes < 0 ||
        minutes > 59
    ) {
        alert("시간과 분을 올바르게 입력해 주세요.");
        return;
    }

    // 초 단위로 변환
    const totalSeconds = hours * 3600 + minutes * 60;

    if (totalSeconds <= 0) {
        alert("타이머 시간을 설정해 주세요.");
        return;
    }

    // 기존 타이머 초기화
    clearInterval(timerInterval);

    remainingSeconds = totalSeconds;

    timerStatus.hidden = false;

    updateTimerDisplay();

    // 1초마다 남은 시간 감소
    timerInterval = setInterval(function () {

        remainingSeconds--;

        updateTimerDisplay();

        // 타이머 종료
        if (remainingSeconds <= 0) {

            clearInterval(timerInterval);
            timerInterval = null;

            themeAudio.pause();

            timerStatus.textContent = "타이머가 종료되었습니다.";

        }

    }, 1000);

});


// 타이머 취소
cancelTimerButton.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerInterval = null;

    remainingSeconds = 0;

    timerStatus.hidden = true;

    timerHours.value = 0;
    timerMinutes.value = 30;

});


// 테마 선택 화면으로 돌아가기
backButton.addEventListener("click", function () {

    // 음악 정지
    themeAudio.pause();
    themeAudio.currentTime = 0;

    // 타이머 초기화
    clearInterval(timerInterval);
    timerInterval = null;

    remainingSeconds = 0;

    timerPanel.hidden = true;
    timerStatus.hidden = true;

    timerHours.value = 0;
    timerMinutes.value = 30;

    playerSection.hidden = true;
    themeSection.hidden = false;

});
