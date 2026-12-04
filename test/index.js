// index.js
async function loadJsonData() {
    const container = document.querySelector('.project');

    try {
    const response = await fetch('./data.json');
    const items = await response.json();

    container.innerHTML = items.map(item => `
        <div>
            <img src="${item.image}" alt="">
            ${item.title}
          
        </div>
    `).join('');

    } catch (error) {
    console.error('데이터를 불러오는 중 오류 발생:', error);
    container.innerHTML = `<p style="color: red;">데이터를 불러오지 못했습니다.</p>`;
    }
}

loadJsonData();