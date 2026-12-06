
// HTML 요소 가져오기
const themeCards = document.querySelectorAll(".theme-card");

const themeSection = document.querySelector(".theme-section");
const playerSection = document.querySelector("#playerSection");

const playerTitle = document.querySelector("#playerTitle");
const playerImage = document.querySelector("#playerImage");

const backButton = document.querySelector("#backButton");


// 테마별 정보
const themes = {
    jazz: {
        title: "JAZZ",
        image: "images/jazz.jpg"
    },

    forest: {
        title: "FOREST",
        image: "images/forest.jpg"
    },

    fireplace: {
        title: "FIREPLACE",
        image: "images/fireplace.jpg"
    },

    rain: {
        title: "RAIN",
        image: "images/rain.jpg"
    },

    library: {
        title: "LIBRARY",
        image: "images/library.jpg"
    },

    ocean: {
        title: "OCEAN",
        image: "images/ocean.jpg"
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

    });

});


// 테마 선택 화면으로 돌아가기
backButton.addEventListener("click", function () {

    playerSection.hidden = true;
    themeSection.hidden = false;

});
