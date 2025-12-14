const URL = "./mymodel/"; // 모델 폴더 경로
let model = null;

// 모델 로드
async function init() {
    try {
        model = await tmImage.load(URL + "model.json", URL + "metadata.json");
        console.log("모델 로드 완료");

        // 기본 이미지 예측
        const img = document.getElementById("uploadedImage");
        if (img.complete && img.naturalHeight !== 0) {
            predict(img);
        } else {
            img.onload = () => predict(img);
        }

    } catch (err) {
        console.error("모델 로드 실패:", err);
        alert("모델 로드 실패. 경로 확인 필요");
    }
}

// 이미지 업로드 처리
document.getElementById("imageInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const img = document.getElementById("uploadedImage");
    const reader = new FileReader();

    reader.onload = (ev) => {
        img.src = ev.target.result;
        img.onload = () => predict(img);
    };

    reader.readAsDataURL(file);
});

// 예측 + 상위 3개 표시
async function predict(img) {
    if (!model) return;

    const prediction = await model.predict(img);
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";

    // 상위 3개
    const sorted = prediction.sort((a, b) => b.probability - a.probability);
    sorted.slice(0, 3).forEach((p, idx) => {
        const percent = (p.probability * 100).toFixed(1);
        const pTag = document.createElement("p");
        pTag.textContent = `${p.className}: ${percent}%`;
        if (idx === 0) pTag.classList.add("top");
        resultDiv.appendChild(pTag);
    });
}

// 초기화
init();
