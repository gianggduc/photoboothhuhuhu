document.addEventListener("DOMContentLoaded", function() {
    const container = document.getElementById('snow-container');
    if(!container) return;
    
    // Yellow fireworks / confetti colors
    const colors = ['#fde047', '#facc15', '#eab308', '#ca8a04', '#ffed4a'];
    
    setInterval(() => {
        const cap = document.createElement('div');
        cap.classList.add('cap');
        
        const isRect = Math.random() > 0.5;
        const width = Math.random() * 8 + 6; // 6px to 14px
        const height = isRect ? width * (Math.random() * 1.5 + 1.5) : width; // rectangles or squares
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 5 + 7; // 7s to 12s falling duration
        
        cap.style.width = width + 'px';
        cap.style.height = height + 'px';
        cap.style.backgroundColor = color;
        cap.style.borderRadius = isRect ? '2px' : '50%';
        cap.style.boxShadow = `0 0 8px ${color}`;
        
        cap.style.left = left + 'vw';
        cap.style.animationDuration = duration + 's';
        
        container.appendChild(cap);
        
        // Cleanup after fall
        setTimeout(() => {
            if(container.contains(cap)) {
                cap.remove();
            }
        }, duration * 1000);
    }, 600); // Create a cap every 600ms
});
