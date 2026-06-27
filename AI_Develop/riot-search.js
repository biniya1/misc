async function search() {
    const name = document.getElementById('summonerName').value;
    const resultDiv = document.getElementById('result');
    
    if (!name) return alert('이름을 입력하세요!');

    try {
        const response = await fetch(`http://localhost:3000/api/summoner/${name}`);
        const data = await response.json();

        if (data.error) {
            resultDiv.innerHTML = `<p style="color:red">${data.error}</p>`;
        } else {
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = `
                <h2>${data.name}</h2>
                <p>레벨: ${data.summonerLevel}</p>
                <p>아이콘 ID: ${data.profileIconId}</p>
            `;
        }
    } catch (error) {
        alert('서버가 켜져 있는지 확인하세요!');
    }
}