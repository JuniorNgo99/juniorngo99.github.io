// ==================================================
// VÒNG QUAY TUỔI THƠ + VÒNG QUAY ÂM NHẠC
// ==================================================

document.addEventListener("DOMContentLoaded", function () {

    // ==================================================
    // LẤY PHẦN TỬ HTML
    // ==================================================

    const canvas = document.getElementById("wheel");
    const spinButton = document.getElementById("spin");
    const result = document.getElementById("result");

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
    // 6 BÀI NHẠC
    // ==================================================

    const musicItems = [
        {
            name: "Bài hát 1",
            icon: "🎵",
            color: "#ffb6c1",
            music: "./1.mp3"
        },
        {
            name: "Bài hát 2",
            icon: "🎶",
            color: "#74b9ff",
            music: "./2.mp3"
        },
        {
            name: "Bài hát 3",
            icon: "🎧",
            color: "#ffeaa7",
            music: "./3.mp3"
        },
        {
            name: "Bài hát 4",
            icon: "🎤",
            color: "#c8a2ff",
            music: "./4.mp3"
        },
        {
            name: "Bài hát 5",
            icon: "🎸",
            color: "#81ecec",
            music: "./5.mp3"
        },
        {
            name: "Bài hát 6",
            icon: "💖",
            color: "#fd79a8",
            music: "./6.mp3"
        }
    ];


    // ==================================================
    // BIẾN
    // ==================================================

    let rotation = 0;
    let spinning = false;

    let musicRotation = 0;
    let musicSpinning = false;

    let currentAudio = null;


    // ==================================================
    // HÀM VẼ VÒNG QUAY
    // ==================================================

    function drawWheel(canvasElement, items, rotation, centerIcon) {

        if (!canvasElement) {
            return;
        }

        const ctx = canvasElement.getContext("2d");

        const center = canvasElement.width / 2;

        const radius =
            Math.min(
                canvasElement.width,
                canvasElement.height
            ) / 2 - 15;

        const slice =
            Math.PI * 2 / items.length;


        // Xóa canvas

        ctx.clearRect(
            0,
            0,
            canvasElement.width,
            canvasElement.height
        );


        // ==================================================
        // VẼ CÁC Ô
        // ==================================================

        items.forEach(function (item, index) {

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


            // Viền trắng

            ctx.strokeStyle =
                "#ffffff";

            ctx.lineWidth =
                6;

            ctx.stroke();


            // ==================================================
            // ICON + TÊN
            // ==================================================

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
                "36px Arial";

            ctx.fillStyle =
                "#333";

            ctx.fillText(
                item.icon,
                radius * 0.65,
                -20
            );


            // Tên

            ctx.font =
                "bold 17px Arial";

            ctx.fillStyle =
                "#333";

            ctx.fillText(
                item.name,
                radius * 0.65,
                22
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
            65,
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
            "36px Arial";

        ctx.textAlign =
            "center";

        ctx.textBaseline =
            "middle";

        ctx.fillText(
            centerIcon,
            center,
            center
        );
    }


    // ==================================================
    // TÌM KẾT QUẢ
    // ==================================================

    function getSelectedItem(items, rotation) {

        const slice =
            Math.PI * 2 /
            items.length;


        let normalized =
            rotation %
            (Math.PI * 2);


        if (normalized < 0) {
            normalized += Math.PI * 2;
        }


        // Mũi tên ở 12 giờ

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


        return items[index];
    }


    // ==================================================
    // VẼ 2 VÒNG BAN ĐẦU
    // ==================================================

    if (canvas) {

        drawWheel(
            canvas,
            childhoodItems,
            rotation,
            "🌈"
        );
    }


    if (musicCanvas) {

        drawWheel(
            musicCanvas,
            musicItems,
            musicRotation,
            "🎵"
        );
    }


    // ==================================================
    // VÒNG QUAY TUỔI THƠ
    // ==================================================

    if (
        canvas &&
        spinButton &&
        result
    ) {

        spinButton.addEventListener(
            "click",
            function () {

                if (spinning) {
                    return;
                }


                spinning = true;

                spinButton.disabled = true;


                result.innerHTML =
                    "🎡 <strong>Đang quay...</strong><br>" +
                    "✨ Chờ xem bạn sẽ trúng gì nhé!";


                const start =
                    rotation;


                // 7 vòng + góc ngẫu nhiên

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


                    // Hiệu ứng giảm tốc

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
                        rotation,
                        "🌈"
                    );


                    if (progress < 1) {

                        requestAnimationFrame(
                            animate
                        );

                    } else {

                        spinning = false;

                        spinButton.disabled = false;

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
    // KẾT QUẢ TUỔI THƠ
    // ==================================================

    function showChildhoodResult() {

        const selected =
            getSelectedItem(
                childhoodItems,
                rotation
            );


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
    // VÒNG QUAY ÂM NHẠC
    // ==================================================

    if (
        musicCanvas &&
        musicSpinButton &&
        musicResult
    ) {

        musicSpinButton.addEventListener(
            "click",
            function () {

                if (musicSpinning) {
                    return;
                }


                // Dừng bài đang phát

                stopCurrentMusic();


                musicSpinning = true;

                musicSpinButton.disabled = true;


                musicResult.innerHTML =
                    "🎵 <strong>Đang quay nhạc...</strong><br>" +
                    "🎶 Chờ xem bài nào được chọn!";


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
                        musicRotation,
                        "🎵"
                    );


                    if (progress < 1) {

                        requestAnimationFrame(
                            animateMusic
                        );

                    } else {

                        musicSpinning = false;

                        musicSpinButton.disabled = false;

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

        const selected =
            getSelectedItem(
                musicItems,
                musicRotation
            );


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

        stopCurrentMusic();


        currentAudio =
            new Audio(item.music);


        currentAudio.volume = 1;

        currentAudio.preload = "auto";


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

                    "🔊 <span class='music-status'>" +
                    "Đang phát nhạc..."
                    +
                    "</span>";

            })
            .catch(function (error) {

                console.error(
                    "Không phát được nhạc:",
                    error
                );


                musicResult.innerHTML =
                    "🎉 Bạn đã quay trúng:<br><br>" +

                    "<strong>" +
                    item.icon +
                    " " +
                    item.name +
                    "</strong>" +

                    "<br><br>" +

                    "⚠️ Không phát được nhạc.<br>" +

                    "<span class='music-status'>" +
                    "Kiểm tra file: " +
                    item.music +
                    "</span>";
            });
    }


    // ==================================================
    // DỪNG NHẠC
    // ==================================================

    function stopCurrentMusic() {

        if (currentAudio) {

            currentAudio.pause();

            currentAudio.currentTime = 0;

            currentAudio = null;
        }
    }

});
