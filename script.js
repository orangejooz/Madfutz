// Sample Data (In real life, you'd fetch this from an API)
const matches = [
    {
        id: 1,
        title: "Real Madrid vs Barcelona",
        league: "La Liga",
        img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=400",
        streamUrl: "https://vjs.zencdn.net/v/oceans.mp4" // Replace with your .m3u8 link
    },
    {
        id: 2,
        title: "AC Milan vs Juventus",
        league: "Serie A",
        img: "https://images.unsplash.com/photo-1522770179533-24471fcdba45?q=80&w=400",
        streamUrl: "https://vjs.zencdn.net/v/oceans.mp4"
    }
];

const container = document.getElementById('fixtures-container');
const modal = document.getElementById('player-modal');
const closeBtn = document.querySelector('.close-button');
const player = videojs('live-player');

// 1. Create the Cards
matches.forEach(match => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <div style="position: relative;">
            <img src="${match.img}" alt="${match.title}">
            <div class="live-tag">LIVE</div>
        </div>
        <p style="margin: 10px 0 0 0; font-weight: bold;">${match.title}</p>
        <p style="color: #888; font-size: 12px;">${match.league}</p>
    `;
    
    // 2. Click Event to open Modal
    card.onclick = () => {
        modal.style.display = 'flex';
        player.src({ type: 'application/x-mpegURL', src: match.streamUrl });
        player.play();
    };
    
    container.appendChild(card);
});

// 3. Close Modal Logic
closeBtn.onclick = () => {
    modal.style.display = 'none';
    player.pause();
};

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
        player.pause();
    }
};