const API_KEY = "QJn2egm27kYarQ61LevPJCL9k6ur2eJzMBtMKDgd";
fetch("https://api.api-ninjas.com/v1/basketballgames?league=nba", {
    headers: { "X-Api-Key": API_KEY }
})
.then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
})
.then(data => {
    console.log(data)
    const schedule = document.getElementById("schedule");
    schedule.innerHTML = "";

    if (!Array.isArray(data) || !data.length) {
        schedule.innerHTML = `<div class="alert alert-info">Không có trận đấu nào.</div>`;
        return;
    }

    data.forEach(game => {
        const time = new Date(game.start_time).toLocaleTimeString("vi-VN", {
            hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh"
        });

        let score = "- : -";
        if (game.status === "final" || game.status === "in_progress") {
            score = `${game.away_score ?? 0} : ${game.home_score ?? 0}`;
        }

        schedule.innerHTML += `
            <div class="match-row py-3 d-flex align-items-center">
                <div class="match-time">${time}</div>
                <div class="flex-grow-1">
                    <div class="team-name">${game.away_team.name} <span class="text-secondary fw-normal">vs</span> ${game.home_team.name}</div>
                    <small class="text-secondary">${game.venue.name || "Chưa cập nhật địa điểm"}</small>
                </div>
                <div class="score">${score}</div>
            </div>
        `;
    });
})
.catch(error => {
    document.getElementById("schedule").innerHTML = `
        <div class="alert alert-warning">Không thể tải lịch thi đấu. Vui lòng thử lại.</div>
    `;
    console.error("Lỗi API:", error);
});