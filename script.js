// ==================================================
// VÒNG QUAY TUỔI THƠ
// ==================================================

const canvas = document.getElementById("wheel");
const spinButton = document.getElementById("spin");
const result = document.getElementById("result");


// ==================================================
// VÒNG QUAY ÂM NHẠC
// ==================================================

const musicCanvas = document.getElementById("musicWheel");
const musicSpinButton = document.getElementById("musicSpin");
const musicResult = document.getElementById("musicResult");


// ==================================================
// DỮ LIỆU VÒNG QUAY TUỔI THƠ
// ==================================================

const childhoodItems = [

    {
        name: "Truyện cổ tích",
        icon: "📖",
        color: "#ffb6c1"
    },

    {
        name: "Doraemon",
        icon: "🤖",
        color: "#74b9ff"
    },

    {
        name: "Tom & Jerry",
        icon: "🐱",
        color: "#ffeaa7"
    },

    {
        name: "BTS",
        icon: "💜",
        color: "#c8a2ff"
    },

    {
        name: "EXO",
        icon: "⭐",
        color: "#81ecec"
    },

    {
        name: "Ký ức tuổi thơ",
        icon: "🧸",
        color: "#fd79a8"
    }

];


// ==================================================
// DỮ LIỆU 6 BÀI NHẠC
// ==================================================

const musicItems = [

    {
        name: "Bài hát 1",
        icon: "🎵",
        color: "#ffb6c1",
        music: "music/bai1.mp3"
    },

    {
        name: "Bài hát 2",
        icon: "🎶",
        color: "#74b9ff",
        music: "music/bai2.mp3"
    },

    {
        name: "Bài hát 3",
        icon: "🎧",
        color: "#ffeaa7",
        music: "music/bai3.mp3"
    },

    {
        name: "Bài hát 4",
        icon: "🎤",
        color: "#c8a2ff",
        music: "music/bai4.mp3"
    },

    {
        name: "Bài hát 5",
        icon: "🎸",
        color: "#81ecec",
        music: "music/bai5.mp3"
    },

    {
        name: "Bài hát 6",
        icon: "💖",
        color: "#fd79a8",
        music: "music/bai6.mp3"
    }

];


// ==================================================
// HÀM VẼ VÒNG QUAY
// ==================================================

