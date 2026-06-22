let knowledge = [];

fetch("data.json")
    .then(response => response.json())
    .then(json => {
        knowledge = json;
        console.log("Đã tải dữ liệu:", knowledge);
    })
    .catch(error => {
        console.error("Lỗi đọc data.json:", error);
    });

function askBot() {

    const question = document
        .getElementById("question")
        .value
        .toLowerCase();

    let response =
        "Xin lỗi, mình chưa tìm thấy nội dung phù hợp trong bí kíp.";

    knowledge.forEach(item => {

        item.keywords.forEach(keyword => {

            if (
                question.includes(
                    keyword.toLowerCase()
                )
            ) {

                response = item.answer;

            }

        });

    });

    document.getElementById("answer").innerText = response;
}

function showQuizResult() {

    let score = 0;

    score += Number(
        document.getElementById("q1").value
    );

    score += Number(
        document.getElementById("q2").value
    );

    score += Number(
        document.getElementById("q3").value
    );

    let result = "";

    if (score <= 4) {

        result =
            "🌱 Mức Khởi Động: Hãy bắt đầu bằng những lần phát biểu ngắn.";

    }

    else if (score <= 7) {

        result =
            "🌷 Mức Phát Triển: Bạn đang tiến bộ rất tốt!";

    }

    else {

        result =
            "🏆 Mức Tự Tin: Hãy truyền cảm hứng cho các bạn khác!";

    }

    document.getElementById("quizResult").innerText = result;
}