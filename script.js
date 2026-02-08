const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
let scale = 1;

noBtn.addEventListener('click', () => {
    scale += 0.5;
    yesBtn.style.transform = `scale(${scale})`;
    
    yesBtn.style.position = 'fixed';
    yesBtn.style.top = '50%';
    yesBtn.style.left = '50%';
    yesBtn.style.transform = `translate(-50%, -50%) scale(${scale})`;
    yesBtn.style.zIndex = '1000';
});

yesBtn.addEventListener('click', () => {
    window.location.href = 'confession.html';
});