function drawWheel(canvas, items, rotation) {

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const center = canvas.width / 2;

    const radius = 280;

    const slice =
        Math.PI * 2 / items.length;


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    items.forEach((item, index) => {

        const start =
            rotation +
            index * slice;

        const end =
            start +
            slice;


        // Ô màu

        ctx.beginPath();

        ctx.moveTo(
            center,
            center
        );

        ctx.arc(
            center,
            center,
            radius,
            start,
            end
        );

        ctx.closePath();


        ctx.fillStyle =
            item.color;

        ctx.fill();


        // Viền

        ctx.strokeStyle =
            "#ffffff";

        ctx.lineWidth =
            6;

        ctx.stroke();


        // Chữ

        ctx.save();

        ctx.translate(
            center,
            center
        );

        ctx.rotate(
            start +
            slice / 2
        );


        ctx.textAlign =
            "center";

        ctx.textBaseline =
            "middle";


        // Icon

        ctx.font =
            "38px Arial";

        ctx.fillText(
            item.icon,
            radius * 0.65,
            -18
        );


        // Tên

        ctx.font =
            "bold 18px Arial";

        ctx.fillStyle =
            "#333";

        ctx.fillText(
            item.name,
            radius * 0.65,
            25
        );


        ctx.restore();

    });


    // ==================================================
    // TÂM VÒNG QUAY
    // ==================================================

    ctx.beginPath();

    ctx.arc(
        center,
        center,
        68,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        "#ffffff";

    ctx.fill();


    ctx.strokeStyle =
        "#ff5790";

    ctx.lineWidth =
        8;

    ctx.stroke();


    ctx.font =
        "38px Arial";

    ctx.textAlign =
        "center";

    ctx.textBaseline =
        "middle";


    ctx.fillText(
        "🎵",
        center,
        center
    );

}


// ==================================================
// KHỞI TẠO VÒNG QUAY 1
// ==================================================

let rotation = 0;

let spinning = false;


if (canvas) {

    drawWheel(
        canvas,
        childhoodItems,
        rotation
    );

}


// ==================================================
// KHỞI TẠO VÒNG QUAY 2
// ==================================================

let musicRotation = 0;

let musicSpinning = false;

let currentAudio = null;


if (musicCanvas) {

    drawWheel(
        musicCanvas,
        musicItems,
        musicRotation
    );

}


// ==================================================
// QUAY VÒNG TUỔI THƠ
// ==================================================

if (
    canvas &&
    spinButton &&
    result
) {

    spinButton.addEventListener(
        "click",
        function () {

            if (spinning) return;


            spinning = true;

            spinButton.disabled =
                true;


            result.innerHTML =
                "🎡 <strong>Đang quay...</strong>";


            const start =
                rotation;


            const total =
                Math.PI * 2 * 7 +
                Math.random() *
                Math.PI * 2;


            const startTime =
                performance.now();


            const duration =
                5000;


            function animate(time) {

                const progress =
                    Math.min(
                        (time - startTime) /
                        duration,
                        1
                    );


                const ease =
                    1 -
                    Math.pow(
                        1 - progress,
                        4
                    );


                rotation =
                    start +
                    total * ease;


                drawWheel(
                    canvas,
                    childhoodItems,
                    rotation
                );


                if (
                    progress < 1
                ) {

                    requestAnimationFrame(
                        animate
                    );

                }

                else {

                    spinning =
                        false;

                    spinButton.disabled =
                        false;

                    showChildhoodResult();

                }

            }


            requestAnimationFrame(
                animate
            );

        }
    );

}


// ==================================================
// KẾT QUẢ VÒNG TUỔI THƠ
// ==================================================

function showChildhoodResult() {

    const slice =
        Math.PI * 2 /
        childhoodItems.length;


    let normalized =
        rotation %
        (Math.PI * 2);


    if (normalized < 0) {

        normalized +=
            Math.PI * 2;

    }


    const pointerAngle =
        (
            Math.PI * 1.5 -
            normalized +
            Math.PI * 2
        )
        %
        (Math.PI * 2);


    const index =
        Math.floor(
            pointerAngle /
            slice
        );


    const selected =
        childhoodItems[index];


    result.innerHTML =
        "🎉 Bạn đã quay trúng:<br><br>" +

        "<strong>" +
        selected.icon +
        " " +
        selected.name +
        "</strong>" +

        "<br><br>" +

        "💖 Hãy cùng trở về ký ức ấy!";

}


// ==================================================
// QUAY VÒNG ÂM NHẠC
// ==================================================

if (
    musicCanvas &&
    musicSpinButton &&
    musicResult
) {

    musicSpinButton.addEventListener(
        "click",
        function () {

            if (musicSpinning) return;


            // Dừng bài cũ

            if (currentAudio) {

                currentAudio.pause();

                currentAudio.currentTime =
                    0;

                currentAudio = null;

            }


            musicSpinning =
                true;


            musicSpinButton.disabled =
                true;


            musicResult.innerHTML =
                "🎵 <strong>Đang quay nhạc...</strong>";


            const start =
                musicRotation;


            const total =
                Math.PI * 2 * 7 +
                Math.random() *
                Math.PI * 2;


            const startTime =
                performance.now();


            const duration =
                5000;


            function animateMusic(time) {

                const progress =
                    Math.min(
                        (time - startTime) /
                        duration,
                        1
                    );


                const ease =
                    1 -
                    Math.pow(
                        1 - progress,
                        4
                    );


                musicRotation =
                    start +
                    total * ease;


                drawWheel(
                    musicCanvas,
                    musicItems,
                    musicRotation
                );


                if (
                    progress < 1
                ) {

                    requestAnimationFrame(
                        animateMusic
                    );

                }

                else {

                    musicSpinning =
                        false;

                    musicSpinButton.disabled =
                        false;

                    showMusicResult();

                }

            }


            requestAnimationFrame(
                animateMusic
            );

        }
    );

}


// ==================================================
// KẾT QUẢ ÂM NHẠC
// ==================================================

function showMusicResult() {

    const slice =
        Math.PI * 2 /
        musicItems.length;


    let normalized =
        musicRotation %
        (Math.PI * 2);


    if (normalized < 0) {

        normalized +=
            Math.PI * 2;

    }


    const pointerAngle =
        (
            Math.PI * 1.5 -
            normalized +
            Math.PI * 2
        )
        %
        (Math.PI * 2);


    const index =
        Math.floor(
            pointerAngle /
            slice
        );


    const selected =
        musicItems[index];


    musicResult.innerHTML =
        "🎉 Bạn đã quay trúng:<br><br>" +

        "<strong>" +
        selected.icon +
        " " +
        selected.name +
        "</strong>" +

        "<br><br>" +

        "🔊 Đang phát nhạc...";


    playMusic(selected);

}


// ==================================================
// PHÁT NHẠC
// ==================================================

function playMusic(item) {

    currentAudio =
        new Audio(item.music);


    currentAudio.volume =
        1;


    currentAudio.play()
        .then(function () {

            musicResult.innerHTML =
                "🎉 Bạn đã quay trúng:<br><br>" +

                "<strong>" +
                item.icon +
                " " +
                item.name +
                "</strong>" +

                "<br><br>" +

                "🔊 Đang phát nhạc...";

        })
        .catch(function (error) {

            console.log(error);


            musicResult.innerHTML =
                "🎉 Bạn đã quay trúng:<br><br>" +

                "<strong>" +
                item.icon +
                " " +
                item.name +
                "</strong>" +

                "<br><br>" +

                "⚠️ Không phát được nhạc.<br>" +

                "Kiểm tra lại file MP3.";

        });


    currentAudio.addEventListener(
        "ended",
        function () {

            musicResult.innerHTML =
                "🎉 Bạn đã quay trúng:<br><br>" +

                "<strong>" +
                item.icon +
                " " +
                item.name +
                "</strong>" +

                "<br><br>" +

                "💖 Bài hát đã kết thúc!";

        }
    );

}
