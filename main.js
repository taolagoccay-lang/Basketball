const API_KEY = "QJn2egm27kYarQ61LevPJCL9k6ur2eJzMBtMKDgd";
const teamsGrid = document.getElementById("teamsGrid");
const apiStatus = document.getElementById("apiStatus");
const teamCount = document.getElementById("teamCount");
const reloadTeamsButton = document.getElementById("reloadTeams");
const teamDetailModal = new bootstrap.Modal(document.getElementById("teamDetailModal"));
let currentTeams = [];

function initials(name = "NBA") {
    return name.split(" ").map(word => word[0]).slice(0, 3).join("");
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>'"]/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", "\"": "&quot;"
    }[character]));
}

function renderTeams(teams) {
    currentTeams = teams;
    teamCount.textContent = teams.length;
    teamsGrid.innerHTML = teams.map((team, index) => {
        const name = team.name || "Đội NBA";
        const city = team.city || "Chưa cập nhật";
        const conference = team.conference || "NBA";
        return `<div class="col-md-6 col-xl-4">
            <article class="team-card card p-3 h-100">
                <div class="d-flex align-items-center gap-3 mb-4">
                    <div class="team-mark">${escapeHTML(initials(name))}</div>
                    <div><div class="team-name">${escapeHTML(name)}</div><div class="conference">${escapeHTML(city)}</div></div>
                </div>
                <div class="mt-auto d-flex justify-content-between align-items-center">
                    <small class="text-secondary">${escapeHTML(conference)}</small>
                    <button class="btn btn-sm btn-outline-dark team-detail-button" type="button" data-team-index="${index}">Chi tiết</button>
                </div>
            </article>
        </div>`;
    }).join("");
}

function showTeamDetail(team) {
    const name = team.name || "Đội NBA";
    document.getElementById("teamDetailTitle").textContent = name;
    document.getElementById("modalTeamMark").textContent = initials(name);
    document.getElementById("modalTeamCity").textContent = team.city || "Chưa cập nhật";
    document.getElementById("modalTeamConference").textContent = team.conference || "Chưa cập nhật";
    document.getElementById("modalTeamLeague").textContent = team.league || "NBA";
    teamDetailModal.show();
}

async function loadTeams() {
    apiStatus.textContent = "Đang kết nối API để lấy danh sách đội bóng…";
    apiStatus.className = "api-note p-3 mb-3";
    reloadTeamsButton.disabled = true;

    try {
        const response = await fetch("https://api.api-ninjas.com/v1/basketballteams?league=nba", {
            headers: { "X-Api-Key": API_KEY }
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const teams = await response.json();
        if (!Array.isArray(teams) || !teams.length) throw new Error("Không có dữ liệu đội bóng");

        renderTeams(teams);
        apiStatus.textContent = `Đã tải ${teams.length} đội từ Basketball Teams API. Bấm “Chi tiết” để xem thông tin từng đội.`;
    } catch (error) {
        teamCount.textContent = "30";
        teamsGrid.innerHTML = '<div class="col-12"><div class="alert alert-warning mb-0">Chưa tải được dữ liệu API. Hãy kiểm tra kết nối mạng hoặc API key, sau đó bấm “Tải lại danh sách”.</div></div>';
        apiStatus.textContent = `Không thể kết nối API (${error.message}).`;
        apiStatus.className = "alert alert-danger p-3 mb-3";
    } finally {
        reloadTeamsButton.disabled = false;
    }
}

teamsGrid.addEventListener("click", event => {
    const button = event.target.closest(".team-detail-button");
    if (!button) return;
    const team = currentTeams[Number(button.dataset.teamIndex)];
    if (team) showTeamDetail(team);
});

reloadTeamsButton.addEventListener("click", loadTeams);
loadTeams();
